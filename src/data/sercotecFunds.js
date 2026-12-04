// Base de Datos de Fondos Concursables SERCOTEC Chile - Convocatorias 2026
export const FONDOS_SERCOTEC = [
  {
    id: 'sercotec-crece-2026',
    institucion: 'SERCOTEC',
    tipo: 'Empresa en Marcha',
    nombre: 'Capital Crece Pyme 2026 - Fondo de Desarrollo Empresarial',
    resolucionExenta: 'Res. Ex. N° 2104/2026 - Dirección Nacional SERCOTEC',
    fechaEmision: '20 de Enero, 2026',
    fechaCierre: '2026-05-15T15:00:00',
    subsidioMaximo: 5000000,
    subsidioTexto: 'Hasta $5.000.000 CLP (Subsidio no reembolsable)',
    aporteMinimoPct: 10,
    aporteTexto: 'Aporte empresarial en efectivo mínimo del 10% del subsidio ($500.000 CLP aprox.)',
    ivaFinanciable: false,
    descripcion: 'Subsidio no reembolsable destinado a potenciar el crecimiento, competitividad y consolidación de micro y pequeñas empresas en el mercado formal chileno.',
    requisitosLegales: [
      'Persona Natural o Jurídica con Inicio de Actividades en 1ª Categoría ante el SII.',
      'Ventas netas anuales demostrables entre 200 UF y 25.000 UF en los últimos 12 meses (o mínimo 20 UF para empresas con menos de 1 año).',
      'No tener deudas laborales, previsionales ni tributarias morosas (al día con SII, TGR y Previred).',
      'No tener rendiciones pendientes ni sanciones previas con SERCOTEC o CORFO.',
      'Contar con domicilio comercial y tributario en la región de postulación.'
    ],
    documentosObligatorios: [
      'Carpeta Tributaria Electrónica para Solicitar Crédito (SII últimos 24 F29 y último F22).',
      'Certificado de Cumplimiento de Obligaciones Laborales y Previsionales (F30-1 de la Dirección del Trabajo).',
      'Certificado de Deudas Tributarias emitido por Tesorería General de la República (TGR).',
      'E-RUT de la empresa y Cédula de Identidad del representante legal vigente.',
      'Cotizaciones formales en PDF de cada bien o servicio presupuestado en el Plan de Trabajo.'
    ],
    rubrica: [
      { id: 'problema_mercado', nombre: 'Oportunidad de Mercado y Brecha Comercial', peso: 20, exigencia: 'Datos cuantitativos del mercado y cliente objetivo' },
      { id: 'propuesta_valor', nombre: 'Propuesta de Valor y Ventaja Competitiva', peso: 25, exigencia: 'Diferenciación comprobable frente a competidores directos' },
      { id: 'plan_inversion', nombre: 'Coherencia del Plan de Inversión y Gastos', peso: 25, exigencia: 'Justificación estricta de compras según reglas SERCOTEC' },
      { id: 'viabilidad_ventas', nombre: 'Viabilidad Comercial y Proyección de Aumento de Ventas', peso: 20, exigencia: 'Proyección numérica realista a 12 meses con margen' },
      { id: 'video_pitch', nombre: 'Video Pitch de Presentación (90 segundos)', peso: 10, exigencia: 'Claridad, convicción, respeto del tiempo y contenido clave' }
    ],
    estructuraPresupuesto: {
      gestionMax: 1000000,
      inversionMax: 4000000,
      itemsGestion: ['Asistencia Técnica y Consultoría', 'Capacitación del Personal', 'Acciones de Marketing y Publicidad', 'Participación en Ferias Comerciales'],
      itemsInversion: ['Activos Fijos Maquinaria/Equipamiento', 'Habilitación de Infraestructura Comercial', 'Activos Intangibles (Software/Licencias/Registro Marca)', 'Capital de Trabajo (Materias primas/Nuevas contrataciones)']
    },
    promptGeminiSystem: 'Actúa como evaluador experto de SERCOTEC para Capital Crece. Prioriza la coherencia del plan de compras, impacto directo en ventas demostrables, solvencia comercial y erradica frases genéricas sin respaldo numérico.'
  },
  {
    id: 'sercotec-semilla-2026',
    institucion: 'SERCOTEC',
    tipo: 'Emprendimiento / Idea',
    nombre: 'Capital Semilla Emprende 2026 - Convocatoria Nacional',
    resolucionExenta: 'Res. Ex. N° 1892/2026 - Dirección Nacional SERCOTEC',
    fechaEmision: '01 de Febrero, 2026',
    fechaCierre: '2026-05-20T13:00:00',
    subsidioMaximo: 3500000,
    subsidioTexto: 'Hasta $3.500.000 CLP (Subsidio no reembolsable)',
    aporteMinimoPct: 3,
    aporteTexto: 'Aporte empresarial en efectivo obligatorio de entre 3% y 5% ($105.000 a $175.000 CLP aprox.)',
    ivaFinanciable: false,
    descripcion: 'Apoya la puesta en marcha de nuevos negocios que buscan formalizarse en 1ª categoría e ingresar al mercado formal con una propuesta de valor validada.',
    requisitosLegales: [
      'Persona natural de nacionalidad chilena o extranjera con residencia definitiva, mayor de 18 años.',
      'Sin inicio de actividades en 1ª Categoría ante el SII (o sólo 2ª Categoría honorarios).',
      'No tener deudas laborales ni previsionales inscritas en el Boletín Comercial.',
      'Aprobar el Test de Caracterización de Emprendimiento y no haber sido beneficiario de Capital Semilla/Abeja en los últimos 3 años.',
      'Compromiso de constitución formal de persona jurídica o persona natural con inicio de 1ª categoría al adjudicarse.'
    ],
    documentosObligatorios: [
      'Copia por ambos lados de la Cédula Nacional de Identidad vigente.',
      'Certificado de Situación Tributaria del SII (Acredita no inicio en 1ª Categoría).',
      'Formulario Test de Caracterización SERCOTEC respondido en plataforma.',
      'Enlace a Video Pitch en YouTube o Vimeo en modo Oculto/Público (exactamente 90 segundos).'
    ],
    rubrica: [
      { id: 'problema_mercado', nombre: 'Claridad del Problema o Necesidad del Cliente', peso: 25, exigencia: 'Identificación precisa de dolores de clientes insatisfechos' },
      { id: 'propuesta_valor', nombre: 'Novedad y Atributos de la Propuesta de Valor', peso: 30, exigencia: 'Solución única, Canvas coherente y modelo de ingresos' },
      { id: 'capacidad_emprendedora', nombre: 'Perfil, Motivación y Experiencia del Emprendedor', peso: 20, exigencia: 'Dedicación comprometida y habilidades para liderar el negocio' },
      { id: 'video_pitch', nombre: 'Evaluación Técnica del Video Pitch (90 segundos)', peso: 25, exigencia: 'Estructura: Problema (15s), Solución (25s), Mercado (20s), Fondos (15s), Cierre (15s)' }
    ],
    estructuraPresupuesto: {
      gestionMax: 500000,
      inversionMax: 3000000,
      itemsGestion: ['Capacitación de Gestión', 'Diseño de Marca e Identidad Gráfica', 'Página Web Transaccional / Redes Sociales'],
      itemsInversion: ['Herramientas y Maquinarias de Producción', 'Mobiliario para Punto de Venta', 'Mercaderías e Insumos Iniciales', 'Gastos de Constitución Legal y Notaría']
    },
    promptGeminiSystem: 'Actúa como comité evaluador de Capital Semilla Emprende SERCOTEC. Focalízate en la validación temprana con clientes reales, viabilidad operativa y la persuasión técnica del Video Pitch.'
  },
  {
    id: 'sercotec-abeja-2026',
    institucion: 'SERCOTEC',
    tipo: 'Emprendimiento Femenino',
    nombre: 'Capital Abeja Emprende 2026 - Liderazgo de Mujeres',
    resolucionExenta: 'Res. Ex. N° 1895/2026 - Dirección Nacional SERCOTEC',
    fechaEmision: '01 de Febrero, 2026',
    fechaCierre: '2026-05-25T13:00:00',
    subsidioMaximo: 3500000,
    subsidioTexto: 'Hasta $3.500.000 CLP (Subsidio no reembolsable)',
    aporteMinimoPct: 3,
    aporteTexto: 'Aporte empresarial en efectivo de entre 3% y 5% ($105.000 a $175.000 CLP)',
    ivaFinanciable: false,
    descripcion: 'Fondo concursable exclusivo para mujeres emprendedoras que buscan concretar su proyecto de negocio formalizándose ante el SII y generando autonomía económica.',
    requisitosLegales: [
      'Ser mujer, mayor de 18 años, chilena o extranjera con residencia definitiva.',
      'Sin inicio de actividades en 1ª categoría ante el SII (o exclusivamente 2ª categoría boletas de honorarios).',
      'No haber sido beneficiaria de Capital Abeja o Semilla en las últimas 3 convocatorias.',
      'Aprobar el Test de Selección y completar el plan de trabajo Canvas SERCOTEC.'
    ],
    documentosObligatorios: [
      'Cédula de Identidad chilena vigente por ambos lados.',
      'Certificado de Situación Tributaria SII (acredita no inicio de actividades de 1ª categoría).',
      'Declaración Jurada Simple de Parentesco e Inhabilidades SERCOTEC.',
      'Video Pitch de 90 segundos cargado en YouTube o Vimeo.'
    ],
    rubrica: [
      { id: 'problema_mercado', nombre: 'Diagnóstico del Problema y Segmentación Femenina / Mercado', peso: 25, exigencia: 'Comprensión profunda del segmento y validación' },
      { id: 'propuesta_valor', nombre: 'Propuesta de Valor Diferenciada y Sostenible', peso: 30, exigencia: 'Ventaja competitiva frente a la oferta actual' },
      { id: 'plan_inversion', nombre: 'Coherencia de la Inversión Solicitada', peso: 20, exigencia: 'Impacto directo de las compras en el arranque' },
      { id: 'video_pitch', nombre: 'Video Pitch de 90 Segundos', peso: 25, exigencia: 'Storytelling, seguridad, claridad técnica y uso de subsidio' }
    ],
    estructuraPresupuesto: {
      gestionMax: 500000,
      inversionMax: 3000000,
      itemsGestion: ['Capacitación Contable y Comercial', 'Marketing Digital y Branding', 'Asesoría en Costos'],
      itemsInversion: ['Equipamiento Productivo', 'Habilitación de Taller o Local Comercial', 'Materia Prima e Insumos', 'Formalización y Trámites Sanitarios/Municipales']
    },
    promptGeminiSystem: 'Actúa como evaluadora de Capital Abeja SERCOTEC. Valora el impacto en la autonomía financiera de la emprendedora, claridad en estructura de costos y precisión del pitch.'
  },
  {
    id: 'sercotec-almacenes-2026',
    institucion: 'SERCOTEC',
    tipo: 'Comercio Detallista',
    nombre: 'Digitaliza tu Almacén 2026 - Modernización de Comercios',
    resolucionExenta: 'Res. Ex. N° 2341/2026 - SERCOTEC Comercio Local',
    fechaEmision: '10 de Febrero, 2026',
    fechaCierre: '2026-06-05T15:00:00',
    subsidioMaximo: 2750000,
    subsidioTexto: 'Hasta $2.750.000 CLP (Hasta $750.000 gestión y $2.000.000 inversión)',
    aporteMinimoPct: 10,
    aporteTexto: 'Aporte empresarial en efectivo obligatorio del 10% del subsidio ($275.000 CLP aprox.)',
    ivaFinanciable: false,
    descripcion: 'Moderniza almacenes de barrio, panaderías, minimarkets y rotiserías mediante digitalización (POS, control de stock, boleta electrónica) e infraestructura ecoeficiente.',
    requisitosLegales: [
      'Almacén con inicio de actividades en 1ª categoría ante el SII con al menos 12 meses continuos de antigüedad.',
      'Ventas netas anuales menores o iguales a 5.000 UF demostrables en carpeta tributaria.',
      'Pertenecer a rubros afines: almacenes, verdulerías, carnicerías, panaderías, botillerías de barrio o rotiserías.',
      'Haber completado el curso virtual de capacitación gratuito para almacenes en el portal SERCOTEC.'
    ],
    documentosObligatorios: [
      'Carpeta Tributaria Electrónica SII para Crédito (últimos 12 F29).',
      'Certificado de Aprobación del Curso Virtual Almacenes de Chile emitido por SERCOTEC.',
      'Patente comercial al día emitida por la municipalidad correspondiente.',
      'Fotografías del local actual (fachada, sala de venta y sector de caja).'
    ],
    rubrica: [
      { id: 'impacto_digital', nombre: 'Nivel de Incorporación de Tecnologías Digitales', peso: 35, exigencia: 'Implementación de POS, software ERP, catálogo digital o control QR' },
      { id: 'eficiencia_energetica', nombre: 'Mejoras en Eficiencia Energética / Infraestructura', peso: 25, exigencia: 'Vitrinas inverter, iluminación LED, optimización de frío' },
      { id: 'coherencia_inversion', nombre: 'Coherencia de las Cotizaciones y Proveedores', peso: 25, exigencia: 'Proveedores formales con cotizaciones válidas' },
      { id: 'gestion_negocio', nombre: 'Capacidad de Gestión y Aumento Estimado de Clientes', peso: 15, exigencia: 'Estrategia para atraer nuevos vecinos y aumentar ticket' }
    ],
    estructuraPresupuesto: {
      gestionMax: 750000,
      inversionMax: 2000000,
      itemsGestion: ['Software de Control de Inventario y Boleta Electrónica', 'Capacitación en Manejo de Stock', 'Señalética y Campaña Vecinal de Marketing'],
      itemsInversion: ['Terminal POS y Lector de Código de Barras', 'Cámaras de Seguridad y Pantalla Digital', 'Vitrinas Refrigeradas Inverter de Bajo Consumo', 'Balanza Digital Conectada a Computador']
    },
    promptGeminiSystem: 'Actúa como evaluador técnico del programa Digitaliza tu Almacén SERCOTEC. Exige justificación rigurosa de cómo la tecnología reducirá mermas y aumentará el flujo de clientes.'
  }
];

