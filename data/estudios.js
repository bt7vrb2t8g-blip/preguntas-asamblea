// Catálogo de estudios actuariales del IESS que respaldan las respuestas.
// Para agregar un estudio: añadir un objeto aquí y sus preguntas en data/preguntas.js
// con el mismo "id" en el campo "estudio".
window.ESTUDIOS = [
  {
    id: "REF2026",
    sigla: "Reforma 2026",
    nombre: "Medidas para salvaguardar la liquidez del Fondo IVM (incorporación del décimo tercer y cuarto sueldo)",
    documento: "Informe Actuarial IESS-DAIE-2026-INF-35",
    fecha: "Diciembre 2026 (corte de datos al 31-12-2025)",
    estado: "cargado"
  },
  {
    id: "RESP-AN",
    sigla: "Respuestas AN",
    nombre: "Respuestas a pedidos de la Asamblea Nacional: medidas alternativas, causas del desfinanciamiento, cálculos de décimas pensiones y valores de aporte",
    documento: "Hojas de cálculo DAIE (Medidas, Causas del desfinanciamiento, Cálculos, Valores aporte)",
    fecha: "Diciembre 2026",
    estado: "cargado"
  },
  {
    id: "OFICIOS",
    sigla: "Oficios IESS",
    nombre: "Respuestas oficiales de la DAIE a requerimientos de la Asamblea Nacional",
    documento: "Respuestas a memorandos IESS-DG-2026-2935-M, 2950-M, 2995-M, 3066-M y 3067-M",
    fecha: "Diciembre 2026",
    estado: "cargado"
  },
  { id: "IVM", sigla: "IVM", nombre: "Valuación actuarial del Seguro de Invalidez, Vejez y Muerte", documento: "Valuación actuarial IVM, corte 31-12-2024 (horizonte 2025–2064)", fecha: "Corte 31-12-2024", estado: "cargado" },
  { id: "SAL", sigla: "SAL", nombre: "Valuación actuarial del Seguro General de Salud Individual y Familiar", documento: "Valuación actuarial SAL, corte 31-12-2024 (horizonte a 2034)", fecha: "Corte 31-12-2024", estado: "cargado" },
  { id: "CES", sigla: "CES", nombre: "Valuación actuarial del Seguro de Cesantía", documento: "Valuación actuarial CES, corte 31-12-2024 (horizonte 2025–2064)", fecha: "Corte 31-12-2024", estado: "cargado" },
  { id: "SSC", sigla: "SSC", nombre: "Valuación actuarial del Seguro Social Campesino", documento: "Valuación actuarial SSC, corte 31-12-2024 (horizonte 2024–2044)", fecha: "Corte 31-12-2024", estado: "cargado" },
  { id: "RTR", sigla: "RTR", nombre: "Valuación actuarial del Seguro General de Riesgos del Trabajo", documento: "Valuación actuarial RTR, corte 31-12-2024 (horizonte 2025–2064)", fecha: "Corte 31-12-2024", estado: "cargado" },
  { id: "DES", sigla: "DES", nombre: "Valuación actuarial del Seguro de Desempleo", documento: "Valuación actuarial DES, corte 31-12-2024 (horizonte 2025–2064)", fecha: "Corte 31-12-2024", estado: "cargado" }
];

window.TEMAS = [
  "Diagnóstico del fondo",
  "La reforma de los décimos",
  "Valuación IVM 2024",
  "Seguro de Salud",
  "Otros seguros del IESS",
  "Impacto en trabajadores",
  "Impacto en empleadores y Estado",
  "Pensiones y metodología de cálculo",
  "Base legal y contexto",
  "Preguntas críticas",
  "Alternativas y próximos pasos"
];

// Cifras clave mostradas en el panel de inicio (millones de USD salvo indicación).
window.CIFRAS = [
  { etiqueta: "Último año con reserva positiva IVM", base: "2029", reforma: "2031", nota: "Último año con balance capitalizado positivo (tabla 3.6 del informe de reforma)" },
  { etiqueta: "Déficit actuarial (VP 31-12-2025)", base: "USD 177.786,98 M", reforma: "USD 160.240,80 M", nota: "Reducción de USD 17.546,18 M (−9,87 %)" },
  { etiqueta: "Índice de cobertura actuarial", base: "50,47 %", reforma: "55,44 %", nota: "+4,97 puntos porcentuales" },
  { grupo: "2024", etiqueta: "Balance actuarial IVM 2025–2064 (valuación 2024)", kb: "Escenario base", kr: "Reforma integral", base: "−USD 168.543,90 M", reforma: "+USD 12.399,40 M", nota: "Último año con reserva positiva: 2028 sin reforma; 2064 con la reforma integral" },
  { grupo: "2024", etiqueta: "Prima de equilibrio IVM (valuación 2024)", kb: "Escenario base", kr: "Reforma integral", base: "32,83 %", reforma: "24,31 % tripartita", nota: "Hoy aportan 11,06 % los afiliados en relación de dependencia" },
  { grupo: "2024", etiqueta: "Balance del Seguro de Salud a 2034 (valuación 2024)", kb: "Escenario base", kr: "Reforma integral", base: "−USD 8.428,23 M", reforma: "+USD 292,24 M", nota: "Prima de equilibrio sin reforma: 7,56 %" },
  { etiqueta: "Costo patronal adicional para el PGE (2027)", base: "—", reforma: "USD 87,20 M", nota: "61,80 M por el décimo tercero y 25,40 M por el décimo cuarto" }
];
