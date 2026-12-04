# REPORTE TÉCNICO Y ESTADO DEL PROYECTO: SERCOTEC PYME AI

> **INSTRUCCIONES PARA LA IA QUE LEA ESTE DOCUMENTO:**  
> Este documento contiene el contexto completo, arquitectura técnica, estado de avance y la guía paso a paso del proyecto **SERCOTEC Pyme AI**, desarrollado para guiar a micro y pequeñas empresas chilenas a postular con éxito a los fondos concursables de **SERCOTEC** (Servicio de Cooperación Técnica de Chile).  
> Utiliza este informe para situarte de inmediato en el proyecto y explicarle al usuario en qué paso va, qué ha completado, qué le falta redactar o preparar, y resolver cualquier duda técnica o de negocio sobre su postulación.

---

## 1. VISIÓN GENERAL DEL PROYECTO

### ¿Qué es SERCOTEC Pyme AI?
Es una aplicación web interactiva desarrollada para resolver la alta tasa de rechazo administrativo y técnico que sufren las Pymes chilenas al postular a fondos públicos. Integra inteligencia artificial para:
1. Validar la **elegibilidad tributaria y laboral** de la empresa (evitando descalificación en admisibilidad).
2. Superar el **Test de Caracterización de Emprendimiento** (filtro eliminatorio inicial en la plataforma oficial).
3. Redactar el **Modelo Canvas oficial de SERCOTEC** eliminando "humo comercial" o generalidades, reemplazándolas por métricas cuantitativas, estadísticas regionales y justificación de mercado.
4. Simular el **Plan de Inversión y cálculo del 19% de IVA**, alertando sobre los montos que la Pyme debe tener disponibles en su cuenta bancaria.
5. Guiar la grabación del **Video Pitch obligatorio de 90 segundos** mediante un teleprómpter interactivo.
6. Exportar el expediente listo para presentar en formato Word (.docx) o copiarlo bloque a bloque al portal web.

---

## 2. HISTORIAL DE TRABAJO REALIZADO

1. **Recepción del código base (Prototipo inicial):**
   - El usuario entregó un componente React con Tailwind y Lucide Icons enfocado de forma genérica en fondos CORFO y SERCOTEC con tema oscuro (`dark mode`).

2. **Adaptación y especialización 100% en SERCOTEC:**
   - Se reestructuró la base de datos con las convocatorias oficiales chilenas de SERCOTEC 2026:
     * **Capital Crece Pyme 2026** (Hasta $5.000.000 CLP para empresas con inicio en 1ª categoría y ventas entre 200 y 25.000 UF).
     * **Capital Semilla Emprende 2026** (Hasta $3.500.000 CLP para personas naturales sin inicio de actividades o ideas tempranas).
     * **Capital Abeja Emprende 2026** (Hasta $3.500.000 CLP exclusivo para mujeres emprendedoras).
     * **Digitaliza tu Almacén 2026** (Hasta $2.750.000 CLP para almacenes de barrio y rotiserías con ventas < 5.000 UF).

3. **Cambio a Fondo Blanco (Light Theme):**
   - A solicitud del usuario, se migró toda la interfaz visual a un tema claro con fondo blanco (`bg-white` y `bg-slate-50`), bordes sutiles de alto contraste (`border-slate-200`), tipografía oscura nítida (`text-slate-900`) y acentos corporativos institucionales en naranja de SERCOTEC (`bg-orange-600`, `text-orange-700`).

4. **Creación del proyecto estructurado y accesos locales:**
   - Ubicación del proyecto: `C:\Users\almen\.gemini\antigravity\scratch\sercotec-pyme-ai`
   - Código fuente en **React 19 + Vite + Tailwind CSS**.
   - Archivo autónomo HTML/JS de ejecución directa: `app.html` (funciona con doble clic en cualquier navegador).
   - Servidor HTTP local con Node.js en `server.js` (activo en `http://localhost:3000/`).
   - Acceso directo de Windows: `Abrir_SERCOTEC_Pyme_AI.url` y script ejecutable `abrir_en_navegador.bat`.