// Preguntas reales y simuladas del Test de Caracterización SERCOTEC (Preselección)
export const TEST_CARACTERIZACION_PREGUNTAS = [
  {
    id: 'p1',
    pregunta: '¿Cómo defines y conoces a los clientes que comprarán tu producto o servicio?',
    opciones: [
      { texto: 'Sé que le sirve a todo tipo de público que viva en mi ciudad o región.', puntos: 10, retro: 'Respuesta genérica. SERCOTEC penaliza fuertemente el "para todo el mundo". Debes segmentar demográfica y psicográficamente.' },
      { texto: 'Tengo amigos y conocidos que me han dicho que es una buena idea de negocio.', puntos: 25, retro: 'Validación informal insuficiente. Requiere pruebas con clientes reales que paguen.' },
      { texto: 'He identificado un nicho específico con un perfil de hábitos de compra definido, validado con al menos 20 entrevistas o ventas previas.', puntos: 50, retro: '¡Excelente! Muestra segmentación profesional y validación temprana.' }
    ]
  },
  {
    id: 'p2',
    pregunta: '¿Cuál es la principal ventaja de tu negocio frente a la competencia directa existente?',
    opciones: [
      { texto: 'Brindamos una excelente atención cordial y personalizada a nuestros clientes.', puntos: 10, retro: '"Buena atención" no es una ventaja competitiva diferencial para SERCOTEC; es un requisito básico higiénico del comercio.' },
      { texto: 'Cobramos precios más baratos que todos los competidores del sector.', puntos: 20, retro: 'Competir por precio destruye márgenes y denota fragilidad financiera a mediano plazo.' },
      { texto: 'Contamos con un atributo único medible (ej: 40% menor tiempo de entrega, fórmula propia certificada o tecnología integrada) difícil de copiar en el corto plazo.', puntos: 50, retro: '¡Sobresaliente! Es el estándar exacto de propuesta de valor con barrera de entrada que busca la rúbrica.' }
    ]
  },
  {
    id: 'p3',
    pregunta: '¿Cómo financiarás los impuestos (IVA del 19%) y los gastos operacionales que SERCOTEC no cubre?',
    opciones: [
      { texto: 'Esperaba que el subsidio de SERCOTEC cubriera el 100% de las facturas incluyendo el IVA.', puntos: 0, retro: '¡ALERTA CRÍTICA! SERCOTEC nunca financia el IVA para empresas con derecho a crédito fiscal. Es causal de fracaso financiero si no cuentas con ese capital.' },
      { texto: 'Pediré un crédito informal si me falta dinero al momento de comprar las máquinas.', puntos: 15, retro: 'Riesgo alto de sobreendeudamiento. SERCOTEC exige solvencia demostrable para el aporte propio.' },
      { texto: 'Dispongo de fondos propios en cuenta bancaria para cubrir el aporte empresarial (10%) más el 19% de IVA de todas las facturas.', puntos: 50, retro: '¡Correcto! Cumple con la planificación de liquidez exigida por las bases oficiales.' }
    ]
  },
  {
    id: 'p4',
    pregunta: '¿Cuál es el margen de contribución promedio de tu producto estrella y tu proyección de ventas?',
    opciones: [
      { texto: 'No calculo márgenes unitarios todavía, pero a fin de mes veo que queda algo de saldo.', puntos: 5, retro: 'Inadmisible en rúbrica financiera. Debes costear unitariamente insumos, mano de obra y costos fijos.' },
      { texto: 'Calculo que le gano el 30% a ojo sobre lo que compro a mi distribuidor.', puntos: 25, retro: 'Falta considerar mermas, packaging, comisiones de pago (Transbank) y costos de despacho.' },
      { texto: 'Tengo una matriz de costos unitarios con margen bruto del 48% y una proyección trimestral con punto de equilibrio claro en UF/mes.', puntos: 50, retro: '¡Perfecto! El evaluador asignará puntaje máximo en viabilidad económica.' }
    ]
  }
];

