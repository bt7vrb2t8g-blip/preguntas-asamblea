// Preguntas basadas en las valuaciones actuariales con corte al 31-12-2024
// (IVM, Salud, Cesantía, Seguro Social Campesino, Riesgos del Trabajo y Desempleo).
// Se agregan al listado general de window.PREGUNTAS.
window.PREGUNTAS = (window.PREGUNTAS || []).concat([

  // ───────────── IVM 2024 ─────────────
  {
    id: "ivm24-01",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "¿Qué dice la valuación actuarial del IVM con corte 2024 sobre la situación del fondo?",
    corta: "En el escenario base, el IVM tiene un déficit actuarial de USD 168.543,90 millones en 40 años (2025–2064). El último año con reserva positiva es 2028. Para equilibrarse necesitaría una prima de 32,83 %, frente al 11,06 % que aportan hoy los afiliados en relación de dependencia.",
    detalle: "<p>La valuación usa un horizonte de 40 años y una tasa actuarial de 6,25 %. La reserva inicial del escenario base es de USD 5.391,79 millones, porque no cuenta la deuda del Gobierno (41,66 % del activo) ni la propiedad y equipo (3,90 %).</p><p>La prima de equilibrio de 32,83 % se reparte así: 28,51 % para las 12 pensiones, 2,38 % para la décima tercera, 1,80 % para la décima cuarta y 0,14 % para auxilios de funerales.</p><p>El estudio fue aprobado por el actuario externo con el Oficio O-CAN/CEC-1047/2026 del 13 de octubre de 2026.</p>",
    cifras: ["Déficit actuarial base: USD 168.543,90 M", "Prima de equilibrio: 32,83 %", "Último año con reserva positiva: 2028", "Aporte actual (dependientes): 11,06 %"],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, resumen ejecutivo",
    critica: true
  },
  {
    id: "ivm24-02",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "¿Cuáles son los escenarios de la valuación IVM 2024 y qué resultado da cada uno?",
    corta: "Hay cuatro escenarios sin reforma y tres con reforma. Sin reforma, todos dan déficit: el pesimista llega a USD 250.351,96 millones y su último año con reserva positiva es 2025. Solo la reforma integral deja al fondo con superávit hasta 2064.",
    detalle: "<table class='tabla-simple'><thead><tr><th>Escenario</th><th>Balance actuarial</th><th>Prima de equilibrio</th><th>Último año con reserva positiva</th></tr></thead><tbody>" +
      "<tr><td>Optimista</td><td>−USD 109.377,78 M</td><td>25,10 %</td><td>2032</td></tr>" +
      "<tr><td>Base</td><td>−USD 168.543,90 M</td><td>32,83 %</td><td>2028</td></tr>" +
      "<tr><td>Pesimista</td><td>−USD 250.351,96 M</td><td>43,51 %</td><td>2025</td></tr>" +
      "<tr><td>Legal</td><td>−USD 110.951,98 M</td><td>25,31 %</td><td>2031</td></tr>" +
      "<tr><td>Reforma integral</td><td>+USD 12.399,40 M</td><td>24,31 % tripartita</td><td>2064</td></tr>" +
      "<tr><td>Reforma urgente (5 medidas)</td><td>−USD 29.092,22 M</td><td>28,63 %</td><td>2038</td></tr>" +
      "<tr><td>Propuesta Comisión Interdisciplinaria (2023)</td><td>−USD 26.657,06 M</td><td>23,59 %</td><td>2036</td></tr>" +
      "</tbody></table><p>El escenario optimista parte de una reserva de USD 10.412,29 millones, porque sí cuenta la deuda del Gobierno.</p>",
    cifras: ["Pesimista: −USD 250.351,96 M", "Base: −USD 168.543,90 M", "Reforma integral: +USD 12.399,40 M"],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, resumen ejecutivo"
  },
  {
    id: "ivm24-03",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "¿Qué propone la reforma integral del IVM y quién pagaría?",
    corta: "La reforma integral, un conjunto de medidas paramétricas y estructurales (sección 10.3 del estudio), es la única que deja superávit (USD 12.399,40 millones hasta 2064). Su prima tripartita es de 24,31 %: 14,59 % entre trabajadores y empleadores y 9,72 % a cargo del Estado.",
    detalle: "<p>Entre las medidas están: cambiar los requisitos de edad y de años de aporte, que no se modifican desde 2001; calcular la pensión con toda la historia laboral y no con los 5 mejores años; revisar los coeficientes de 30 a 40 años de aportes, la pensión mínima y el auxilio de funerales; financiar las 14 prestaciones; crear una prima de sostenibilidad; que el Estado pague lo que debe; y que el MSP revise las pensiones por discapacidad.</p><p>El estudio recuerda que, según el artículo 120, numeral 6 de la Constitución, la reforma de la ley corresponde a la Asamblea Nacional.</p>",
    cifras: ["Medidas: 21", "Prima tripartita: 24,31 %", "Trabajadores + empleadores: 14,59 %", "Estado: 9,72 %"],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, resumen ejecutivo y recomendaciones"
  },
  {
    id: "ivm24-04",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "Si no se aprueba la reforma integral, ¿qué es la reforma urgente?",
    corta: "Son 5 medidas mínimas que llevan el último año con reserva positiva hasta 2038, pero no cierran el déficit: el balance sigue en −USD 29.092,22 millones y la prima de equilibrio sería 28,63 %.",
    detalle: "<ul><li><b>Coeficiente de Sostenibilidad Demográfica</b> de al menos 1,2. El estudio advierte que este valor no asegura mantener una tasa de soporte mínima de 2 afiliados por pensionista.</li><li><b>Base de aportación</b> que incluya décimos, horas extra, comisiones y otros ingresos, sin fondos de reserva ni utilidades.</li><li><b>Base de cálculo</b> de la pensión con toda la historia laboral en lugar de los 5 mejores años.</li><li><b>Tope a los coeficientes</b>: no más de 0,85 desde los 37 años de aporte.</li><li><b>Prima de 13,70 %</b>: se reasignan 0,14 % de Riesgos del Trabajo, 0,30 % de Desempleo y 0,20 % de gastos administrativos, y luego se suben 0,20 puntos al año durante 10 años, repartidos entre trabajador y empleador.</li></ul>",
    cifras: ["Último año con reserva positiva: 2038", "Balance: −USD 29.092,22 M", "Prima inicial propuesta: 13,70 %"],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, sección 10.4"
  },
  {
    id: "ivm24-05",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "¿Cuánto cambia la situación si se sube un punto la tasa de aporte?",
    corta: "Según el análisis de sensibilidad del estudio, cada punto adicional de aporte retrasa el déficit unos 2 años. Por eso subir solo la tasa no basta: hacen falta también cambios en requisitos y en el cálculo de las pensiones.",
    detalle: "<p>El aumento de la prima fue recomendado en los estudios de 2010, 2013, 2018, 2020 y 2022, y también por la OIT en 2018, pero nunca se aplicó.</p>",
    cifras: ["Efecto de +1 punto de aporte: ≈ 2 años más de reservas"],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, análisis de sensibilidad"
  },
  {
    id: "ivm24-06",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "¿Por qué la demografía empeora la situación del IVM?",
    corta: "Cada vez hay menos afiliados por cada pensionista. La tasa de soporte bajó de 9,00 en 2012 a 4,31 en 2024, caerá por debajo de 2 hacia 2045 y llegará a 1,11 en 2064. El umbral crítico es 3.",
    detalle: "<p>La esperanza de vida se acerca a 83 años hacia 2064. Alrededor de 2040 habrá más personas de 65 años o más que de 0 a 14 años, y la población en edad de trabajar empieza a bajar después de 2030.</p><p>Un jubilado por vejez a los 60 años vive en promedio 26,55 años más si es hombre y 29,62 si es mujer (2024). En 2064 serán 31,15 y 33,65 años. Sin embargo, los requisitos de edad y años de aporte no cambian desde 2001.</p>",
    cifras: ["Tasa de soporte 2012: 9,00", "Tasa de soporte 2024: 4,31", "Tasa de soporte 2064: 1,11", "Umbral crítico: 3"],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, contexto demográfico",
    critica: true
  },
  {
    id: "ivm24-07",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "¿Cuánto pesan las pensiones en la economía del país y cuánto pesarán?",
    corta: "Entre 2012 y 2024 las pensiones del IVM costaron en promedio el 1,36 % del PIB, más que Defensa (1,32 %). Sin cambios, llegarían al 8,78 % del PIB en 2064, por encima de lo que se destina a Educación (4,97 % del PIB) y a Salud (3,78 % del PIB).",
    detalle: "<p>El patrimonio del fondo cubría en 2024 apenas 1,74 dólares por cada dólar de pensiones pagadas en el año.</p><p>Las pensiones de vejez son el 85,93 % del gasto en prestaciones y crecen cerca de 11 % al año.</p>",
    cifras: ["Pensiones 2012–2024: 1,36 % del PIB", "Pensiones 2064: 8,78 % del PIB", "Cobertura del patrimonio: 1,74 USD por USD de pensiones"],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, contexto fiscal"
  },
  {
    id: "ivm24-08",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "¿Cuáles son las causas históricas del deterioro del IVM según el estudio?",
    corta: "El estudio señala cuatro causas: el Estado no pagó su 40 % de las pensiones entre 2015 y 2018 (ni siquiera se registró como deuda); las tasas de las resoluciones C.D. 501 y 515 quedaron por debajo del 9,74 % fijado por la C.D. 081 de 2005 y ratificado por la C.D. 261 de 2009; la Corte declaró inconstitucional el aporte de jubilados para las décimas pensiones; y nunca se aplicó el alza de prima recomendada.",
    detalle: "<p>El 0,5 % fijado por la C.D. 609 cubre solo el 6,87 % del gasto en décimas pensiones y auxilio de funerales en el largo plazo; antes los jubilados cubrían el 18,82 %. No es la misma medida que el 17,6 % de la hoja de cálculo de la DAIE, que compara el 0,5 % solo con el gasto en décimas pensiones de 2025.</p><p>Desde que rige la jubilación especial de vejez por discapacidad (2015), los jubilados pasaron de 186 en 2014 a 14.076 en 2024 (+7.467,74 %). La tasa de reemplazo promedio es de 86,60 %, con casos sobre el 100 %, porque la pensión se calcula con los 5 mejores años.</p>",
    cifras: ["Jubilados especiales por discapacidad 2014: 186", "Jubilados especiales por discapacidad 2024: 14.076", "Tasa de reemplazo promedio: 86,60 %"],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, diagnóstico histórico",
    critica: true
  },
  {
    id: "ivm24-09",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "¿Por qué el estudio no cuenta la deuda del Gobierno como parte de la reserva?",
    corta: "Porque no es dinero disponible para pagar pensiones. En el escenario base, la reserva es de USD 5.391,79 millones sin la deuda del Gobierno (41,66 % del activo) ni la propiedad y equipo (3,90 %). Si el Estado pagara, el escenario optimista parte de USD 10.412,29 millones y las reservas durarían hasta 2032.",
    detalle: "<p>Es la diferencia principal entre el escenario base (último año con reserva positiva: 2028) y el optimista (2032).</p>",
    cifras: ["Reserva base: USD 5.391,79 M", "Reserva optimista: USD 10.412,29 M", "Deuda del Gobierno: 41,66 % del activo"],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, resumen ejecutivo",
    critica: true
  },
  {
    id: "ivm24-10",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "¿Qué supuestos económicos usa la valuación IVM 2024?",
    corta: "Crecimiento del PIB 2,87 %, tasa pasiva 6,24 %, crecimiento de salarios 2,13 %, crecimiento del SBU 2,43 %, inflación 1,55 % y tasa actuarial 6,25 %, en un horizonte de 40 años (2025–2064).",
    detalle: "<p>Estos supuestos fueron revisados por el actuario externo contratado por el BID, que aprobó el estudio.</p>",
    cifras: ["Tasa actuarial: 6,25 %", "Crecimiento salarial: 2,13 %", "Inflación: 1,55 %"],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, hipótesis"
  },
  {
    id: "ivm24-11",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "¿Cómo está el fondo de Trabajo No Remunerado del Hogar (TNRH)?",
    corta: "Es la parte sana del IVM: en el escenario base tiene superávit de USD 654,43 millones con una prima de 13,25 %. En el escenario legal el superávit es de USD 730,12 millones; solo en el pesimista hay déficit (−USD 45,22 millones).",
    detalle: "",
    cifras: ["TNRH base: +USD 654,43 M", "TNRH legal: +USD 730,12 M", "TNRH pesimista: −USD 45,22 M"],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, TNRH"
  },
  {
    id: "ivm24-12",
    tema: "Valuación IVM 2024",
    estudios: ["IVM"],
    pregunta: "¿Qué otras recomendaciones de gestión hace el estudio del IVM?",
    corta: "Prohibir la remisión de intereses, recuperar la mora patronal, cobrar aportes sobre horas extra, mejorar la calidad de los datos, que el MSP reevalúe las pensiones por discapacidad y definir el papel del BIESS en la gestión de las inversiones.",
    detalle: "",
    cifras: [],
    fuente: "Valuación actuarial IVM, corte 31-12-2024, recomendaciones"
  },

  // ───────────── SALUD 2024 ─────────────
  {
    id: "sal24-01",
    tema: "Seguro de Salud",
    estudios: ["SAL"],
    pregunta: "¿Cuál es la situación del Seguro de Salud según la valuación 2024?",
    corta: "En el escenario base, el Seguro de Salud tiene un déficit actuarial de USD 8.428,23 millones a 2034 y 2024 fue su último año con reserva positiva. Para equilibrarse necesitaría una prima de 7,56 %.",
    detalle: "<p>El horizonte del estudio es de 10 años (hasta 2034). El escenario base parte de una reserva real estimada de USD 286,01 millones y supone que el Estado no paga lo que le corresponde.</p><p>La prima de 7,56 % se compone de: activos 3,68 %, jubilados 2,03 %, viudedad 0,76 %, hijos menores de 18 años 0,72 %, cónyuges 0,16 %, cónyuges pensionistas 0,15 % y orfandad 0,069 %. Las enfermedades catastróficas requieren 0,98 %.</p>",
    cifras: ["Déficit base a 2034: USD 8.428,23 M", "Prima de equilibrio: 7,56 %", "Reserva real estimada: USD 286,01 M"],
    fuente: "Valuación actuarial SAL, corte 31-12-2024, resumen ejecutivo",
    critica: true
  },
  {
    id: "sal24-02",
    tema: "Seguro de Salud",
    estudios: ["SAL"],
    pregunta: "¿Por qué el patrimonio del Seguro de Salud dice USD 11.613 millones pero el estudio usa USD 286 millones?",
    corta: "Porque los estados financieros no son confiables. El patrimonio contable de USD 11.613,21 millones no es real; la reserva estimada es de USD 286,01 millones (memorando IESS-DSGSIF-2024-7400-M). Hay anticipos por USD 6.350 millones, registrados al 2020, pendientes de liquidar, y la facturación con pertinencia médica lleva un retraso de unos 5 años.",
    detalle: "<p>Los datos están repartidos en 7 bases distintas (MIS-AS400, SOAM, PROSICK, AUDITAM, ESPOLTEL1, ESPOLTEL2 y ESPE), lo que impide conocer el costo real de las atenciones.</p>",
    cifras: ["Patrimonio contable: USD 11.613,21 M", "Reserva real estimada: USD 286,01 M", "Anticipos pendientes: USD 6.350 M"],
    fuente: "Valuación actuarial SAL, corte 31-12-2024, situación actual",
    critica: true
  },
  {
    id: "sal24-03",
    tema: "Seguro de Salud",
    estudios: ["SAL"],
    pregunta: "¿Qué pasa si el Estado paga lo que le corresponde al Seguro de Salud?",
    corta: "En el escenario legal, con el Estado pagando el 100 % de sus obligaciones, el seguro tendría un superávit de USD 11.774,42 millones a 2034 y le bastaría una prima de 4,71 %. En el escenario alternativo, donde el Estado paga una prima, el déficit baja a USD 320,85 millones y el último año con reserva positiva es 2031.",
    detalle: "<p>En el escenario alternativo el Estado aporta el 10,94 % de la masa de pensiones como prima para la atención de jubilados, más 0,72 % para los hijos menores de 18 años.</p><p>En el pesimista, sin reserva inicial, el déficit es de USD 8.714,23 millones.</p>",
    cifras: ["Legal: +USD 11.774,42 M", "Alternativo: −USD 320,85 M", "Base: −USD 8.428,23 M", "Pesimista: −USD 8.714,23 M"],
    fuente: "Valuación actuarial SAL, corte 31-12-2024, escenarios"
  },
  {
    id: "sal24-04",
    tema: "Seguro de Salud",
    estudios: ["SAL"],
    pregunta: "¿Cuánto gasta el Seguro de Salud en jubilados y enfermedades catastróficas que debería pagar el Estado?",
    corta: "En promedio, el 13,87 % de los ingresos se va en atención a jubilados y el 12,42 % en enfermedades catastróficas: 26,29 % en total. El Estado no paga completo ninguno de los dos rubros, aunque la ley se lo exige.",
    detalle: "<p>Además, el MSP no ha emitido el listado CIE10 de enfermedades catastróficas, su tarifario está incompleto o subfactura, y el IESS no ha facturado al MSP. Tampoco hay cruce de cuentas con el Seguro Social Campesino ni con Riesgos del Trabajo.</p>",
    cifras: ["Jubilados: 13,87 % de los ingresos", "Catastróficas: 12,42 %", "Total: 26,29 %"],
    fuente: "Valuación actuarial SAL, corte 31-12-2024, tabla 9.39",
    critica: true
  },
  {
    id: "sal24-05",
    tema: "Seguro de Salud",
    estudios: ["SAL"],
    pregunta: "¿Qué prestaciones de salud se dan sin financiamiento?",
    corta: "La atención de los hijos menores de 18 años y la de orfandad se entregan sin una prima que las financie. Según el estudio, el fondo opera como si tuviera recursos ilimitados y sin gestión de riesgos.",
    detalle: "<p>Las recomendaciones del estudio de 2022 no se cumplieron. La red tiene 3 hospitales de tercer nivel y 21 de segundo nivel, con un modelo curativo más que preventivo.</p>",
    cifras: ["Prima necesaria para hijos menores de 18: 0,72 %"],
    fuente: "Valuación actuarial SAL, corte 31-12-2024, situación actual"
  },
  {
    id: "sal24-06",
    tema: "Seguro de Salud",
    estudios: ["SAL"],
    pregunta: "¿Qué propone la reforma integral del Seguro de Salud?",
    corta: "Una prima tripartita consolidada: trabajador y empleador hasta 10 %, y el Estado como máximo el 40 % de esa prima. En 2028 serían 1,33 % para trabajadores, 3,42 % para empleadores y 1,44 % para el Estado. Con esto el balance a 2034 pasa a un superávit de USD 292,24 millones, incluso partiendo con reserva cero.",
    detalle: "<p>La base de aportación incluiría décimos, fondos de reserva, utilidades y extras. El activo actuarial sería de USD 26.839,47 millones y el pasivo de USD 26.547,24 millones.</p><p>El estudio señala que el Seguro de Salud se maneja por resoluciones del Consejo Directivo desde hace más de 24 años, y que la Ley de Seguridad Social tuvo más de 30 reformas parciales y 6 declaratorias de inconstitucionalidad.</p>",
    cifras: ["Trabajadores 2028: 1,33 %", "Empleadores 2028: 3,42 %", "Estado 2028: 1,44 %", "Balance a 2034: +USD 292,24 M"],
    fuente: "Valuación actuarial SAL, corte 31-12-2024, sección 9.2.5"
  },
  {
    id: "sal24-07",
    tema: "Seguro de Salud",
    estudios: ["SAL"],
    pregunta: "¿Qué recomienda el estudio para la gestión del Seguro de Salud?",
    corta: "Que el Consejo Directivo elija un escenario y ajuste la prima; crear una reserva de contingencia; prohibir la remisión de intereses; pasar a un modelo de asegurador público con gestión de riesgos y prevención; unificar las bases de datos; llevar contabilidad de costos y un tarifario propio del IESS; y cobrar al MSP, a Riesgos del Trabajo y al Seguro Campesino.",
    detalle: "<p>También pide auditorías estadísticas de facturación, que el MSP emita el listado CIE10 de enfermedades catastróficas y un modelo de gestión de activos y pasivos con el BIESS.</p>",
    cifras: [],
    fuente: "Valuación actuarial SAL, corte 31-12-2024, recomendaciones"
  },

  // ───────────── OTROS SEGUROS 2024 ─────────────
  {
    id: "ces24-01",
    tema: "Otros seguros del IESS",
    estudios: ["CES"],
    pregunta: "¿Está en riesgo el dinero de la cesantía de los afiliados?",
    corta: "No. El Seguro de Cesantía tiene un superávit actuarial de USD 5.643,13 millones en el escenario legal (2025–2064) y un superávit financiero de USD 681,82 millones al 2064. Solo en el escenario pesimista aparece un déficit financiero de USD 1.055,90 millones.",
    detalle: "<p>Los afiliados aportan el 2 % de su sueldo a cuentas individuales, cuyo saldo inicial es de USD 11.039,61 millones.</p><p>Hay una diferencia por conciliar de USD 2.499,52 millones entre la contabilidad (11.039,61 M) y las bases de datos de Fondos de Terceros (8.540,10 M). Ese valor cubriría el déficit del escenario pesimista.</p>",
    cifras: ["Superávit actuarial legal: USD 5.643,13 M", "Superávit financiero 2064: USD 681,82 M", "Diferencia por conciliar: USD 2.499,52 M"],
    fuente: "Valuación actuarial CES, corte 31-12-2024, resumen ejecutivo"
  },
  {
    id: "ces24-02",
    tema: "Otros seguros del IESS",
    estudios: ["CES"],
    pregunta: "¿Qué cambiaría en la cesantía con las reformas?",
    corta: "Con la reforma integral, el superávit actuarial sube a USD 12.902,80 millones; con la urgente, a USD 7.035,10 millones. En ambos casos el superávit financiero al 2064 se mantiene positivo (USD 715,50 M y 688,25 M).",
    detalle: "<p>Las reformas de Cesantía se plantean junto con las del IVM: al ampliar la base de aportación, crecen también los aportes personales a las cuentas individuales.</p>",
    cifras: ["Reforma integral: +USD 12.902,80 M", "Reforma urgente: +USD 7.035,10 M"],
    fuente: "Valuación actuarial CES, corte 31-12-2024, tabla 1.5"
  },
  {
    id: "ssc24-01",
    tema: "Otros seguros del IESS",
    estudios: ["SSC"],
    pregunta: "¿Cuál es la situación del Seguro Social Campesino según la valuación 2024?",
    corta: "Tiene déficit en todos los escenarios sin reforma (horizonte 2024–2044). En el base, el déficit es de USD 1.744,78 millones y el último año con reserva positiva es 2031; en el pesimista, USD 3.066,92 millones y 2028. Con la reforma integral pasaría a un superávit de USD 873,25 millones.",
    detalle: "<table class='tabla-simple'><thead><tr><th>Escenario</th><th>Balance actuarial</th><th>Último año con reserva positiva</th><th>Aporte de equilibrio</th></tr></thead><tbody>" +
      "<tr><td>Optimista</td><td>−USD 119,79 M</td><td>2043</td><td>4,27 %</td></tr>" +
      "<tr><td>Base</td><td>−USD 1.744,78 M</td><td>2031</td><td>26,88 %</td></tr>" +
      "<tr><td>Pesimista</td><td>−USD 3.066,92 M</td><td>2028</td><td>45,28 %</td></tr>" +
      "<tr><td>Legal</td><td>−USD 1.404,69 M</td><td>2033</td><td>22,15 %</td></tr>" +
      "<tr><td>Reforma integral</td><td>+USD 873,25 M</td><td>posterior a 2044</td><td>—</td></tr>" +
      "<tr><td>Reforma urgente</td><td>+USD 826,77 M</td><td>posterior a 2044</td><td>—</td></tr>" +
      "</tbody></table><p>El aporte de equilibrio es lo que tendrían que pagar las familias campesinas, siempre que el Estado pague la atención de jubilados y enfermedades catastróficas. Como esas familias no pueden pagar esas tasas, el costo recaería en otros aportantes.</p>",
    cifras: ["Déficit base: USD 1.744,78 M", "Último año con reserva positiva: 2031", "Reforma integral: +USD 873,25 M"],
    fuente: "Valuación actuarial SSC, corte 31-12-2024, conclusiones",
    critica: true
  },
  {
    id: "ssc24-02",
    tema: "Otros seguros del IESS",
    estudios: ["SSC"],
    pregunta: "¿Por qué está desfinanciado el Seguro Social Campesino?",
    corta: "Por la falta del 40 % del Estado para pensiones (sobre todo entre 2015 y 2018), por el alza de la pensión a USD 100 sin financiamiento, por el aumento de jubilados por vejez y porque el Estado no paga a tiempo la atención de jubilados y catastróficas, que termina cubriendo el Seguro de Salud.",
    detalle: "<p>Además, los estados financieros no están actualizados y la información de afiliados tiene graves inconsistencias, sobre todo en los aportes de los jefes de familia al pedir la jubilación.</p><p>La reforma propone, entre otras fuentes, una contribución obligatoria de los seguros privados del 1 % de sus primas y aportes del Estado de 0,21 % y 0,25 % de la masa salarial del seguro general para jubilados y catastróficas.</p>",
    cifras: ["Pensión campesina: USD 100"],
    fuente: "Valuación actuarial SSC, corte 31-12-2024, diagnóstico histórico"
  },
  {
    id: "rtr24-01",
    tema: "Otros seguros del IESS",
    estudios: ["RTR"],
    pregunta: "¿Cómo está el Seguro de Riesgos del Trabajo?",
    corta: "Está en superávit en todos los escenarios. En el legal, el superávit actuarial es de USD 3.612,10 millones (2025–2064) y le basta una prima de 0,19 %, frente al 0,38 % patronal que se cobra desde 2021. Por eso el estudio recomienda trasladar la prima excedente al IVM.",
    detalle: "<p>Escenario base (el Estado paga solo el 26,28 % de su parte): superávit de USD 3.394,80 M y prima de 0,22 %. Pesimista (el Estado no paga): USD 2.978,59 M y 0,27 %. Reforma integral: USD 2.682,05 M con prima de 0,15 %. Reforma urgente: USD 2.195,83 M con 0,25 %.</p><p>La reserva inicial es de USD 1.999,23 millones. El BIESS administra USD 1.892,69 millones con un rendimiento neto de 10,06 %, de los cuales el 44,92 % está en créditos quirografarios.</p>",
    cifras: ["Superávit legal: USD 3.612,10 M", "Prima suficiente: 0,19 %", "Prima actual: 0,38 %"],
    fuente: "Valuación actuarial RTR, corte 31-12-2024, resumen ejecutivo"
  },
  {
    id: "rtr24-02",
    tema: "Otros seguros del IESS",
    estudios: ["RTR"],
    pregunta: "¿Qué problemas de gestión encontró el estudio de Riesgos del Trabajo?",
    corta: "Hay 304 pensiones de orfandad y 338 de viudedad (2014–2022) sin el número de cédula del causante; se hicieron desinversiones por USD 35,5 millones entre 2017 y 2019 sin un plan de inversiones; y los funerales por accidentes laborales los paga el IVM y no Riesgos del Trabajo.",
    detalle: "<p>Tampoco hay registros de afiliados voluntarios que hayan recibido prestaciones de este seguro, salvo servicios de salud, por lo que la reforma propone excluirlos de este aporte.</p>",
    cifras: ["Desinversiones 2017–2019: USD 35,5 M"],
    fuente: "Valuación actuarial RTR, corte 31-12-2024, diagnóstico histórico"
  },
  {
    id: "des24-01",
    tema: "Otros seguros del IESS",
    estudios: ["DES"],
    pregunta: "¿Cómo está el Seguro de Desempleo y por qué se propone mover parte de su aporte?",
    corta: "Tiene un superávit actuarial de USD 4.232,37 millones en el escenario legal (2025–2064) y su prima suficiente es de apenas 0,161 %. Según el estudio, lo que recauda supera de forma holgada lo que paga, por lo que conviene redistribuir el excedente hacia seguros con más necesidad, como el IVM.",
    detalle: "<p>La reserva inicial es de USD 1.881,99 millones. La resolución C.D. 609 fijó la prima en 0,5 % desde enero de 2021.</p>",
    cifras: ["Superávit legal: USD 4.232,37 M", "Prima suficiente: 0,161 %", "Reserva inicial: USD 1.881,99 M"],
    fuente: "Valuación actuarial DES, corte 31-12-2024, conclusiones"
  },
  {
    id: "des24-02",
    tema: "Otros seguros del IESS",
    estudios: ["DES"],
    pregunta: "¿Qué cambiaría para los desempleados con la reforma?",
    corta: "Con la reforma integral, el acceso baja de 60 a 30 días sin empleo, los pagos serían de 70 %, 65 %, 60 %, 55 % y 50 % del salario promedio, y el seguro pagaría los aportes al IVM y a Salud mientras dure el beneficio. Aun así queda un superávit de USD 2.008,95 millones con una prima de 0,35 %.",
    detalle: "<p>La reforma urgente mantiene las condiciones actuales, baja la prima a 0,20 % y cubre los aportes al IVM y Salud sobre 1 SBU. Su superávit es de USD 2.205,37 millones y su prima suficiente de 0,1828 %.</p>",
    cifras: ["Acceso: de 60 a 30 días", "Reforma integral: +USD 2.008,95 M", "Reforma urgente: +USD 2.205,37 M"],
    fuente: "Valuación actuarial DES, corte 31-12-2024, conclusiones"
  }
]);