---

## 3. MAPA DE ARCHIVOS DEL PROYECTO

El proyecto se encuentra en la ruta:
`C:\Users\almen\.gemini\antigravity\scratch\sercotec-pyme-ai\`

| Archivo | Función y Contenido |
|---|---|
| `app.html` | **Aplicación web completa autónoma** (HTML5 + Tailwind CSS + Vanilla JS) con fondo blanco. No requiere instalación de Node ni dependencias para abrirse en el navegador. |
| `src/App.jsx` | Componente raíz en React con el flujo de 7 pasos, gestión de estados, teleprómpter y calculadora financiera. |
| `src/data/sercotecFunds.js` | Base de datos oficial con fondos 2026, rúbricas de evaluación, preguntas del test de selección, borrador de prueba y sugerencias cuantitativas de la IA. |
| `src/index.css` y `index.html` | Estilos base y plantilla HTML con tema claro. |
| `package.json` y `vite.config.js` | Configuración del entorno de desarrollo modular en React/Vite. |
| `server.js` | Servidor HTTP en Node.js que sirve la aplicación en `http://localhost:3000/`. |
| `abrir_en_navegador.bat` | Script batch para iniciar el servidor y abrir el navegador predeterminado automáticamente. |
| `Abrir_SERCOTEC_Pyme_AI.url` | Acceso directo de 1-clic para Windows. |

---

## 4. GUÍA DEL FLUJO: ¿EN QUÉ PASOS VA EL USUARIO?

La aplicación está dividida en **7 pasos consecutivos**. A continuación se detalla qué se realiza en cada uno y en qué estado se encuentra el usuario:

### 🔹 PASO 1: Selección de Convocatoria y Bases Oficiales (Completado en la App)
- **Objetivo:** Elegir el fondo adecuado entre Crece, Semilla, Abeja o Digitaliza tu Almacén.
- **Qué hace el sistema:** Extrae la resolución exenta oficial, los montos máximos de subsidio, la estructura de presupuesto (topes en gastos de gestión vs. inversiones) y los porcentajes ponderados de la rúbrica oficial.
- **Regla crítica SERCOTEC:** La aplicación recuerda en todo momento que SERCOTEC **no financia el IVA (19%)**.
- **Estado del usuario:** Ya tiene preconfigurado y seleccionado el fondo **Capital Crece Pyme 2026** (o puede alternar a Semilla/Abeja con el selector superior).

---

### 🔹 PASO 2: Diagnóstico de Elegibilidad y Semáforo SII / DT (Completado en la App)
- **Objetivo:** Verificar que la Pyme cumpla los requisitos legales de admisibilidad antes de redactar.
- **Criterios evaluados automáticamente:**
  * **Tipo de Contribuyente ante el SII:** 1ª Categoría (obligatorio en Crece/Almacenes) vs. Sin Inicio o 2ª Categoría (obligatorio en Semilla/Abeja).
  * **Rango de Ventas Netas Anuales:** En Crece debe estar entre 200 UF y 25.000 UF (calculadora automática UF a CLP integrada con valor referencial de $38.500 CLP).
  * **Deudas Tributarias:** Verificación de giros morosos con Tesorería General de la República (TGR).
  * **Deudas Laborales:** Verificación de cotizaciones en Previred y certificado F30-1 de la Dirección del Trabajo.
  * **Rendiciones Pendientes:** Comprobación de no tener convenios incumplidos con SERCOTEC o CORFO.
- **Resultado del Semáforo:**
  * Verde: Requisitos validados.
  * Rojo: Faltantes mandatorios con instrucciones de cómo regularizar antes del cierre.

---

