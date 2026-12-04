import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, Sparkles, Clock, AlertTriangle, CheckCircle, XCircle, 
  HelpCircle, Copy, Download, RefreshCw, FileText, Upload, ChevronRight, 
  Award, Edit3, ArrowRight, Check, AlertCircle, Info, Calculator, 
  Video, Play, Pause, RotateCcw, DollarSign, Store, Users, Target, 
  Briefcase, TrendingUp, ChevronDown, ExternalLink, Bookmark
} from 'lucide-react';
import { 
  FONDOS_SERCOTEC, 
  TEST_CARACTERIZACION_PREGUNTAS, 
  BORRADOR_SERCOTEC_DEMO, 
  OPTIMIZACION_SERCOTEC_IA, 
  GUION_PITCH_SERCOTEC 
} from './data/sercotecFunds';

export default function App() {
  // Estado general
  const [selectedFondoId, setSelectedFondoId] = useState(FONDOS_SERCOTEC[0].id);
  const [activeStep, setActiveStep] = useState(1);
  const [isProcessingGemini, setIsProcessingGemini] = useState(false);
  const [geminiJsonExtracted, setGeminiJsonExtracted] = useState(null);

  // Valor UF referencial 2026 en Chile
  const VALOR_UF = 38500;

  // Fondo seleccionado
  const fondoActual = FONDOS_SERCOTEC.find(f => f.id === selectedFondoId) || FONDOS_SERCOTEC[0];

  // Documentos cargados de la Pyme
  const [uploadedFiles, setUploadedFiles] = useState([
    { name: 'Carpeta_Tributaria_SII_Credito_2025_2026.pdf', size: '2.8 MB', type: 'f29', status: 'valid', label: 'Carpeta Tributaria SII' },
    { name: 'Certificado_F30_1_Direccion_del_Trabajo.pdf', size: '340 KB', type: 'dt', status: 'valid', label: 'Certificado Laboral DT' },
    { name: 'Cotizacion_Formal_Horno_Convector.pdf', size: '890 KB', type: 'cotizacion', status: 'valid', label: 'Cotización Maquinaria' },
    { name: 'Estatuto_Actualizado_Empresas_en_un_Dia.pdf', size: '1.2 MB', type: 'estatuto', status: 'valid', label: 'Vigencia de Sociedad' }
  ]);

  // Borrador de postulación
  const [borrador, setBorrador] = useState(BORRADOR_SERCOTEC_DEMO);
  const [optimizacionIA, setOptimizacionIA] = useState(OPTIMIZACION_SERCOTEC_IA);
  const [copiedField, setCopiedField] = useState(null);
  const [isExportingDoc, setIsExportingDoc] = useState(false);

  // Filtros de elegibilidad paso 2
  const [tipoContribuyente, setTipoContribuyente] = useState('primera'); // 'primera', 'segunda', 'sin_inicio'
  const [ventasAnualesUF, setVentasAnualesUF] = useState(1250);
  const [tieneDeudaSII, setTieneDeudaSII] = useState(false);
  const [tieneDeudaDT, setTieneDeudaDT] = useState(false);
  const [tieneRendicionPendiente, setTieneRendicionPendiente] = useState(false);

  // Test de caracterización
  const [respuestasTest, setRespuestasTest] = useState({
    p1: 2,
    p2: 2,
    p3: 2,
    p4: 2
  });

  // Presupuesto / Plan de Inversión
  const [gastoGestion, setGastoGestion] = useState(1000000);
  const [gastoInversion, setGastoInversion] = useState(4000000);
  const [aportePymePct, setAportePymePct] = useState(10); // 10%

  // Teleprómpter Pitch 90s
  const [pitchTimer, setPitchTimer] = useState(90);
  const [isPitchRunning, setIsPitchRunning] = useState(false);
  const [pitchSpeed, setPitchSpeed] = useState(30);
  const teleprompterRef = useRef(null);

  // Cuenta regresiva fecha de cierre
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(fondoActual.fechaCierre) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60)
        });
      }
    };
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000);
    return () => clearInterval(timer);
  }, [fondoActual]);

  // Actualizar parsing al cambiar de fondo
  useEffect(() => {
    ejecutarGeminiMultimodalParsing(fondoActual);
    if (fondoActual.id === 'sercotec-semilla-2026' || fondoActual.id === 'sercotec-abeja-2026') {
      setTipoContribuyente('sin_inicio');
      setVentasAnualesUF(0);
      setGastoGestion(500000);
      setGastoInversion(3000000);
      setAportePymePct(3);
    } else if (fondoActual.id === 'sercotec-almacenes-2026') {
      setTipoContribuyente('primera');
      setVentasAnualesUF(1800);
      setGastoGestion(750000);
      setGastoInversion(2000000);
      setAportePymePct(10);
    } else {
      setTipoContribuyente('primera');
      setVentasAnualesUF(1250);
      setGastoGestion(1000000);
      setGastoInversion(4000000);
      setAportePymePct(10);
    }
  }, [selectedFondoId]);

  // Manejo de Teleprómpter
  useEffect(() => {
    let interval = null;
    if (isPitchRunning && pitchTimer > 0) {
      interval = setInterval(() => {
        setPitchTimer(prev => prev - 1);
        if (teleprompterRef.current) {
          teleprompterRef.current.scrollTop += pitchSpeed / 10;
        }
      }, 100);
    } else if (pitchTimer === 0) {
      setIsPitchRunning(false);
    }
    return () => clearInterval(interval);
  }, [isPitchRunning, pitchTimer, pitchSpeed]);

  const togglePitchPlay = () => {
    if (pitchTimer === 0) setPitchTimer(90);
    setIsPitchRunning(!isPitchRunning);
  };

  const resetPitch = () => {
    setIsPitchRunning(false);
    setPitchTimer(90);
    if (teleprompterRef.current) {
      teleprompterRef.current.scrollTop = 0;
    }
  };

  // Simulación análisis Gemini Flash
  const ejecutarGeminiMultimodalParsing = (fondo) => {
    setIsProcessingGemini(true);
    setTimeout(() => {
      setGeminiJsonExtracted({
        timestamp: new Date().toISOString(),
        modelo: 'Gemini 3.1 Flash - SERCOTEC Official Parser',
        status: 'BASES_PARSED_SUCCESS',
        organismo: fondo.institucion,
        programa: fondo.nombre,
        resolucion_oficial: fondo.resolucionExenta,
        fecha_cierre_limite: fondo.fechaCierre,
        subsidio_maximo_clp: fondo.subsidioMaximo,
        aporte_empresarial_min_pct: fondo.aporteMinimoPct,
        iva_financiable: false,
        reglas_presupuesto: {
          max_gestion: fondo.estructuraPresupuesto.gestionMax,
          max_inversion: fondo.estructuraPresupuesto.inversionMax,
          permite_infraestructura: true,
          tope_capital_trabajo_pct: 30
        },
        criterios_rubrica: fondo.rubrica.map(r => ({
          criterio: r.nombre,
          ponderacion: `${r.peso}%`,
          estandar: r.exigencia
        }))
      });
      setIsProcessingGemini(false);
    }, 700);
  };

  // Diagnóstico de elegibilidad
  const calcularDiagnosticoElegibilidad = () => {
    const cumple = [];
    const falta = [];
    const advertencias = [];

    if (fondoActual.id === 'sercotec-crece-2026') {
      if (tipoContribuyente === 'primera') {
        cumple.push({ titulo: 'Inicio de Actividades en 1ª Categoría', detalle: 'Acreditado ante el SII para personas naturales o jurídicas.' });
      } else {
        falta.push({ 
          titulo: 'Exige Inicio de Actividades en 1ª Categoría', 
          gravedad: 'INADMISIBLE', 
          solucion: 'Capital Crece exige tener ventas comerciales con boleta/factura en 1ª categoría. Si eres idea o sin inicio, postula a Capital Semilla o Abeja.' 
        });
      }

      if (ventasAnualesUF >= 200 && ventasAnualesUF <= 25000) {
        cumple.push({ 
          titulo: `Ventas Netas dentro de Rango (${ventasAnualesUF} UF)`, 
          detalle: `Cumple el tramo oficial de Crece (200 UF a 25.000 UF = ~$${(ventasAnualesUF * VALOR_UF).toLocaleString('es-CL')} CLP)` 
        });
      } else if (ventasAnualesUF < 200) {
        falta.push({ 
          titulo: `Ventas anuales insuficientes (${ventasAnualesUF} UF < 200 UF)`, 
          gravedad: 'INADMISIBLE', 
          solucion: 'Las bases de Crece exigen un mínimo de 200 UF de ventas en los últimos 12 meses (o 20 UF para empresas con menos de un año de vida).' 
        });
      } else {
        falta.push({ 
          titulo: `Ventas exceden límite pyme (${ventasAnualesUF} UF > 25.000 UF)`, 
          gravedad: 'INADMISIBLE', 
          solucion: 'Empresa supera el tamaño de Pequeña Empresa para SERCOTEC. Debes postular a líneas CORFO de mayor escala.' 
        });
      }
    } else if (fondoActual.id === 'sercotec-semilla-2026' || fondoActual.id === 'sercotec-abeja-2026') {
      if (tipoContribuyente === 'sin_inicio' || tipoContribuyente === 'segunda') {
        cumple.push({ titulo: 'Sin Inicio en 1ª Categoría (Emprendedor Inicial)', detalle: 'Cumple requisito de perfil para Capital Semilla / Abeja.' });
      } else {
        falta.push({ 
          titulo: 'Empresa ya tiene Inicio de Actividades en 1ª Categoría', 
          gravedad: 'INADMISIBLE', 
          solucion: 'Si ya tienes inicio en 1ª categoría con ventas, debes postular a Capital Crece o Digitaliza tu Almacén, no a Semilla/Abeja.' 
        });
      }
    } else if (fondoActual.id === 'sercotec-almacenes-2026') {
      if (tipoContribuyente === 'primera') {
        cumple.push({ titulo: 'Almacén formalizado en 1ª Categoría', detalle: 'Habilitado para postular al programa de modernización comercial.' });
      } else {
        falta.push({ titulo: 'Requiere inicio de actividades de almacén en 1ª Categoría', gravedad: 'INADMISIBLE', solucion: 'Debe ser almacén formalizado ante SII.' });
      }
      if (ventasAnualesUF <= 5000) {
        cumple.push({ titulo: `Ventas inferiores a 5.000 UF (${ventasAnualesUF} UF)`, detalle: 'Cumple con el tamaño máximo de almacén de barrio.' });
      } else {
        falta.push({ titulo: `Ventas superan 5.000 UF`, gravedad: 'INADMISIBLE', solucion: 'El programa está reservado exclusivamente para microalmacenes de barrio.' });
      }
    }

    if (!tieneDeudaSII) {
      cumple.push({ titulo: 'Sin Deudas Tributarias Morosas (TGR / SII)', detalle: 'Certificado de Tesorería al día sin giros pendientes.' });
    } else {
      falta.push({ titulo: 'Deuda Tributaria Activa con TGR/SII', gravedad: 'CRÍTICO', solucion: 'Firmar convenio de pago en TGR o saldar la deuda antes del cierre de postulación.' });
    }

    if (!tieneDeudaDT) {
      cumple.push({ titulo: 'Sin Deudas Laborales ni Previsionales (F30-1 DT)', detalle: 'Boletín del Trabajo limpio y cotizaciones de Previred pagadas.' });
    } else {
      falta.push({ titulo: 'Deuda Laboral o Previsional Registrada', gravedad: 'CRÍTICO', solucion: 'Las deudas con trabajadores o Previred provocan descalificación automática en el examen de admisibilidad.' });
    }

    if (!tieneRendicionPendiente) {
      cumple.push({ titulo: 'Sin Rendiciones Pendientes con SERCOTEC', detalle: 'Historial libre de convenios incumplidos.' });
    } else {
      falta.push({ titulo: 'Rendición de Cuentas Pendiente con el Estado', gravedad: 'BLOQUEANTE', solucion: 'Cerrar administrativamente cualquier proyecto previo adjudicado.' });
    }

    advertencias.push({
      titulo: 'Financiamiento del IVA (19%)',
      detalle: 'Recuerda que SERCOTEC NO FINANCIA EL IVA. La pyme debe pagar con fondos propios el 19% del valor neto de las facturas de compra.'
    });

    return {
      cumple,
      falta,
      advertencias,
      esAdmisible: falta.length === 0,
      puntajeEstimado: falta.length === 0 ? 'ADMISIBLE PARA EVALUACIÓN TÉCNICA' : 'RECHAZO ADMINISTRATIVO DETECTADO'
    };
  };

  const diagnostico = calcularDiagnosticoElegibilidad();

  // Cálculo de Presupuesto
  const totalNetoProyecto = Number(gastoGestion) + Number(gastoInversion);
  const aportePymeNeto = Math.round(totalNetoProyecto * (aportePymePct / 100));
  const subsidioSercotecCalculado = totalNetoProyecto - aportePymeNeto;
  const ivaEstimado19 = Math.round(totalNetoProyecto * 0.19);
  const totalBolsilloPyme = aportePymeNeto + ivaEstimado19;

  // Calculo puntaje Test de Caracterización
  const calcularPuntajeTest = () => {
    let puntos = 0;
    TEST_CARACTERIZACION_PREGUNTAS.forEach(p => {
      const idx = respuestasTest[p.id] ?? 0;
      puntos += p.opciones[idx].puntos;
    });
    return Math.min(100, Math.round((puntos / (TEST_CARACTERIZACION_PREGUNTAS.length * 50)) * 100));
  };

  const testScore = calcularPuntajeTest();

  const handleBorradorChange = (key, val) => {
    setBorrador(prev => ({ ...prev, [key]: val }));
  };

  const handleCopyBlock = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleExportDocx = () => {
    setIsExportingDoc(true);
    setTimeout(() => {
      setIsExportingDoc(false);
      const textOutput = 
`========================================================================
POSTULACIÓN OFICIAL OPTIMIZADA SERCOTEC CONVOCATORIA 2026
PROGRAMA: ${fondoActual.nombre}
RESOLUCIÓN EXENTA: ${fondoActual.resolucionExenta}
INSTITUCIÓN: ${fondoActual.institucion}
FECHA GENERACIÓN: ${new Date().toLocaleDateString('es-CL')}
========================================================================

--- 1. RESUMEN DE ANTECEDENTES Y ADMISIBILIDAD ---
- Tipo de Empresa: ${tipoContribuyente === 'primera' ? 'Primera Categoría SII' : 'Segunda Categoría / Emprendedor Inicial'}
- Ventas Anuales: ${ventasAnualesUF} UF ($${(ventasAnualesUF * VALOR_UF).toLocaleString('es-CL')} CLP)
- Estado Administrativo: ${diagnostico.esAdmisible ? 'ADMISIBLE 100%' : 'REQUIERE CORREGIR OBSERVACIONES'}
- Puntaje Test Caracterización: ${testScore} / 100 puntos

--- 2. PLAN DE TRABAJO Y MODELO CANVAS SERCOTEC ---
[1. PROBLEMA Y OPORTUNIDAD EN EL MERCADO]
${borrador.problema}

[2. PROPUESTA DE VALOR Y DIFERENCIACIÓN]
${borrador.propuestaValor}

[3. SEGMENTACIÓN DE CLIENTES]
${borrador.clientes}

[4. CANALES DE DISTRIBUCIÓN Y LOGÍSTICA]
${borrador.canales}

[5. MODELO DE INGRESOS Y PROYECCIÓN FINANCIERA]
${borrador.modeloIngresos}

[6. PLAN DE COMPRAS E INVERSIONES]
${borrador.planInversion}

[7. CAPACIDAD DEL EQUIPO Y EXPERIENCIA]
${borrador.equipo}

--- 3. ESTRUCTURA DE PRESUPUESTO OFICIAL SERCOTEC ---
- Acciones de Gestión Empresarial: $${Number(gastoGestion).toLocaleString('es-CL')} CLP
- Inversiones en Activos Fijos / Capital de Trabajo: $${Number(gastoInversion).toLocaleString('es-CL')} CLP
- Total Proyecto Neto: $${totalNetoProyecto.toLocaleString('es-CL')} CLP
- Subsidio Solicitado SERCOTEC: $${subsidioSercotecCalculado.toLocaleString('es-CL')} CLP
- Aporte Empresarial Pyme (${aportePymePct}%): $${aportePymeNeto.toLocaleString('es-CL')} CLP
- IVA Estimado no financiable (19% asumido por Pyme): $${ivaEstimado19.toLocaleString('es-CL')} CLP
- Total Líquido a Desembolsar por la Pyme (Aporte + IVA): $${totalBolsilloPyme.toLocaleString('es-CL')} CLP

--- 4. GUION OFICIAL VIDEO PITCH (90 SEGUNDOS) ---
${GUION_PITCH_SERCOTEC.partes.map(p => `[${p.segundos} - ${p.etapa}]\n${p.textoEjemplo}`).join('\n\n')}

Generado por FondoPyme Chile AI - Asistente Especializado en Fondos Públicos SERCOTEC.
`;

      const element = document.createElement("a");
      const file = new Blob([textOutput], {type: 'text/plain;charset=utf-8'});
      element.href = URL.createObjectURL(file);
      element.download = `Postulacion_${fondoActual.id}_${new Date().toISOString().slice(0,10)}.docx`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-16 selection:bg-orange-500 selection:text-white">
      
      {/* HEADER PRINCIPAL SERCOTEC - FONDO BLANCO */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3.5 gap-4">
            
            {/* Logo y Branding */}
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-orange-600 via-amber-500 to-red-500 flex items-center justify-center shadow-md shadow-orange-500/20 shrink-0">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-black tracking-tight text-slate-900 flex items-center gap-1.5">
                    SERCOTEC <span className="text-orange-600 font-extrabold text-sm px-2 py-0.5 rounded-md bg-orange-50 border border-orange-200">Pyme AI</span>
                  </h1>
                  <span className="hidden sm:inline-flex bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-200 items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-600" /> Convocatorias 2026
                  </span>
                </div>
                <p className="text-xs text-slate-500">Postulación asistida, rúbricas oficiales y simulador de cofinanciamiento</p>
              </div>
            </div>

            {/* Selector de Convocatorias SERCOTEC */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <select 
                  value={selectedFondoId}
                  onChange={(e) => setSelectedFondoId(e.target.value)}
                  className="w-full sm:w-84 bg-white text-slate-800 border border-slate-300 hover:border-orange-500 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition cursor-pointer shadow-sm"
                >
                  {FONDOS_SERCOTEC.map((f) => (
                    <option key={f.id} value={f.id}>
                      [{f.tipo}] {f.nombre}
                    </option>
                  ))}
                </select>
              </div>

              {/* Indicador de Valor UF */}
              <div className="bg-slate-100/90 px-3 py-2 rounded-xl border border-slate-200 text-xs flex items-center justify-between sm:justify-start gap-2 shadow-inner">
                <span className="text-slate-500 font-mono">UF Referencial:</span>
                <span className="font-bold text-amber-700 font-mono">${VALOR_UF.toLocaleString('es-CL')} CLP</span>
              </div>
            </div>

          </div>
        </div>

        {/* Barra Informativa de Resolución y Cierre */}
        <div className="bg-slate-50/90 border-t border-slate-200 px-4 py-2 text-xs">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div className="flex flex-wrap items-center gap-2 text-slate-600">
              <span className="bg-orange-50 text-orange-800 px-2.5 py-0.5 rounded font-mono border border-orange-200 text-xs font-semibold">
                {fondoActual.resolucionExenta}
              </span>
              <span className="text-slate-500">• Subsidio: <strong className="text-emerald-700 font-bold">{fondoActual.subsidioTexto}</strong></span>
              <span className="text-slate-500">• Aporte Pyme: <strong className="text-amber-700 font-bold">{fondoActual.aporteTexto}</strong></span>
            </div>

            {/* Contador Regresivo */}
            <div className="flex items-center gap-2 text-amber-900 bg-amber-50 px-3 py-1 rounded-lg border border-amber-200 text-xs font-medium">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              <span>Cierre de postulación: <strong>{timeLeft.days} días, {timeLeft.hours} hrs {timeLeft.minutes} min</strong></span>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENEDOR PRINCIPAL */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">

        {/* BARRA DE NAVEGACIÓN EN 7 PASOS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-6">
          {[
            { num: 1, title: 'Bases & IA', icon: FileText },
            { num: 2, title: 'Elegibilidad SII', icon: ShieldCheck },
            { num: 3, title: 'Test Caracterización', icon: Award },
            { num: 4, title: 'Copilot Canvas', icon: Edit3 },
            { num: 5, title: 'Presupuesto e IVA', icon: Calculator },
            { num: 6, title: 'Pitch 90s', icon: Video },
            { num: 7, title: 'Exportar .DOCX', icon: Download }
          ].map((step) => {
            const Icon = step.icon;
            const isActive = activeStep === step.num;
            return (
              <button
                key={step.num}
                onClick={() => setActiveStep(step.num)}
                className={`flex items-center p-3 rounded-2xl border text-left transition-all ${
                  isActive 
                    ? 'bg-orange-50/80 border-orange-500 text-orange-950 shadow-sm' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 shadow-sm'
                }`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center mr-2.5 font-bold text-xs shrink-0 ${
                  isActive ? 'bg-orange-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600'
                }`}>
                  {step.num}
                </div>
                <div className="truncate">
                  <div className={`text-[10px] uppercase font-bold ${isActive ? 'text-orange-700' : 'text-slate-400'}`}>Paso {step.num}</div>
                  <div className={`text-xs font-semibold truncate flex items-center gap-1 ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>
                    <Icon className="w-3.5 h-3.5 shrink-0 text-orange-600" />
                    {step.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* PASO 1: BASES OFICIALES SERCOTEC & EXTRACTOR IA */}
        {activeStep === 1 && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-lg text-xs font-black bg-orange-100 text-orange-800 border border-orange-200">
                      SERCOTEC {fondoActual.tipo}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                      Subsidio No Reembolsable
                    </span>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900">{fondoActual.nombre}</h2>
                  <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">{fondoActual.descripcion}</p>
                </div>

                <button
                  onClick={() => ejecutarGeminiMultimodalParsing(fondoActual)}
                  disabled={isProcessingGemini}
                  className="inline-flex items-center justify-center px-5 py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-bold rounded-2xl shadow-md shadow-orange-600/20 transition disabled:opacity-50 shrink-0 cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${isProcessingGemini ? 'animate-spin' : ''}`} />
                  {isProcessingGemini ? 'Extrayendo Normativa SERCOTEC...' : 'Re-analizar Bases con Gemini'}
                </button>
              </div>

              {/* Rúbrica y Requisitos de las Bases */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Visualizador de Rúbrica */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center">
                      <Award className="w-4 h-4 mr-2 text-orange-600" />
                      Rúbrica de Evaluación Oficial ({fondoActual.rubrica.length} Criterios)
                    </h3>
                    <span className="text-xs bg-white text-slate-600 px-2.5 py-0.5 rounded font-mono border border-slate-200 shadow-sm">
                      Total: 100%
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {fondoActual.rubrica.map((criterio, idx) => (
                      <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200 flex items-start justify-between gap-3 text-xs shadow-sm">
                        <div>
                          <div className="font-bold text-slate-900">{criterio.nombre}</div>
                          <div className="text-slate-500 text-xs mt-0.5">{criterio.exigencia}</div>
                        </div>
                        <span className="px-2.5 py-1 rounded bg-orange-50 text-orange-700 font-mono font-bold text-xs shrink-0 border border-orange-200">
                          {criterio.peso}%
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Advertencia importante de SERCOTEC sobre IVA */}
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-amber-950">
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" /> Regla de Oro SERCOTEC sobre el IVA:
                    </div>
                    <p className="text-xs leading-relaxed text-amber-800">
                      SERCOTEC nunca financia el IVA de las compras a personas naturales o jurídicas afectas a IVA. La Pyme debe tener el 19% en efectivo disponible al momento de ejecutar los gastos.
                    </p>
                  </div>
                </div>

                {/* Salida JSON Estructurada por Gemini */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center">
                        <Sparkles className="w-4 h-4 mr-2 text-emerald-600" />
                        JSON de Parámetros Normativos SERCOTEC
                      </h3>
                      <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded font-mono border border-emerald-200 font-semibold">
                        Validado 2026
                      </span>
                    </div>

                    <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto max-h-72 shadow-inner">
                      {isProcessingGemini ? (
                        <div className="flex items-center justify-center py-12 text-slate-400 space-x-2">
                          <RefreshCw className="w-5 h-5 animate-spin text-orange-400" />
                          <span>Extrayendo topes de gasto, IVA y ponderaciones con Gemini 3.1 Flash...</span>
                        </div>
                      ) : (
                        <pre>{JSON.stringify(geminiJsonExtracted, null, 2)}</pre>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-200 flex justify-between items-center text-xs">
                    <span className="text-slate-600 font-medium">¿Listo para validar si tu empresa es admisible?</span>
                    <button
                      onClick={() => setActiveStep(2)}
                      className="flex items-center px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl transition shadow-md shadow-orange-600/20 cursor-pointer"
                    >
                      Paso 2: Diagnóstico de Admisibilidad
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* PASO 2: DIAGNÓSTICO DE ELEGIBILIDAD & SEMÁFORO SII / DT */}
        {activeStep === 2 && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              
              {/* Header del Diagnóstico */}
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <ShieldCheck className="w-6 h-6 text-orange-600" />
                    Evaluador de Elegibilidad y Admisibilidad Administrativa
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Evita el 65% de las descalificaciones automáticas verificando tus antecedentes tributarios y laborales antes de redactar.
                  </p>
                </div>

                <div className={`px-4 py-2 rounded-xl border text-xs font-extrabold flex items-center gap-2 shadow-sm ${
                  diagnostico.esAdmisible 
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                    : 'bg-red-50 text-red-800 border-red-200'
                }`}>
                  {diagnostico.esAdmisible ? <CheckCircle className="w-4 h-4 text-emerald-600" /> : <XCircle className="w-4 h-4 text-red-600" />}
                  {diagnostico.puntajeEstimado}
                </div>
              </div>

              {/* Controles de Configuración de la Pyme */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Panel de Entradas de la Pyme */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Parámetros Tributarios de tu Negocio
                  </h3>

                  {/* Tipo de Inicio ante el SII */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Tipo de Contribuyente ante el SII:</label>
                    <select
                      value={tipoContribuyente}
                      onChange={(e) => setTipoContribuyente(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 shadow-sm"
                    >
                      <option value="primera">1ª Categoría (Empresa SpA, Ltda, EIRL o Persona Natural con giro comercial)</option>
                      <option value="segunda">2ª Categoría (Sólo Boletas de Honorarios por servicios profesionales)</option>
                      <option value="sin_inicio">Sin Inicio de Actividades ante el SII (Emprendedor Inicial / Idea)</option>
                    </select>
                  </div>

                  {/* Facturación Anual en UF */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <label className="font-semibold text-slate-700">Ventas Netas Anuales (F29):</label>
                      <span className="font-mono font-bold text-amber-700">{ventasAnualesUF} UF</span>
                    </div>
                    <input 
                      type="range"
                      min={0}
                      max={30000}
                      step={50}
                      value={ventasAnualesUF}
                      onChange={(e) => setVentasAnualesUF(Number(e.target.value))}
                      className="w-full accent-orange-600 cursor-pointer"
                    />
                    <div className="text-xs text-slate-500 font-mono">
                      Equivalente aproximado: ${(ventasAnualesUF * VALOR_UF).toLocaleString('es-CL')} CLP
                    </div>
                  </div>

                  {/* Checkboxes de Deudas */}
                  <div className="pt-2 border-t border-slate-200 space-y-2">
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Declaración de Situación Legal:</label>
                    
                    <label className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={tieneDeudaSII}
                        onChange={(e) => setTieneDeudaSII(e.target.checked)}
                        className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                      />
                      <span>Tengo giros pendientes o deuda con Tesorería (TGR)</span>
                    </label>

                    <label className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={tieneDeudaDT}
                        onChange={(e) => setTieneDeudaDT(e.target.checked)}
                        className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                      />
                      <span>Tengo deudas laborales o en Previred sin regularizar</span>
                    </label>

                    <label className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={tieneRendicionPendiente}
                        onChange={(e) => setTieneRendicionPendiente(e.target.checked)}
                        className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                      />
                      <span>Tengo rendiciones pendientes con SERCOTEC / CORFO</span>
                    </label>
                  </div>
                </div>

                {/* Semáforo en 2 Columnas: Cumple vs Faltantes */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Cumple (Verde) */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-emerald-200 relative overflow-hidden flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="w-full h-1 bg-emerald-500 absolute top-0 left-0"></div>
                      <div className="flex items-center space-x-2 text-emerald-800 font-bold mb-3 text-xs uppercase tracking-wider">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        <span>Requisitos Cumplidos ({diagnostico.cumple.length})</span>
                      </div>

                      <div className="space-y-2.5">
                        {diagnostico.cumple.map((item, idx) => (
                          <div key={idx} className="p-3 bg-white border border-emerald-200 rounded-xl text-xs shadow-sm">
                            <div className="font-bold text-emerald-800">{item.titulo}</div>
                            <div className="text-slate-500 text-xs mt-0.5">{item.detalle}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Faltante Mandatorio (Rojo) */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-red-200 relative overflow-hidden flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="w-full h-1 bg-red-500 absolute top-0 left-0"></div>
                      <div className="flex items-center space-x-2 text-red-800 font-bold mb-3 text-xs uppercase tracking-wider">
                        <XCircle className="w-4 h-4 text-red-600" />
                        <span>Faltantes Mandatorios ({diagnostico.falta.length})</span>
                      </div>

                      {diagnostico.falta.length === 0 ? (
                        <div className="p-6 text-center text-xs text-slate-500 space-y-2">
                          <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                          <div className="font-bold text-emerald-800 text-sm">¡Sin Bloqueos Administrativos!</div>
                          <p className="text-xs text-slate-500">Tu empresa cumple con todos los filtros de entrada exigidos en las bases oficiales de {fondoActual.nombre}.</p>
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          {diagnostico.falta.map((item, idx) => (
                            <div key={idx} className="p-3 bg-white border border-red-200 rounded-xl text-xs shadow-sm">
                              <div className="font-bold text-red-800">{item.titulo}</div>
                              <div className="text-red-600 font-mono text-[10px] uppercase font-bold">{item.gravedad}</div>
                              <div className="text-slate-600 text-xs mt-1">
                                <strong>Cómo resolverlo:</strong> {item.solucion}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                </div>

              </div>

              {/* Documentos a Adjuntar */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center">
                  <FileText className="w-4 h-4 mr-2 text-orange-600" />
                  Documentos Oficiales Verificados en la Carpeta de Postulación
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {uploadedFiles.map((file, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs shadow-sm">
                      <div className="truncate mr-2">
                        <div className="font-semibold text-slate-900 truncate">{file.label}</div>
                        <div className="text-xs text-slate-500 font-mono truncate">{file.name}</div>
                      </div>
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Botón Siguiente */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setActiveStep(3)}
                  className="flex items-center px-6 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-xs transition shadow-md shadow-orange-600/20 cursor-pointer"
                >
                  Continuar al Test de Caracterización SERCOTEC
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>

            </div>
          </div>
        )}

        {/* PASO 3: SIMULADOR DEL TEST DE CARACTERIZACIÓN */}
        {activeStep === 3 && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
                      Filtro Inicial Obligatorio
                    </span>
                    <h2 className="text-xl font-bold text-slate-900">Simulador del Test de Caracterización SERCOTEC</h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    En las plataformas de postulación de SERCOTEC, el primer paso es este cuestionario de selección múltiple. Si no obtienes un puntaje mínimo, el sistema no te permite continuar.
                  </p>
                </div>

                <div className="bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200 text-center shrink-0 shadow-sm">
                  <div className="text-2xl font-black text-orange-600 font-mono">{testScore} <span className="text-xs text-slate-500">/ 100 pts</span></div>
                  <div className="text-[10px] uppercase font-bold text-slate-500">Puntaje Simulado</div>
                </div>
              </div>

              {/* Listado de Preguntas con Feedback de Evaluador */}
              <div className="mt-6 space-y-6">
                {TEST_CARACTERIZACION_PREGUNTAS.map((p, idx) => (
                  <div key={p.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center font-mono text-xs shrink-0 font-bold border border-orange-200">
                          {idx + 1}
                        </span>
                        {p.pregunta}
                      </h3>
                    </div>

                    {/* Opciones */}
                    <div className="space-y-2 pt-1">
                      {p.opciones.map((opcion, opcIdx) => {
                        const isSelected = respuestasTest[p.id] === opcIdx;
                        return (
                          <div 
                            key={opcIdx}
                            onClick={() => setRespuestasTest(prev => ({ ...prev, [p.id]: opcIdx }))}
                            className={`p-3 rounded-xl border text-xs cursor-pointer transition flex items-start justify-between gap-3 ${
                              isSelected 
                                ? 'bg-orange-50 border-orange-500 text-slate-900 font-medium shadow-sm' 
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/60'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <div className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                                isSelected ? 'border-orange-600 bg-orange-600 text-white' : 'border-slate-400'
                              }`}>
                                {isSelected && <Check className="w-2.5 h-2.5" />}
                              </div>
                              <span className="text-xs">{opcion.texto}</span>
                            </div>
                            <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0 border border-slate-200">
                              +{opcion.puntos} pts
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Retroalimentación técnica del Evaluador SERCOTEC */}
                    {respuestasTest[p.id] !== undefined && (
                      <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-600 flex items-start gap-2 shadow-sm">
                        <Info className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-orange-800">Criterio de Evaluación SERCOTEC: </strong>
                          {p.opciones[respuestasTest[p.id]].retro}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Botón Siguiente */}
              <div className="mt-6 flex justify-between items-center pt-4 border-t border-slate-200">
                <div className="text-xs">
                  {testScore >= 80 ? (
                    <span className="text-emerald-700 font-semibold flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-emerald-600" /> Excelente nivel para aprobar el filtro en plataforma.
                    </span>
                  ) : (
                    <span className="text-amber-800 font-semibold flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4 text-amber-600" /> Te recomendamos seleccionar las alternativas de mayor solidez técnica.
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setActiveStep(4)}
                  className="flex items-center px-6 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-xs transition shadow-md shadow-orange-600/20 cursor-pointer"
                >
                  Continuar al Copilot Canvas de Redacción
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>

            </div>
          </div>
        )}

        {/* PASO 4: COPILOT CANVAS SERCOTEC (SPLIT-SCREEN EDITOR) */}
        {activeStep === 4 && (
          <div className="space-y-6">
            
            {/* Banner Superior del Copilot */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 border border-orange-200 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">Copilot Canvas SERCOTEC - Asistente de Redacción Cuantitativa</h2>
                  <p className="text-xs text-slate-500">
                    Transforma respuestas vagas y "humo comercial" en propuestas contundentes respaldadas por cifras regionales, márgenes y métricas oficiales.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setBorrador(BORRADOR_SERCOTEC_DEMO)}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition border border-slate-200 shadow-sm cursor-pointer"
                >
                  Cargar Ejemplo Demo
                </button>
                <button
                  onClick={() => setActiveStep(5)}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold rounded-xl transition shadow-md shadow-orange-600/20 cursor-pointer"
                >
                  Ir al Simulador de Presupuesto
                </button>
              </div>
            </div>

            {/* INTERFAZ SPLIT SCREEN */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* LADO IZQUIERDO: FORMULARIO DEL USUARIO */}
              <div className="space-y-4">
                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center">
                      <Edit3 className="w-4 h-4 mr-2 text-orange-600" />
                      Tu Borrador para el Formulario SERCOTEC (Editable)
                    </h3>
                    <span className="text-xs text-slate-500 font-mono">7 Secciones Clave</span>
                  </div>

                  <div className="space-y-4">
                    {[
                      { key: 'problema', label: '1. Problema u Oportunidad de Mercado', rows: 3 },
                      { key: 'propuestaValor', label: '2. Propuesta de Valor y Diferenciación', rows: 3 },
                      { key: 'clientes', label: '3. Clientes y Segmentación (B2C / B2B)', rows: 3 },
                      { key: 'canales', label: '4. Canales de Venta y Distribución', rows: 3 },
                      { key: 'modeloIngresos', label: '5. Modelo de Ingresos y Flujo Financiero', rows: 3 },
                      { key: 'planInversion', label: '6. Justificación del Plan de Inversión', rows: 3 },
                      { key: 'equipo', label: '7. Capacidad y Experiencia del Equipo', rows: 3 }
                    ].map(({ key, label, rows }) => (
                      <div key={key} className="space-y-1">
                        <div className="flex justify-between items-center text-xs font-semibold text-slate-800">
                          <span>{label}</span>
                          <span className="text-xs text-slate-500 font-mono">
                            Nota previa: <strong className="text-amber-700">{optimizacionIA[key]?.scoreOriginal || '4.8'}</strong>
                          </span>
                        </div>
                        <textarea
                          rows={rows}
                          value={borrador[key] || ''}
                          onChange={(e) => handleBorradorChange(key, e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 rounded-xl p-3 text-xs text-slate-800 outline-none leading-relaxed shadow-sm font-sans"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* LADO DERECHO: AUDITORÍA DE EVALUADOR SERCOTEC & REESCRITURA CON IA */}
              <div className="space-y-4">
                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-orange-700 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-orange-600" />
                      Auditoría de Evaluador SERCOTEC & Reescritura
                    </h3>
                    <span className="bg-orange-100 text-orange-800 text-xs px-2.5 py-0.5 rounded font-mono border border-orange-200 font-semibold">
                      Rúbrica 2026
                    </span>
                  </div>

                  <div className="space-y-6">
                    {Object.keys(optimizacionIA).map((key) => {
                      const item = optimizacionIA[key];
                      const titulos = {
                        problema: 'Problema / Oportunidad de Mercado',
                        propuestaValor: 'Propuesta de Valor & Atributos Únicos',
                        clientes: 'Segmentación de Clientes y Demanda',
                        canales: 'Canales Omnicanal y Logística',
                        modeloIngresos: 'Monetización y Punto de Equilibrio',
                        planInversion: 'Plan de Inversión y Destino Fondos',
                        equipo: 'Equipo de Trabajo y Gobernanza'
                      };

                      return (
                        <div key={key} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-slate-900">{titulos[key]}</span>
                            <div className="flex items-center space-x-1.5">
                              <span className="text-xs text-slate-500">Nota Optimizada:</span>
                              <span className="text-xs font-black text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded border border-emerald-200 font-mono">
                                {item.score} / 7.0
                              </span>
                            </div>
                          </div>

                          {/* Diagnóstico de debilidad (Filtro anti-humo) */}
                          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-900 space-y-1">
                            <strong className="text-red-700 flex items-center gap-1 text-xs">
                              <AlertCircle className="w-3.5 h-3.5 inline shrink-0" /> Observación de Rúbrica SERCOTEC:
                            </strong>
                            <p className="leading-relaxed text-red-800">{item.critica}</p>
                          </div>

                          {/* Sugerencia de Reescritura */}
                          <div className="p-3.5 bg-orange-50 border border-orange-200 rounded-xl text-xs space-y-2">
                            <div className="flex items-center justify-between text-orange-900 font-semibold text-xs">
                              <span>Redacción Sugerida con Métricas Cuantitativas:</span>
                              <button
                                onClick={() => handleCopyBlock(key, item.suges)}
                                className="flex items-center text-xs bg-white hover:bg-orange-100 text-orange-800 px-2 py-1 rounded-lg transition border border-orange-300 font-medium shadow-sm cursor-pointer"
                              >
                                {copiedField === key ? (
                                  <>
                                    <Check className="w-3 h-3 mr-1 text-emerald-600" /> Copiado
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3 mr-1" /> Copiar Bloque
                                  </>
                                )}
                              </button>
                            </div>

                            <p className="text-slate-800 text-xs leading-relaxed font-sans">{item.suges}</p>

                            {/* Etiquetas de cambios cuantitativos */}
                            <div className="pt-2 border-t border-orange-200 flex flex-wrap gap-1">
                              {item.cambiosClave.map((cambio, cIdx) => (
                                <span key={cIdx} className="text-[9px] bg-white text-orange-800 px-2 py-0.5 rounded-md border border-orange-200 font-semibold">
                                  + {cambio}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Botón Aplicar */}
                          <button
                            onClick={() => handleBorradorChange(key, item.suges)}
                            className="w-full text-center py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl transition border border-slate-300 shadow-sm cursor-pointer"
                          >
                            Reemplazar en mi borrador de la izquierda
                          </button>
                        </div>
                      );
                    })}
                  </div>

                </div>
              </div>

            </div>

          </div>
        )}

        {/* PASO 5: SIMULADOR DE PRESUPUESTO & COFINANCIAMIENTO SERCOTEC */}
        {activeStep === 5 && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      Calculadora Financiera
                    </span>
                    <h2 className="text-xl font-bold text-slate-900">Simulador de Plan de Inversiones y Desembolso Real de IVA</h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Calcula con precisión el aporte empresarial exigido y el dinero real que debes tener en tu cuenta bancaria para cubrir el IVA no financiado por SERCOTEC.
                  </p>
                </div>

                <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-600 shadow-sm">
                  Tope Fondo: <strong className="text-emerald-700 font-bold">${fondoActual.subsidioMaximo.toLocaleString('es-CL')} CLP</strong>
                </div>
              </div>

              {/* Grid Calculadora */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Entradas del Presupuesto */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    1. Desglose de Compras del Proyecto
                  </h3>

                  {/* Acciones de Gestión */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <label className="text-slate-700 font-semibold">Acciones de Gestión Empresarial:</label>
                      <span className="font-mono font-bold text-orange-700">${Number(gastoGestion).toLocaleString('es-CL')} CLP</span>
                    </div>
                    <input 
                      type="range"
                      min={0}
                      max={fondoActual.estructuraPresupuesto.gestionMax}
                      step={50000}
                      value={gastoGestion}
                      onChange={(e) => setGastoGestion(Number(e.target.value))}
                      className="w-full accent-orange-600 cursor-pointer"
                    />
                    <div className="text-xs text-slate-500 flex justify-between">
                      <span>Mín: $0</span>
                      <span>Tope Bases: ${fondoActual.estructuraPresupuesto.gestionMax.toLocaleString('es-CL')}</span>
                    </div>
                    <p className="text-xs text-slate-500">Incluye: Asistencia técnica, capacitaciones, marketing y ferias.</p>
                  </div>

                  {/* Inversiones */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <label className="text-slate-700 font-semibold">Inversiones en Activos / Infraestructura:</label>
                      <span className="font-mono font-bold text-emerald-700">${Number(gastoInversion).toLocaleString('es-CL')} CLP</span>
                    </div>
                    <input 
                      type="range"
                      min={0}
                      max={fondoActual.estructuraPresupuesto.inversionMax}
                      step={100000}
                      value={gastoInversion}
                      onChange={(e) => setGastoInversion(Number(e.target.value))}
                      className="w-full accent-emerald-600 cursor-pointer"
                    />
                    <div className="text-xs text-slate-500 flex justify-between">
                      <span>Mín: $0</span>
                      <span>Tope Bases: ${fondoActual.estructuraPresupuesto.inversionMax.toLocaleString('es-CL')}</span>
                    </div>
                    <p className="text-xs text-slate-500">Incluye: Maquinarias, herramientas, adecuación de local comercial y materias primas.</p>
                  </div>

                  {/* Porcentaje Aporte Pyme */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-200">
                    <div className="flex justify-between items-center text-xs">
                      <label className="text-slate-700 font-semibold">Aporte Empresarial (% según bases):</label>
                      <span className="font-mono font-bold text-amber-700">{aportePymePct}%</span>
                    </div>
                    <input 
                      type="range"
                      min={fondoActual.aporteMinimoPct}
                      max={30}
                      step={1}
                      value={aportePymePct}
                      onChange={(e) => setAportePymePct(Number(e.target.value))}
                      className="w-full accent-amber-600 cursor-pointer"
                    />
                    <p className="text-xs text-slate-500">Exigencia mínima en {fondoActual.nombre}: {fondoActual.aporteMinimoPct}%</p>
                  </div>
                </div>

                {/* Resumen Financiero y Alerta de IVA */}
                <div className="lg:col-span-2 bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-6">
                  
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-4 flex items-center">
                      <Calculator className="w-4 h-4 mr-2 text-orange-600" />
                      Balance Financiero de Ejecución Oficial SERCOTEC
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Subsidio SERCOTEC */}
                      <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-1 shadow-sm">
                        <div className="text-xs text-slate-500">Subsidio Neto Solicitado a SERCOTEC:</div>
                        <div className="text-2xl font-black text-emerald-700 font-mono">
                          ${subsidioSercotecCalculado.toLocaleString('es-CL')} CLP
                        </div>
                        <div className="text-xs text-slate-500">
                          {subsidioSercotecCalculado > fondoActual.subsidioMaximo ? (
                            <span className="text-red-600 font-bold">¡Excede el tope máximo del fondo!</span>
                          ) : (
                            <span>Dentro del tope legal de ${fondoActual.subsidioMaximo.toLocaleString('es-CL')}</span>
                          )}
                        </div>
                      </div>

                      {/* Aporte Empresarial */}
                      <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-1 shadow-sm">
                        <div className="text-xs text-slate-500">Aporte Empresarial Neto ({aportePymePct}%):</div>
                        <div className="text-2xl font-black text-amber-700 font-mono">
                          ${aportePymeNeto.toLocaleString('es-CL')} CLP
                        </div>
                        <div className="text-xs text-slate-500">Transferencia obligatoria a la cuenta del proyecto</div>
                      </div>

                      {/* IVA Estimado 19% */}
                      <div className="p-4 bg-red-50 rounded-2xl border border-red-200 space-y-1 shadow-sm">
                        <div className="text-xs text-red-800 font-semibold flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                          IVA Estimado de las Facturas (19%):
                        </div>
                        <div className="text-2xl font-black text-red-700 font-mono">
                          ${ivaEstimado19.toLocaleString('es-CL')} CLP
                        </div>
                        <div className="text-xs text-red-700 font-medium">NO es cubierto por el subsidio estatal</div>
                      </div>

                      {/* Total Bolsillo Pyme */}
                      <div className="p-4 bg-orange-50 rounded-2xl border border-orange-200 space-y-1 shadow-sm">
                        <div className="text-xs text-orange-900 font-bold">
                          Total Real que la Pyme debe Pagar:
                        </div>
                        <div className="text-2xl font-black text-orange-700 font-mono">
                          ${totalBolsilloPyme.toLocaleString('es-CL')} CLP
                        </div>
                        <div className="text-xs text-orange-800">Suma del Aporte Propio (${aportePymeNeto.toLocaleString('es-CL')}) + IVA (${ivaEstimado19.toLocaleString('es-CL')})</div>
                      </div>

                    </div>
                  </div>

                  {/* Mensaje de Asesoría */}
                  <div className="p-4 bg-white rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-1.5 shadow-sm">
                    <strong className="text-slate-900 flex items-center gap-1.5 font-bold">
                      <Info className="w-4 h-4 text-orange-600" /> Consejo Práctico del Asesor SERCOTEC:
                    </strong>
                    <p className="text-xs leading-relaxed text-slate-600">
                      Cuando te adjudiques el fondo, la entidad ejecutora (Agente Operador Sercotec - AOS) te solicitará depositar el aporte empresarial ($ {aportePymeNeto.toLocaleString('es-CL')}) y posteriormente transferir el valor del IVA al momento de que el proveedor emita la factura. Mantén ese monto de reserva para no caer en insolvencia de ejecución.
                    </p>
                  </div>

                  {/* Botón Siguiente */}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => setActiveStep(6)}
                      className="flex items-center px-6 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-xs transition shadow-md shadow-orange-600/20 cursor-pointer"
                    >
                      Continuar al Teleprómpter del Video Pitch
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>

                </div>

              </div>

            </div>
          </div>
        )}

        {/* PASO 6: GENERADOR DE GUION & TELEPRÓMPTER DE VIDEO PITCH (90 SEGUNDOS) */}
        {activeStep === 6 && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-red-100 text-red-800 border border-red-200">
                      Evaluado por Rúbrica
                    </span>
                    <h2 className="text-xl font-bold text-slate-900">Guion Estructurado y Teleprómpter de Video Pitch (90 Segundos)</h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    El video pitch de exactamente 90 segundos es eliminatorio en Semilla, Abeja y Crece. Practica tu lectura con el teleprómpter interactivo.
                  </p>
                </div>

                {/* Reloj del Pitch */}
                <div className="flex items-center space-x-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="text-center">
                    <div className={`text-3xl font-black font-mono ${pitchTimer <= 15 ? 'text-red-600 animate-pulse' : 'text-orange-600'}`}>
                      {pitchTimer}s
                    </div>
                    <div className="text-[10px] uppercase font-bold text-slate-500">Tiempo Restante</div>
                  </div>
                  <div className="w-px h-8 bg-slate-200"></div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={togglePitchPlay}
                      className="p-3 bg-orange-600 hover:bg-orange-500 text-white rounded-xl transition shadow-md shadow-orange-600/20 cursor-pointer"
                      title={isPitchRunning ? 'Pausar' : 'Iniciar'}
                    >
                      {isPitchRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={resetPitch}
                      className="p-3 bg-white hover:bg-slate-100 text-slate-700 rounded-xl transition border border-slate-200 shadow-sm cursor-pointer"
                      title="Reiniciar a 90 segundos"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Interfaz de Práctica del Pitch */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* LADO IZQUIERDO: LOS 5 ACTOS DEL PITCH */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Estructura Oficial en 5 Actos (SERCOTEC)
                  </h3>

                  <div className="space-y-3">
                    {GUION_PITCH_SERCOTEC.partes.map((parte, idx) => (
                      <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200 space-y-1.5 text-xs shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">{parte.etapa}</span>
                          <span className="px-2 py-0.5 rounded bg-orange-100 text-orange-800 font-mono text-xs border border-orange-200 font-bold">
                            {parte.segundos}
                          </span>
                        </div>
                        <p className="text-slate-500 text-xs">{parte.objetivo}</p>
                        <div className="p-2.5 bg-slate-50 rounded-lg text-slate-700 text-xs font-sans italic border border-slate-200">
                          "{parte.textoEjemplo}"
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* LADO DERECHO: TELEPRÓMPTER EN VIVO */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
                      <div className="flex items-center space-x-2">
                        <Video className="w-4 h-4 text-orange-600" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">Teleprómpter para Grabar con tu Celular</h3>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-slate-500">Velocidad:</span>
                        <input 
                          type="range"
                          min={10}
                          max={60}
                          value={pitchSpeed}
                          onChange={(e) => setPitchSpeed(Number(e.target.value))}
                          className="w-20 accent-orange-600 cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Caja del Teleprómpter con Scroll Automático */}
                    <div 
                      ref={teleprompterRef}
                      className="bg-white p-6 rounded-2xl border border-slate-200 h-80 overflow-y-auto space-y-6 text-sm text-slate-800 leading-relaxed font-sans shadow-inner"
                    >
                      <div className="text-center text-xs text-orange-600 uppercase tracking-widest font-bold py-2 border-b border-slate-200">
                        --- COMIENZO DEL VIDEO PITCH (MIRA DIRECTO AL LENTE) ---
                      </div>

                      {GUION_PITCH_SERCOTEC.partes.map((p, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="text-xs font-bold text-orange-700 font-mono uppercase">
                            [{p.segundos}] {p.etapa}
                          </div>
                          <p className="text-base font-medium text-slate-900 leading-relaxed">
                            {p.textoEjemplo}
                          </p>
                        </div>
                      ))}

                      <div className="text-center text-xs text-emerald-600 uppercase tracking-widest font-bold py-2 border-t border-slate-200">
                        --- FIN DE LOS 90 SEGUNDOS: ¡CORTE Y SUBE A YOUTUBE! ---
                      </div>
                    </div>
                  </div>

                  {/* Tips de Grabación de SERCOTEC */}
                  <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-600 space-y-1">
                    <strong className="text-slate-900 font-semibold">Requisitos de SERCOTEC para el Video:</strong>
                    <ul className="list-disc pl-4 space-y-0.5">
                      <li>El video debe ser grabado en formato horizontal o vertical legible, con buen audio sin música de fondo fuerte.</li>
                      <li>Sube el video a <strong>YouTube o Vimeo</strong> en modo <strong>"Oculto" (Unlisted) o "Público"</strong>. Nunca en "Privado".</li>
                      <li>Asegúrate de que el enlace funcione abriéndolo en una ventana de incógnito.</li>
                    </ul>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={() => setActiveStep(7)}
                      className="flex items-center px-6 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-xs transition shadow-md shadow-orange-600/20 cursor-pointer"
                    >
                      Paso Final: Exportar Postulación Completa
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>

                </div>

              </div>

            </div>
          </div>
        )}

        {/* PASO 7: EXPORTACIÓN & CHECKLIST FINAL DE POSTULACIÓN */}
        {activeStep === 7 && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm max-w-4xl mx-auto">
              
              <div className="text-center space-y-3 pb-8 border-b border-slate-200">
                <div className="w-16 h-16 bg-gradient-to-tr from-emerald-500 to-teal-600 text-white rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                  <CheckCircle className="w-9 h-9" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">¡Postulación SERCOTEC Lista para Presentar!</h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
                  Tu proyecto ha sido adaptado al estándar normativo de <strong>{fondoActual.nombre}</strong> bajo la <strong>{fondoActual.resolucionExenta}</strong>.
                </p>
              </div>

              {/* Opciones de Exportación */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Opción 1: Descargar DOCX */}
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-4 border border-orange-200">
                      <Download className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Descargar Postulación Completa (.DOCX)</h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Genera un informe con los 7 bloques Canvas, la matriz presupuestaria con desglose de IVA, y el guion técnico del Video Pitch listo para respaldar.
                    </p>
                  </div>

                  <button
                    onClick={handleExportDocx}
                    disabled={isExportingDoc}
                    className="mt-6 w-full flex items-center justify-center px-4 py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold rounded-2xl text-xs transition shadow-md shadow-orange-600/20 cursor-pointer"
                  >
                    {isExportingDoc ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Compilando Postulación...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" /> Descargar Postulación .DOCX
                      </>
                    )}
                  </button>
                </div>

                {/* Opción 2: Copiar Todo al Portapapeles */}
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-4 border border-blue-200">
                      <Copy className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Copiar para el Portal Web SERCOTEC</h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Copia todos los campos en texto plano limpio para ir pegando en los formularios del portal oficial de postulación de SERCOTEC sin errores de caracteres.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      const allText = Object.keys(borrador)
                        .map(k => `=== ${k.toUpperCase()} ===\n${borrador[k]}`)
                        .join('\n\n');
                      handleCopyBlock('all_sercotec', allText);
                    }}
                    className="mt-6 w-full flex items-center justify-center px-4 py-3 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-2xl text-xs transition border border-slate-300 shadow-sm cursor-pointer"
                  >
                    {copiedField === 'all_sercotec' ? (
                      <>
                        <Check className="w-4 h-4 mr-2 text-emerald-600" /> ¡Copiado con Éxito!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" /> Copiar Todos los Bloques
                      </>
                    )}
                  </button>
                </div>

              </div>

              {/* Checklist de Envío Definitivo */}
              <div className="mt-8 p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center">
                  <Bookmark className="w-4 h-4 mr-2 text-orange-600" />
                  Checklist Final antes de presionar "Enviar Postulación" en SERCOTEC:
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Carpeta Tributaria descargada para "Solicitar Crédito".</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Video Pitch subido como "Oculto" (no Privado).</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Cotizaciones formales coinciden al peso con el presupuesto.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Fondo de reserva disponible para pagar el 19% de IVA.</span>
                  </div>
                </div>
              </div>

              {/* Aviso de Cierre */}
              <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 flex items-start space-x-3">
                <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong>Recomendación Crítica de los Centros de Negocios SERCOTEC:</strong> No esperes a las últimas horas del cierre ({new Date(fondoActual.fechaCierre).toLocaleDateString('es-CL')}). Las plataformas gubernamentales colapsan habitualmente por sobrecarga de tráfico en la última hora.
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

    </div>
  );
}