// Borrador demo específico de SERCOTEC (Pastelería y Cafetería Artesanal con Reparto en Puerto Montt)
export const BORRADOR_SERCOTEC_DEMO = {
  problema: 'Muchos vecinos y trabajadores de Puerto Montt y Puerto Varas no encuentran opciones de repostería artesanal sin azúcar refinada y con ingredientes locales de la Patagonia, teniendo que conformarse con productos industriales ultraprocesados de supermercado.',
  propuestaValor: 'Elaboramos y distribuimos pastelería artesanal funcional utilizando berries nativos (murta, maqui) y harinas sin gluten, reduciendo el contenido calórico en un 40% y entregando en menos de 90 minutos mediante pedidos por WhatsApp y tienda online local.',
  clientes: 'Mujeres y hombres de 25 a 55 años, profesionales, deportistas y personas con restricciones alimentarias (diabéticos y celíacos) residentes en el eje Puerto Montt - Puerto Varas, con un poder adquisitivo medio-alto.',
  canales: 'Canal directo a través de nuestra tienda online móvil y suscripción semanal de colaciones saludables, además de distribución B2B en 8 cafeterías de especialidad de la cuenca del Llanquihue.',
  modeloIngresos: 'Venta directa minorista con ticket promedio de $14.500 CLP y contratos mensuales de abastecimiento a cafeterías con pedidos recurrentes de $180.000 CLP quincenales, proyectando ventas de $4.200.000 CLP mensuales al sexto mes.',
  planInversion: 'Con el subsidio de SERCOTEC compraremos un horno convector profesional de 4 bandejas ($2.800.000 CLP), una batidora industrial de 20 litros ($1.200.000 CLP) y destinaremos $1.000.000 CLP a diseño de packaging biodegradable y marketing digital geolocalizado en Instagram.',
  equipo: 'Equipo fundador compuesto por Claudia Mancilla (Chef Pastelera certificada en INACAP con 8 años en gastronomía) y Felipe Vargas (Administrador de Empresas con experiencia en operaciones y control de costos en el sector retail).'
};

