# SERCOTEC Pyme AI - Asistente de Postulación Convocatorias 2026

Aplicación integral para guiar y optimizar las postulaciones de Pymes y personas emprendedoras en Chile a los fondos concursables de **SERCOTEC** (Servicio de Cooperación Técnica):
- **Capital Crece Pyme 2026** (Hasta $5.000.000 CLP para empresas en 1ª categoría con ventas entre 200 y 25.000 UF).
- **Capital Semilla Emprende 2026** (Hasta $3.500.000 CLP para ideas y personas sin inicio de actividades).
- **Capital Abeja Emprende 2026** (Hasta $3.500.000 CLP exclusivo para mujeres emprendedoras).
- **Digitaliza tu Almacén 2026** (Hasta $2.750.000 CLP para almacenes de barrio y comercio minorista).

---

## 🚀 Características Clave Implementadas

1. **Ingesta y Diagnóstico de Bases Oficiales**:
   - Extracción estructurada (JSON) con modelo Gemini 3.1 Flash.
   - Ponderación de rúbricas oficiales (Oportunidad de mercado, Propuesta de valor, Coherencia de inversión, Pitch).
   - Contador regresivo exacto para el cierre de convocatorias.

2. **Semáforo de Admisibilidad y Elegibilidad Legal (SII / DT / TGR)**:
   - Filtro de tipo de contribuyente (1ª vs 2ª vs Sin Inicio).
   - Conversor en tiempo real de ventas en UF a CLP con verificación de rangos.
   - Detección de causas inmediatas de descalificación: deudas tributarias (TGR), antecedentes laborales (DT F30-1), rendiciones de cuentas pendientes.

3. **Simulador del Test de Caracterización SERCOTEC (Preselección)**:
   - Cuestionario de filtro eliminatorio interactivo con puntaje sobre 100 puntos.
   - Criterios de evaluación y explicaciones de por qué el evaluador penaliza frases como "buena atención" o "precios baratos".

4. **Copilot Canvas SERCOTEC (Split-Screen & Filtro Anti-Humo)**:
   - Los 7 bloques oficiales del formulario SERCOTEC: Problema/Oportunidad, Propuesta de Valor, Segmentación de Clientes, Canales, Modelo de Ingresos, Plan de Inversión y Equipo.
   - Comparación lado a lado entre el borrador de la pyme y la auditoría con sugerencia de reescritura cuantitativa (incorporando cifras regionales de Chile, métricas de retención, márgenes brutos y porcentajes).
   - Botón de 1-click para reemplazar el borrador del usuario.

5. **Simulador de Presupuesto y Cálculo Real de IVA**:
   - Desglose oficial de SERCOTEC en **Acciones de Gestión Empresarial** e **Inversiones en Activos**.
   - **Regla fiscal crítica de SERCOTEC**: El subsidio NO financia el 19% de IVA. La aplicación calcula automáticamente el desembolso líquido total que la pyme debe tener en su cuenta bancaria.

6. **Guion Estructurado y Teleprómpter de Video Pitch (90 Segundos)**:
   - Estructura obligatoria en 5 actos: Problema (0-15s), Solución (15-40s), Mercado (40-60s), Equipo (60-75s) y Uso de Fondos (75-90s).
   - Teleprómpter con cuenta regresiva en vivo y scroll automático para practicar la grabación con el celular.

7. **Exportación Formal**:
   - Descarga en formato `.docx` estructurado con matriz de presupuesto y anexos.
   - Copiador masivo para pegar directo en los formularios de postulación de la plataforma web de SERCOTEC.

---

## 🛠️ Cómo Ejecutar el Proyecto

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo Vite
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.
