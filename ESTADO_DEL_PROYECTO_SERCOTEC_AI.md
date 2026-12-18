# REPORTE TÉCNICO Y ESTADO DEL PROYECTO: SERCOTEC PYME AI

> **INSTRUCCIONES PARA LA IA O COLABORADORA QUE LEA ESTE DOCUMENTO:**  
> Este documento describe el estado actualizado de **SERCOTEC Pyme AI**, herramienta web para apoyar a micro, pequeñas empresas y personas emprendedoras de Chile en la postulación a fondos concursables de **SERCOTEC** (Servicio de Cooperación Técnica).  
> Los **7 pasos completos (Bloques 1, 2 y 3)** ya están implementados y operativos en [`app.html`](app.html) junto con los endpoints opcionales de [`server.js`](server.js).

---

## 1. ARQUITECTURA REAL Y ARRANQUE DUAL

La aplicación ejecutada por las usuarias y colaboradoras vive en **`app.html`** (HTML5 + Tailwind CSS + JavaScript autónomo, sin necesidad de `npm install` ni compilación para funcionar), con dos modos de arranque equivalentes:

1. **Modo archivo directo (`file://`):**
   - Abrir `app.html` directamente en Chrome/Edge o mediante `Abrir_SERCOTEC_Pyme_AI.url`.
   - Toda la lógica (Pasos 1–7, auditoría heurística local, cálculo UF/CLP, presupuesto e IVA, teleprómpter y exportación) corre 100% en el navegador.
   - Si hay internet, consulta `https://mindicador.cl/api/uf` directamente para obtener la UF del día y la guarda en caché local; si no hay red, usa caché local o valor referencial sin bloquear cálculos.
   - Si la usuaria ingresa una API key opcional de Gemini en el Paso 4, esta se guarda únicamente en `localStorage` del navegador.

2. **Modo servidor local (`http://localhost:3000/`):**
   - Ejecutar `abrir_en_navegador.bat` (o correr `server.js` con Node.js / `agy-node.cmd`).
   - `server.js` escucha en `PORT` (por defecto `3000`) y expone:
     - `GET /`, `/index.html`, `/app.html` → Sirve `app.html`.
     - `GET /api/health` → Informa `{ ok: true, hasServerGeminiKey: boolean }`.
     - `GET /api/uf` → Consulta en servidor `https://mindicador.cl/api/uf` (timeout 6 s) y devuelve `{ ok: true, valor, fecha, fuente: "mindicador.cl" }` (o HTTP `502` controlado si no hay red).
     - `POST /api/gemini` → Proxy opcional a `gemini-2.5-flash` usando `x-gemini-api-key` o `process.env.GEMINI_API_KEY`. Si no hay clave configurada, responde HTTP `400` (`MISSING_API_KEY`) sin impedir el arranque ni el modo offline.
   - **Seguridad:** Ninguna API key está escrita en `app.html`, `server.js` ni en el repositorio.

3. **Persistencia en `localStorage`:**
   - `sercotec_pyme_ai_state_v1`: Estado completo del proyecto (fondo seleccionado, paso activo, UF y su fuente/fecha, fecha de cierre personalizada, respuestas de admisibilidad y checklist documental, test de selección, perfil del negocio, 7 bloques Canvas, resultados opcionales de Gemini, ítems de presupuesto y `%` de aporte, guion de 5 actos del Pitch, flag de edición manual, velocidad de teleprómpter y formato de exportación).
   - `sercotec_uf_cache_v1`: Caché de la última UF obtenida desde `mindicador.cl`.
   - `sercotec_gemini_api_key`: Clave opcional ingresada por la usuaria en el navegador.

> **Nota sobre `src/`:** Los archivos `src/App.jsx`, `src/data/sercotecFunds.js`, `src/main.jsx`, `index.html` y `package.json` corresponden a una plantilla React/Vite previa que **no se ejecuta** en el arranque dual (`abrir_en_navegador.bat` / `server.js`).

---

## 2. MAPA DE ARCHIVOS DEL PROYECTO

| Archivo | Rol actual |
|---|---|
| `app.html` | **Aplicación principal completa (Pasos 1 al 7)** con tema claro, fondo blanco, persistencia en `localStorage` y compatibilidad `file://` + `http://localhost:3000/`. |
| `server.js` | Servidor HTTP Node.js (puerto `3000`) con estáticos, `/api/health`, `/api/uf` y `/api/gemini` opcional. |
| `abrir_en_navegador.bat` | Abre `app.html` y levanta `server.js` en Windows. |
| `Abrir_SERCOTEC_Pyme_AI.url` | Acceso directo a `app.html`. |
| `ESTADO_DEL_PROYECTO_SERCOTEC_AI.md` | Documentación vigente del estado técnico y guía de uso/colaboración. |
| `src/*`, `package.json`, `vite.config.js`, `index.html` | Plantilla React/Vite inicial conservada sin uso en el arranque actual. |