// Optimización generada con estándar evaluador SERCOTEC (eliminación de vaguedades y métricas exactas)
export const OPTIMIZACION_SERCOTEC_IA = {
  problema: {
    score: 6.8,
    scoreOriginal: 4.5,
    critica: 'El borrador original menciona "muchos vecinos" sin cuantificar el tamaño de la demanda ni las patologías alimentarias en la provincia de Llanquihue.',
    suges: 'En la conurbación Puerto Montt - Puerto Varas residen más de 295.000 habitantes (INE 2024), donde el 12.3% de la población adulta padece diabetes mellitus tipo 2 y un 8.5% presenta intolerancias severas al gluten o lactosa (Encuesta Nacional de Salud). Actualmente, el 84% de la oferta pastelera local emplea azúcares refinados y premezclas industriales importadas. Existe una brecha desatendida estimada en $450 millones de pesos anuales en repostería funcional limpia y certificable en la Región de Los Lagos.',
    cambiosClave: ['Población conurbación cuantificada (295.000 hab.)', 'Estadística de salud oficial (12.3% diabetes / 8.5% celiaquía)', 'Brecha de mercado valorizada en $450M CLP']
  },
  propuestaValor: {
    score: 6.9,
    scoreOriginal: 5.1,
    critica: 'Describe bien el producto pero falta especificar la trazabilidad de los proveedores locales y la certificación de vida útil requerida para postular a ferias o retail.',
    suges: 'Línea de repostería funcional premium "Patagonia Sana", formulada con 100% de endulzantes naturales de bajo índice glicémico (Alulosa grado barista) y frutos silvestres recolectados por cooperativas de la cuenca del Llanquihue (Maqui y Murta con resolución sanitaria). Nuestra propuesta de valor garantiza: 1) 0% azúcar añadida, 2) Vida útil de 14 días bajo atmósfera modificada sin preservantes sintéticos, y 3) Despacho programado refrigerado con trazabilidad en 60 minutos en zona urbana, ofreciendo un 25% más de rendimiento por porción frente a la pastelería tradicional.',
    cambiosClave: ['Especificación de ingredientes de bajo índice glicémico (Alulosa)', 'Vida útil cuantificada (14 días en atmósfera modificada)', 'Compromiso de entrega en 60 min con cadena de frío']
  },
  clientes: {
    score: 6.7,
    scoreOriginal: 4.8,
    critica: 'Segmentación amplia. En SERCOTEC se valora la separación clara entre cliente B2C (consumidor final) y cliente B2B (cafeterías y hoteles) con sus motivaciones de compra.',
    suges: 'El proyecto aborda dos segmentos comerciales complementarios: 1) Segmento B2C (65% de los ingresos): Hombres y mujeres de 28 a 55 años, GSE ABC1-C2, que practican deporte o presentan diagnóstico médico de restricción de azúcar, con frecuencia de compra quincenal y ticket promedio de $16.800 CLP. 2) Segmento B2B (35% de los ingresos): Red de 12 cafeterías de especialidad y hoteles boutique de Puerto Varas y Frutillar que requieren surtir vitrinas con repostería saludable con rotación diaria y boleta/factura electrónica garantizada.',
    cambiosClave: ['Doble segmentación B2C vs B2B cuantificada (65% / 35%)', 'Frecuencia de compra y ticket validado ($16.800 CLP)', 'Identificación de plaza comercial (Puerto Varas / Frutillar)']
  },
  canales: {
    score: 6.9,
    scoreOriginal: 5.0,
    critica: 'Menciona WhatsApp y tienda online pero omite la logística de última milla, la tasa de conversión esperada y la política de postventa de productos perecibles.',
    suges: 'Estrategia omnicanal integrada: 1) Canal Directo Digital (E-Commerce con pasarela Webpay Plus y WhatsApp Business API integrado con bot de toma de pedidos), con tasa de conversión proyectada del 3.2% y despacho tercerizado con móvil refrigerado propio de la empresa para conservar textura. 2) Canal Físico B2B: Reparto quincenal programado en contenedores isotérmicos reutilizables con entrega de material POP explicativo para el personal de servicio de las cafeterías aliadas. 3) Postventa: Garantía de reposición en 2 horas ante cualquier merma de transporte.',
    cambiosClave: ['Integración API WhatsApp + Webpay Plus', 'Tasa de conversión esperada (3.2%)', 'Garantía de reposición y logística isotérmica']
  },
  modeloIngresos: {
    score: 6.8,
    scoreOriginal: 4.9,
    critica: 'Faltan los márgenes netos, el punto de equilibrio en unidades vendidas y el cronograma de escalamiento financiero para el primer año.',
    suges: 'Estructura de monetización diversificada: 1) Ventas B2C unitarias: 180 tortas individuales y 450 cajas de porciones mensuales, con costo directo de $4.850 CLP y precio de venta de $15.900 CLP (Margen de Contribución: 69.5%). 2) Contratos B2B mayoristas: Suministro mensual a $220.000 CLP netos por cafetería (12 clientes activos a mes 6 = $2.640.000 CLP netos/mes). 3) Proyección Financiera Consolidada: Ventas proyectadas al Año 1 de $56.400.000 CLP, con un Punto de Equilibrio mensual situado en $2.150.000 CLP (140 unidades vendidas), generando un EBITDA positivo a contar del mes 4 de operación.',
    cambiosClave: ['Margen de contribución desglosado (69.5%)', 'Punto de equilibrio mensual ($2.150.000 CLP / 140 unidades)', 'EBITDA positivo a contar del mes 4']
  },
  planInversion: {
    score: 7.0,
    scoreOriginal: 5.3,
    critica: 'No separa formalmente los gastos en "Acciones de Gestión Empresarial" e "Inversiones", ni declara el aporte propio en efectivo ni el pago del IVA.',
    suges: 'Plan de Compras ajustado a la normativa SERCOTEC Crece 2026 (Subsidio $5.000.000 + Aporte Pyme $500.000 + IVA $1.045.000 CLP asumido con fondos propios): 1) ACCIONES DE GESTIÓN EMPRESARIAL ($1.000.000 CLP): $500.000 en asesoría bromatológica para etiquetado nutricional obligatorio según Ley 20.606 y $500.000 en campaña de posicionamiento digital y fotografía profesional publicitaria. 2) INVERSIONES EN ACTIVOS FIJOS ($4.000.000 CLP): $2.800.000 en Horno Convector Italiano 4 bandejas acero inoxidable con inyección de vapor y $1.200.000 en Batidora Planetaria Industrial 20L de velocidad variable. Todas las cotizaciones cuentan con RUT vigente y stock confirmado.',
    cambiosClave: ['División estricta Gestión ($1M) e Inversión ($4M)', 'Declaración explícita de aporte empresarial ($500.000) e IVA propio ($1.045.000)', 'Cumplimiento de Ley de Etiquetado 20.606']
  },
  equipo: {
    score: 6.9,
    scoreOriginal: 5.2,
    critica: 'El perfil es adecuado pero falta especificar las horas de dedicación semanal, la complementariedad y los cursos de inocuidad alimentaria aprobados.',
    suges: 'Equipo multidisciplinario con dedicación exclusiva (44 hrs semanales cada uno): 1) Jefa de Producción y Calidad: Claudia Mancilla, Gastrónoma Internacional (INACAP), con curso oficial de Manipulación Higiénica de Alimentos (Decreto 977/96) y experiencia en pastelería europea. 2) Jefe de Operaciones y Finanzas: Felipe Vargas, Ingeniero Comercial, responsable de compras de insumos, control de inventarios, gestión de cobranza y cumplimiento de metas del proyecto SERCOTEC. Complementariamente, se cuenta con el respaldo técnico gratuito del Centro de Negocios SERCOTEC Puerto Varas para seguimiento trimestral.',
    cambiosClave: ['Dedicación exclusiva (44 hrs semanales)', 'Cumplimiento normativo Decreto 977/96', 'Vinculación con Centro de Negocios SERCOTEC']
  }
};