### 🔹 PASO 3: Simulador del Test de Caracterización de Emprendimiento (Filtro Eliminatorio)
- **Objetivo:** Superar el test de selección inicial que aplica la plataforma web de SERCOTEC.
- **Dinámica:**
  * Contiene 4 preguntas clave sobre: segmentación de clientes, ventaja competitiva diferencial, financiamiento del IVA y costos/márgenes unitarios.
  * Otorga puntaje simulado de 0 a 100 puntos (se recomienda superar los 80 puntos).
  * Cada alternativa incluye la **retroalimentación técnica de un evaluador SERCOTEC** explicando por qué respuestas como *"buena atención"* o *"precios más baratos"* son penalizadas por el comité evaluador.
- **Estado del usuario:** Las respuestas óptimas están precargadas y listas para estudiar.

---

### 🔹 PASO 4: Copilot Canvas SERCOTEC (Split-Screen & Redacción Anti-Humo)
- **Objetivo:** Redactar los 7 bloques del formulario oficial SERCOTEC con estándar de adjudicación.
- **Estructura Canvas evaluada:**
  1. *Problema u Oportunidad de Mercado:* Justificación de brechas no resueltas.
  2. *Propuesta de Valor y Atributos Únicos:* Diferenciación frente a la competencia directa.
  3. *Clientes y Segmentación:* Desglose de cliente B2C (consumidor final) y B2B (empresas/cafeterías/retail) con tickets promedio.
  4. *Canales de Distribución y Omnicanalidad:* Logística, tiempos de entrega y tasa de conversión.
  5. *Modelo de Ingresos y Proyección Financiera:* Costos directos, margen de contribución, punto de equilibrio mensual y ventas estimadas.
  6. *Justificación del Plan de Inversión:* Justificación técnica de las maquinarias y gastos solicitados.
  7. *Capacidad y Dedicación del Equipo:* Horas semanales (44 hrs), roles de dirección y certificaciones sanitarias o de inocuidad.
- **Función del Copilot:**
  * **Pantalla izquierda:** Borrador editable de la Pyme.
  * **Pantalla derecha:** Auditoría de evaluador SERCOTEC con nota preliminar (de 1.0 a 7.0) y sugerencia de reescritura que reemplaza frases vagas por datos numéricos verificables.
  * Botón de 1-clic para transferir la redacción sugerida al borrador.

---

### 🔹 PASO 5: Simulador de Presupuesto y Cálculo Real del IVA
- **Objetivo:** Cuadrar financieramente el proyecto y saber exactamente cuánto dinero en efectivo debe desembolsar la Pyme.
- **Desglose normativo:**
  * **Acciones de Gestión Empresarial:** Asistencia técnica, capacitaciones, marketing digital y ferias (tope hasta $1.000.000 CLP en Crece).
  * **Inversiones:** Maquinarias, herramientas, adecuación de infraestructura y capital de trabajo (tope hasta $4.000.000 CLP en Crece).
  * **Aporte Empresarial Obligatorio:** Mínimo 10% del subsidio en Crece (ej. $500.000 CLP).
  * **Cálculo del IVA (19%):** Calcula automáticamente el 19% de las facturas que SERCOTEC **no paga** (aprox. $950.000 a $1.045.000 CLP).
  * **Desembolso Líquido Total:** Suma el Aporte Propio + IVA para que la Pyme conozca el fondo de reserva bancario necesario.

---

### 🔹 PASO 6: Generador de Guion y Teleprómpter de Video Pitch (90 Segundos)
- **Objetivo:** Grabar el video obligatorio que pondera entre el 10% y el 25% de la nota final.
- **Estructura Oficial en 5 Actos:**
  * Acto 1 (0 a 15s): *El Problema / Gancho inicial.*
  * Acto 2 (15 a 40s): *Tu Solución y Propuesta de Valor Diferenciada.*
  * Acto 3 (40 a 60s): *Mercado, Clientes y Tracción Comercial.*
  * Acto 4 (60 a 75s): *El Equipo Fundador y Dedicación.*
  * Acto 5 (75 a 90s): *Uso del Subsidio SERCOTEC y Cierre Convincente.*
