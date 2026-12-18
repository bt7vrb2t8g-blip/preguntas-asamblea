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
  { id: "IVM", sigla: "IVM", nombre: "Valuación actuarial del Seguro de Invalidez, Vejez y Muerte", documento: "Valuación actuarial con corte al 31-12-2024", fecha: "2024", estado: "pendiente" },
  { id: "SAL", sigla: "SAL", nombre: "Valuación actuarial del Seguro General de Salud Individual y Familiar", documento: "Valuación actuarial con corte al 31-12-2024", fecha: "2024", estado: "pendiente" },
  { id: "CES", sigla: "CES", nombre: "Valuación actuarial del Seguro de Cesantía", documento: "Valuación actuarial con corte al 31-12-2024", fecha: "2024", estado: "pendiente" },
  { id: "SSC", sigla: "SSC", nombre: "Valuación actuarial del Seguro Social Campesino", documento: "Valuación actuarial con corte al 31-12-2024", fecha: "2024", estado: "pendiente" },
  { id: "RTR", sigla: "RTR", nombre: "Valuación actuarial del Seguro General de Riesgos del Trabajo", documento: "Valuación actuarial con corte al 31-12-2024", fecha: "2024", estado: "pendiente" },
  { id: "DES", sigla: "DES", nombre: "Valuación actuarial del Seguro de Desempleo", documento: "Valuación actuarial con corte al 31-12-2024", fecha: "2024", estado: "pendiente" }
];

window.TEMAS = [
  "Diagnóstico del fondo",
  "La reforma de los décimos",
  "Impacto en trabajadores",
  "Impacto en empleadores y Estado",
  "Pensiones y metodología de cálculo",
  "Base legal y contexto",
  "Preguntas críticas",
  "Alternativas y próximos pasos"
];

// Cifras clave mostradas en el panel de inicio (millones de USD salvo indicación).
window.CIFRAS = [
  { etiqueta: "Agotamiento de reservas IVM", base: "2030", reforma: "2032", nota: "Primer año con balance capitalizado negativo" },
  { etiqueta: "Déficit actuarial (VP 31-12-2025)", base: "USD 177.786,98 M", reforma: "USD 160.240,80 M", nota: "Reducción de USD 17.546,18 M (−9,87 %)" },
  { etiqueta: "Índice de cobertura actuarial", base: "50,47 %", reforma: "55,44 %", nota: "+4,97 puntos porcentuales" },
  { etiqueta: "Costo patronal adicional para el PGE (2027)", base: "—", reforma: "USD 87,20 M", nota: "61,80 M por el décimo tercero y 25,40 M por el décimo cuarto" }
];