---

## 3. ESTADO DE LOS 7 PASOS IMPLEMENTADOS

### 🔹 Paso 1: Selección de Convocatoria y Bases Oficiales 2026 (Bloque 1 — Implementado)
- Catálogo 2026 con 4 fondos: **Capital Crece Pyme** (hasta $5.000.000 CLP, 10% aporte), **Capital Semilla Emprende** (hasta $3.500.000 CLP, 3% aporte), **Capital Abeja Emprende** (hasta $3.500.000 CLP, 3% aporte) y **Digitaliza tu Almacén** (hasta $2.750.000 CLP, 10% aporte).
- Rúbrica ponderada (100%), requisitos legales, lista de documentos obligatorios, ficha JSON normativa copiable y contador dinámico con fecha de cierre regional editable.

### 🔹 Paso 2: UF en Vivo y Semáforo SII / TGR / Previred-DT (Bloque 1 + UF en vivo — Implementado)
- **Indicador UF en header y Paso 2:** La barra superior muestra únicamente el valor UF en formato solo lectura (`UF: $XX.XXX,XX CLP`), sin exponer la fuente ni permitir edición manual desde el header. Todo el detalle operativo vive en el **Paso 2**, que consulta `mindicador.cl/api/uf` (vía `GET /api/uf` en servidor o fetch directo en `file://`), muestra **origen** (`mindicador.cl` / `Caché local` / `Manual`) y **fecha del dato**, ofrece botón `Actualizar UF` y permite edición manual sin bloquear cálculos UF/CLP ni admisibilidad si no hay red.
- **Semáforo de admisibilidad:** Evalúa tipo de contribuyente SII, ventas en UF/CLP sincronizadas, condiciones específicas por fondo (Crece `< 1 año` 20 UF, Semilla/Abeja 18+ y 3 años sin adjudicación, Abeja mujer, Almacenes ≥ 12 meses, rubro y curso), deudas TGR/SII, deudas laborales/Previred (F30-1 DT), rendiciones pendientes y **checklist documental persistente**.

### 🔹 Paso 3: Simulador del Test de Caracterización de Emprendimiento (Implementado)
- Cuestionario interactivo de 4 preguntas críticas con cálculo de puntaje sobre 100 puntos y retroalimentación técnica según criterio SERCOTEC.

### 🔹 Paso 4: Copilot Canvas SERCOTEC (Bloque 2 — Implementado)
- **Contexto del negocio y modo ejemplo aislado:** Campos propios del proyecto (nombre, rubro, comuna/región, cliente principal) + botones `Empezar Mi Proyecto (Vaciar)` (que limpia por completo perfil, Canvas, presupuesto demo si no fue modificado y guion Pitch) y `Cargar Demo Patagonia Sana` (ejemplo autocontenido).
- **Auditoría heurística local en tiempo real** (offline, siempre activa) sobre los 7 bloques Canvas: evalúa extensión, cifras y unidades, detección de frases genéricas (`FRASES_VAGAS`), cobertura de conceptos y validación cruzada de aporte e IVA en el Bloque 6.
- **Fallback sin clave y modo Gemini opcional:** Botones `Copiar Prompt para IA` por bloque y `Copiar Prompt Completo`, más `Auditar con Gemini` cuando la usuaria ingresa clave en `localStorage` o el servidor tiene `GEMINI_API_KEY`.

### 🔹 Paso 5: Presupuesto Oficial, Aporte Empresarial e IVA 19% (Bloque 2 — Implementado)
- **Fórmula financiera corregida:** `subsidioSolicitado = subsidioGestion + subsidioInversion` (no se descuenta restando el aporte propio), validando topes de Gestión, Inversión y Subsidio máximo del fondo.
- Tabla editable de ítems/cotizaciones por categoría (`Gestión` / `Inversión`), fuente (`Subsidio SERCOTEC` / `Aporte Pyme`), monto neto, casilla **Afecto IVA 19%** (calcula IVA solo en ítems afectos; exentos = `$0`) y estado de cotización.
- Calcula por separado: **Subsidio solicitado**, **Aporte empresarial** (mínimo 10% en Crece/Almacenes, 3% en Semilla/Abeja), **IVA 19% no financiable** y **Caja / Reserva mínima requerida (`Aporte + IVA`)**.
- Botón para sincronizar las cifras directamente al Bloque 6 del Canvas.