- **Teleprómpter en la App:**
  * Cronómetro de cuenta regresiva de 90 a 0 segundos.
  * Botones de Reproducir / Pausar / Reiniciar.
  * Barra de velocidad de desplazamiento de texto para leer fluidamente frente a la cámara del teléfono.
  * Instrucciones para subir el video a YouTube/Vimeo en modo **"Oculto" (Unlisted)**, nunca "Privado".

---

### 🔹 PASO 7: Exportación Formal (.DOCX) y Checklist de Envío
- **Objetivo:** Respaldar el proyecto y transferir la información al portal web de SERCOTEC.
- **Opciones disponibles:**
  * **Descargar .DOCX:** Compila un documento formal con todos los antecedentes, el Canvas optimizado, el balance presupuestario con IVA y el guion del pitch.
  * **Copiar Todos los Bloques:** Copia todo el contenido en texto plano limpio listo para pegar casilla por casilla en la plataforma web de postulación.
  * **Checklist final:** Lista de verificación (Carpeta tributaria descargada para "Solicitar Crédito", video en modo oculto, cotizaciones formales al peso, reserva para el IVA).

---

## 5. CÓDIGO CLAVE DE LA APLICACIÓN

### Base de Datos de Fondos (`src/data/sercotecFunds.js`):
Contiene los objetos de configuración con las resoluciones exentas, montos, rúbricas y el borrador de ejemplo de una pastelería funcional patagónica (*"Patagonia Sana"*):
```javascript
export const FONDOS_SERCOTEC = [
  {
    id: 'sercotec-crece-2026',
    institucion: 'SERCOTEC',
    tipo: 'Empresa en Marcha',
    nombre: 'Capital Crece Pyme 2026 - Fondo de Desarrollo Empresarial',
    resolucionExenta: 'Res. Ex. N° 2104/2026 - Dirección Nacional SERCOTEC',
    subsidioMaximo: 5000000,
    aporteMinimoPct: 10,
    ivaFinanciable: false,
    estructuraPresupuesto: {
      gestionMax: 1000000,
      inversionMax: 4000000
    }
  },
  // Semilla Emprende ($3.5M), Abeja Emprende ($3.5M), Digitaliza tu Almacén ($2.75M)
];
```

---

## 6. PRÓXIMOS PASOS RECOMENDADOS PARA EL USUARIO

Si vas a continuar trabajando con el usuario, estos son los pasos prácticos que debe seguir para postular:

1. **Ajustar el borrador a su propio rubro:**  
   Actualmente la app tiene cargado el ejemplo de pastelería saludable (*Patagonia Sana*). El usuario debe reemplazar los textos en el **Paso 4 (Copilot Canvas)** con su negocio real (servicios, taller, comercio, turismo, tecnología, etc.).
2. **Descargar su Carpeta Tributaria del SII:**  
   Debe ingresar a `sii.cl` con RUT y Clave Tributaria, ir a *Servicios Online > Situación Tributaria > Carpeta Tributaria Electrónica > Carpeta Tributaria para Solicitar Crédito* (debe incluir los últimos 24 F29 y el último F22).
3. **Solicitar 3 cotizaciones formales:**  
   Para las maquinarias o capacitaciones que presupueste en el **Paso 5**, debe tener cotizaciones en PDF con RUT del proveedor y valor neto + IVA desglosado.
4. **Grabar el Video Pitch en 90 segundos:**  
   Utilizar el teleprómpter del **Paso 6** para grabar el video con el celular de forma horizontal y subirlo a YouTube en modo "Oculto".
5. **Ingresar a la plataforma de SERCOTEC y pegar la postulación:**  
   Usar el botón *"Copiar Bloques"* del **Paso 7** para rellenar el formulario oficial antes del cierre de la convocatoria.
