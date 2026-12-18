import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HTML_FILE = path.join(__dirname, 'app.html');
const GEMINI_MODEL = 'gemini-2.5-flash';

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload demasiado grande'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('JSON inválido en la solicitud'));
      }
    });
    req.on('error', reject);
  });
}

async function handleGeminiProxy(req, res) {
  try {
    const body = await readJsonBody(req);
    const headerKey = typeof req.headers['x-gemini-api-key'] === 'string'
      ? req.headers['x-gemini-api-key'].trim()
      : '';
    const apiKey = headerKey || (process.env.GEMINI_API_KEY || '').trim();

    if (!apiKey) {
      sendJson(res, 400, {
        ok: false,
        code: 'MISSING_API_KEY',
        error: 'No hay GEMINI_API_KEY configurada en el servidor ni en el navegador. Usa el modo offline (auditoría local y copiar prompt) o ingresa tu clave opcional.'
      });
      return;
    }

    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    const systemInstruction = typeof body.systemInstruction === 'string' ? body.systemInstruction.trim() : '';

    if (!prompt) {
      sendJson(res, 400, { ok: false, code: 'EMPTY_PROMPT', error: 'El prompt está vacío.' });
      return;
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const payload = {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: 'application/json'
      }
    };

    if (systemInstruction) {
      payload.systemInstruction = { parts: [{ text: systemInstruction }] };
    }

    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      sendJson(res, upstream.status, {
        ok: false,
        code: 'UPSTREAM_ERROR',
        error: data?.error?.message || `Error de Gemini API (${upstream.status})`
      });
      return;
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    sendJson(res, 200, { ok: true, model: GEMINI_MODEL, text });
  } catch (err) {
    sendJson(res, 500, {
      ok: false,
      code: 'PROXY_ERROR',
      error: err?.message || 'Error interno en proxy Gemini'
    });
  }
}

async function handleUfProxy(res) {
  try {
    const upstream = await fetch('https://mindicador.cl/api/uf', {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(6000)
    });

    if (!upstream.ok) {
      sendJson(res, 502, {
        ok: false,
        code: 'UF_UPSTREAM_ERROR',
        error: `mindicador.cl respondió con estado ${upstream.status}`
      });
      return;
    }

    const data = await upstream.json().catch(() => null);
    const punto = Array.isArray(data?.serie) && data.serie.length > 0 ? data.serie[0] : null;
    const valor = Number(punto?.valor);

    if (!Number.isFinite(valor) || valor <= 0) {
      sendJson(res, 502, {
        ok: false,
        code: 'UF_INVALID_PAYLOAD',
        error: 'Respuesta inválida desde mindicador.cl'
      });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      valor: Number(valor.toFixed(2)),
      fecha: punto.fecha || data.fecha || new Date().toISOString(),
      fuente: 'mindicador.cl'
    });
  } catch (err) {
    sendJson(res, 502, {
      ok: false,
      code: 'UF_FETCH_ERROR',
      error: err?.message || 'No se pudo consultar mindicador.cl'
    });
  }
}

const server = http.createServer((req, res) => {
  const reqUrl = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && reqUrl === '/api/health') {
    sendJson(res, 200, {
      ok: true,
      hasServerGeminiKey: Boolean((process.env.GEMINI_API_KEY || '').trim())
    });
    return;
  }

  if (req.method === 'GET' && reqUrl === '/api/uf') {
    handleUfProxy(res);
    return;
  }

  if (req.method === 'POST' && reqUrl === '/api/gemini') {
    handleGeminiProxy(req, res);
    return;
  }

  if (reqUrl === '/' || reqUrl === '/index.html' || reqUrl === '/app.html') {
    fs.readFile(HTML_FILE, 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Error al cargar la aplicación: ' + err.message);
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(data);
    });
    return;
  }

  // Servir archivos estáticos si se solicitan (restringido al directorio del proyecto)
  const safeRelative = path.normalize(reqUrl).replace(/^(\.\.[/\\])+/, '').replace(/^[/\\]+/, '');
  const safePath = path.join(__dirname, safeRelative);
  if (safePath.startsWith(__dirname) && fs.existsSync(safePath) && fs.statSync(safePath).isFile()) {
    const ext = path.extname(safePath).toLowerCase();
    const mimeTypes = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.json': 'application/json; charset=utf-8',
      '.svg': 'image/svg+xml'
    };
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(safePath).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Archivo no encontrado');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  const url = `http://localhost:${PORT}/`;
  console.log(`\n========================================================`);
  console.log(`  🚀 SERCOTEC Pyme AI está activo en tu navegador`);
  console.log(`  🌐 Acceso directo: ${url}`);
  console.log(`========================================================\n`);

  if (process.env.NO_OPEN_BROWSER !== '1') {
    exec(`start ${url}`);
  }
});