### 🔹 Paso 6: Guion en 5 Actos y Teleprómpter 90 Segundos (Bloque 3 — Implementado)
- Conecta `generarPitchDesdeCanvas()` al perfil del negocio, los textos del Canvas (Paso 4) y los montos reales del Paso 5 (`subsidioSolicitado`, `aporteEmpresarialTotal`, `ivaTotal19` y `cajaReservaMinima`).
- **5 actos editables y persistentes en `localStorage`:** Si la usuaria edita manualmente algún acto, no se sobrescribe al volver a entrar al Paso 6; solo se regenera mediante botón explícito (con confirmación si hay cambios manuales).
- **Métricas en vivo:** Conteo total y por acto de palabras + duración estimada respecto al rango ideal de **130–160 palabras para 90 segundos**, junto a temporizador regresivo y control de velocidad ajustable.

### 🔹 Paso 7: Exportación Flexible y Portal SERCOTEC (Bloque 3 — Implementado)
- Mantiene intacta la descarga editable compatible con Word (`descargarWord()`).
- **Bloques individuales limpios:** Muestra los 7 bloques Canvas con conteo exacto de caracteres y palabras + botón `Copiar bloque limpio` por cada casilla del portal SERCOTEC (además de `copiarTodoTexto()`).
- **Vista previa y descarga estructurada:** Selector entre **Markdown (`.md`)** y **Texto plano (`.txt`)** con botón para copiar o descargar el expediente completo (admisibilidad, test, Canvas, presupuesto/IVA y Pitch 90 s).

---

## 4. FLUJO PARA COLABORADORAS EN GITHUB (`Abisag22/Aplicacion-IA`)

Cuando las colaboradoras creen su cuenta de GitHub y reciban acceso al repositorio `https://github.com/Abisag22/Aplicacion-IA`:

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Abisag22/Aplicacion-IA.git
   cd Aplicacion-IA
   ```
2. **Probar localmente sin instalaciones adicionales:**
   - **Opción A (`file://`):** Abrir `app.html` con doble clic en el navegador.
   - **Opción B (`http://localhost:3000/`):** Ejecutar `abrir_en_navegador.bat` (o `node server.js`).
   - *(Opcional)* Si quieren probar el proxy Gemini del servidor en local, definir la variable de entorno `GEMINI_API_KEY` antes de iniciar `server.js` o ingresarla en la UI (nunca en el código).
3. **Trabajar en rama propia:**
   ```bash
   git checkout -b feat/nombre-cambio
   ```
4. **Verificar antes de subir cambios:**
   - Confirmar que no haya claves ni secretos en `app.html`, `server.js` ni otros archivos.
   - Probar el flujo de los 7 pasos tanto en `file://` como en `http://localhost:3000/`.
   - Subir rama y abrir Pull Request hacia `main`:
     ```bash
     git add app.html server.js ESTADO_DEL_PROYECTO_SERCOTEC_AI.md
     git commit -m "Cierre SERCOTEC Pyme AI: Pasos 1-7, UF en vivo y exportacion flexible"
     git push -u origin feat/nombre-cambio
     ```

---

## 5. CHECKLIST DE CIERRE PRE-COMMIT (`Abisag22/Aplicacion-IA`)

1. **Header y UF:** Verificar que el header solo muestre `UF: $XX.XXX,XX CLP` en solo lectura y que en el Paso 2 se muestren origen, fecha del dato, botón `Actualizar UF` y edición manual sin bloqueos offline.
2. **Coherencia de fondos (Pasos 1, 2 y 5):** Confirmar aporte mínimo `10%` en Crece/Almacenes y `3%` en Semilla/Abeja, topes de Gestión/Inversión y cálculo de IVA 19% solo en ítems afectos + Caja mínima (`Aporte + IVA`).
3. **Limpieza fuera de modo Demo:** Pulsar `Empezar Mi Proyecto (Vaciar)` en Paso 4 y verificar que no queden textos de ejemplo en Paso 4, Paso 5, Paso 6 ni Paso 7.
4. **Paso 6 y Paso 7:** Editar manualmente un acto del Pitch y validar que no se pise al reentrar al Paso 6; comprobar copiado individual, vista previa `.md` / `.txt` y descarga `.doc` (`descargarWord()`).
5. **Arranque dual sin claves:** Probar `app.html` en `file://` y `server.js` en `http://localhost:3000/` (`GET /api/uf`, `GET /api/health` y fallo controlado de `/api/gemini` sin `GEMINI_API_KEY`).