// Estructura oficial del Video Pitch de 90 segundos SERCOTEC
export const GUION_PITCH_SERCOTEC = {
  duracionSegundos: 90,
  palabrasAprox: 180,
  partes: [
    {
      segundos: '0 - 15 seg',
      etapa: '1. El Problema / Dolor del Cliente (Gancho inicial)',
      objetivo: 'Captar la atención del evaluador planteando una necesidad real insatisfecha en tu comuna o región.',
      textoEjemplo: '¿Sabías que en la Región de Los Lagos más de 35.000 personas no pueden disfrutar de un pastel tradicional por problemas de azúcar o intolerancia alimentaria y no tienen alternativas artesanales en su barrio?'
    },
    {
      segundos: '15 - 40 seg',
      etapa: '2. Tu Solución y Propuesta de Valor Diferenciada',
      objetivo: 'Explicar qué hace tu producto o servicio, qué lo hace único y por qué no es una copia de la competencia.',
      textoEjemplo: 'Para resolverlo creamos "Patagonia Sana": repostería funcional premium endulzada con alulosa natural y berries nativos, sin gluten ni conservantes, con despacho refrigerado en menos de una hora y 14 días de vida útil garantizada.'
    },
    {
      segundos: '40 - 60 seg',
      etapa: '3. Mercado, Clientes y Tracción Comercial',
      objetivo: 'Demostrar que hay gente dispuesta a pagar y que ya tienes clientes o acuerdos cerrados.',
      textoEjemplo: 'Atendemos tanto a familias preocupadas por su salud como a una red de 12 cafeterías de especialidad de Puerto Varas y Frutillar, con un margen de contribución del 69% y ventas que crecen a doble dígito cada mes.'
    },
    {
      segundos: '60 - 75 seg',
      etapa: '4. El Equipo de Trabajo',
      objetivo: 'Generar confianza de que son las personas indicadas con experiencia y dedicación para que el proyecto no quede botado.',
      textoEjemplo: 'Somos Claudia, chef pastelera con 8 años en gastronomía, y Felipe, ingeniero comercial a cargo de las finanzas y logística. Trabajamos 100% dedicados a este sueño empresarial.'
    },
    {
      segundos: '75 - 90 seg',
      etapa: '5. Uso del Subsidio SERCOTEC y Cierre Contundente',
      objetivo: 'Decir con absoluta precisión en qué se gastará el dinero y cómo multiplicará las ventas de la empresa.',
      textoEjemplo: 'Con el apoyo de SERCOTEC adquiriremos un horno convector y una batidora industrial para triplicar nuestra capacidad productiva y certificar nuestro etiquetado. ¡Ayúdanos a endulzar la Patagonia de forma saludable!'
    }
  ]
};
