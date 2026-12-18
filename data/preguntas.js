// Banco de preguntas y respuestas para la defensa ante la Asamblea Nacional.
// Cada entrada:
//   id        identificador único
//   tema      uno de window.TEMAS
//   estudios  ids de window.ESTUDIOS que sustentan la respuesta
//   pregunta  la pregunta tal como podría formularla un asambleísta
//   corta     respuesta para decir en 30 segundos
//   detalle   respuesta ampliada (HTML sencillo)
//   cifras    datos clave para tener a mano
//   fuente    referencia exacta (sección, tabla, página u hoja de cálculo)
//   critica   true si es una pregunta hostil o difícil
window.PREGUNTAS = [

  // ───────────────────────── DIAGNÓSTICO DEL FONDO ─────────────────────────
  {
    id: "diag-01",
    tema: "Diagnóstico del fondo",
    estudios: ["REF2026"],
    pregunta: "¿Cuál es la situación actual del Fondo de Invalidez, Vejez y Muerte (IVM)?",
    corta: "El fondo IVM tiene un desequilibrio estructural: desde 2026 gasta más de lo que recibe y, sin reforma, su último año con reserva positiva es 2029. Su déficit actuarial es de USD 177.786,98 millones y solo cubre el 50,47 % de sus obligaciones.",
    detalle: "<p>Bajo el escenario base (sin reforma), a partir de 2026 el fondo registra <b>balances corrientes negativos</b>: los aportes y la contribución del Estado no alcanzan para pagar las pensiones, por lo que se usan las reservas.</p><p>El <b>último año con reserva positiva</b> es <b>2029</b> (USD 1.619,18 millones); en 2030 el balance capitalizado ya es negativo.</p><p>En términos actuariales, el activo es de USD 181.154,46 millones frente a un pasivo de USD 358.941,44 millones: por cada USD 100 de obligaciones, el fondo solo tiene USD 50,47.</p>",
    cifras: ["Reserva inicial: USD 6.231,87 M (31-12-2025)", "Balance corriente 2026: −USD 838,06 M", "Déficit actuarial: USD 177.786,98 M", "Índice de cobertura: 50,47 %"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.3.1, tablas 3.1 y 3.2 (págs. 11–13)"
  },
  {
    id: "diag-02",
    tema: "Diagnóstico del fondo",
    estudios: ["REF2026"],
    pregunta: "¿Hasta qué año tiene reservas positivas el IVM si no se hace nada?",
    corta: "El último año con reserva positiva es 2029, con USD 1.619,18 millones. En 2030 el balance capitalizado ya es negativo: −USD 644,85 millones.",
    detalle: "<p>El déficit anual (balance corriente) crece cada año: −USD 838 M en 2026, −USD 1.372 M en 2027, −USD 1.665 M en 2028, −USD 1.999 M en 2029 y −USD 2.365 M en 2030. Las reservas iniciales de USD 6.231,87 M no alcanzan para cubrir esos faltantes más allá de 2029.</p>",
    cifras: ["2029: +USD 1.619,18 M", "2030: −USD 644,85 M", "2032: −USD 6.860,47 M"],
    fuente: "Informe IESS-DAIE-2026-INF-35, tabla 3.2 (pág. 13)"
  },
  {
    id: "diag-03",
    tema: "Diagnóstico del fondo",
    estudios: ["REF2026"],
    pregunta: "¿Qué significa el «déficit actuarial» de USD 177 mil millones? ¿Es una deuda que hay que pagar hoy?",
    corta: "No es una deuda de hoy. Es la diferencia, a valor presente, entre todo lo que el fondo deberá pagar en pensiones durante el horizonte de proyección y todo lo que espera recibir. Mide el tamaño del desequilibrio estructural.",
    detalle: "<p>El <b>pasivo actuarial</b> (USD 358.941,44 M) es el valor presente de las pensiones de vejez, invalidez, discapacidad, montepío, auxilio de funerales y gastos administrativos proyectados. El <b>activo actuarial</b> (USD 181.154,46 M) suma la reserva inicial, los aportes futuros de afiliados, la contribución estatal y otros ingresos.</p><p>La diferencia, −USD 177.786,98 M, indica cuánto faltaría para financiar las obligaciones bajo las reglas actuales. Se calcula con una tasa actuarial del 6,25 % y a valor presente al 31-12-2025.</p>",
    cifras: ["Pasivo: USD 358.941,44 M", "Activo: USD 181.154,46 M", "Pensiones de vejez: USD 285.336,44 M"],
    fuente: "Informe IESS-DAIE-2026-INF-35, tabla 3.1 (pág. 12)"
  },
  {
    id: "diag-04",
    tema: "Diagnóstico del fondo",
    estudios: ["REF2026"],
    pregunta: "¿Qué supuestos se usaron sobre la contribución del Estado?",
    corta: "Se asume que el Estado paga su obligación legal del 40 % repartida así: 27,28 % en el año, 7,77 % con un año de rezago, 2,24 % con dos años de rezago y un 2,71 % que no se paga. Además, el aporte estatal total nunca supera el 3 % del PIB.",
    detalle: "<p>Estos porcentajes son valores iniciales y evolucionan durante la proyección según las curvas del estudio actuarial.</p><p>El tope del 3 % del PIB considera que Educación y Salud ya absorben cerca del 4,97 % y 3,78 % del PIB; un aporte mayor al IVM generaría presión fiscal significativa.</p>",
    cifras: ["Tasa actuarial: 6,25 %", "No pago estimado: 2,71 %", "Tope: 3 % del PIB"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.1.1 (pág. 10)"
  },
  {
    id: "diag-05",
    tema: "Diagnóstico del fondo",
    estudios: ["REF2026"],
    pregunta: "¿Por qué la reserva inicial no incluye la deuda del Estado con el IESS?",
    corta: "Porque una cuenta por cobrar no es un recurso disponible para pagar pensiones. Por prudencia, la reserva inicial excluye la deuda del Estado y los bienes (propiedad y equipo), y descuenta lo asignado al Trabajo No Remunerado del Hogar.",
    detalle: "<p>Con esos ajustes, la reserva inicial al 31-12-2025 es de USD 6.231.866.970,12. Si el Estado pagara su deuda, la liquidez mejoraría, pero el estudio no puede contar con ello como un activo líquido.</p>",
    cifras: ["Reserva inicial: USD 6.231,87 M"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.1.1 (pág. 10)"
  },
  {
    id: "diag-06",
    tema: "Diagnóstico del fondo",
    estudios: ["RESP-AN"],
    pregunta: "¿Cuáles son las causas del desfinanciamiento del IVM?",
    corta: "Tres causas cuantificadas suman USD 16.355 millones a 2025 (14,2 % del PIB): el Estado no pagó su 40 % entre 2015 y 2018, se redujo la prima de aporte al IVM entre 2015 y 2019, y hubo desinversiones que dejaron de generar rendimientos.",
    detalle: "<ul><li><b>Falta de la contribución del 40 % del Estado (2015–2018):</b> capital USD 5.194,76 M + rendimientos no percibidos USD 5.145,60 M = <b>USD 10.340,36 M</b> (7,9 % del PIB).</li><li><b>Reducción de la prima IVM</b> (Resolución C.D. 501 frente a la C.D. 261): USD 691,01 M de capital + USD 1.980,88 M de rendimientos = <b>USD 2.671,89 M</b> (2,0 % del PIB).</li><li><b>Desinversiones</b>: rendimientos no percibidos por USD 8.870,92 M desinvertidos entre 2015 y 2025 = <b>USD 3.342,91 M</b> (2,5 % del PIB).</li></ul><p>Total: <b>USD 16.355,15 M</b>, equivalente al 14,2 % del PIB de 2025 (USD 130.320 M).</p><p><b>Dos cifras de desinversiones, que miden cosas distintas:</b></p><ul><li><b>Valuación actuarial IVM 2024 (tabla 5.51) y oficio IESS-DG-2026-2935-M:</b> desinversiones de 2015 a 2024 por USD 8.770,92 M de capital y USD 4.619,00 M de lucro cesante (total USD 13.389,93 M). Cada desinversión se capitaliza mes a mes hasta diciembre de 2024, con la tasa equivalente mensual del rendimiento neto de cada año.</li><li><b>Hoja de cálculo «Causas del desfinanciamiento» (hojas DESINVERSIONES y Resultados):</b> desinversiones de 2015 a 2025 por USD 8.870,92 M de capital (incluye USD 100 M de 2025) y USD 3.342,91 M de lucro cesante. Las desinversiones de 2015 a 2022 se capitalizan hasta diciembre de 2022 con la tasa anual dividida para 12, y las de 2023 a 2025 con una tasa anual de 8,8 % hasta 2025. Es la cifra que se usa para el total de causas del desfinanciamiento (USD 16.355,15 M).</li></ul><p><i>Nota de verificación: el PIB 2025 de USD 130.320 M viene de la hoja de cálculo de la DAIE, que no cita una fuente oficial; conviene confirmarlo con el Banco Central antes de citar los porcentajes.</i></p>",
    cifras: ["Total: USD 16.355,15 M", "40 % Estado: USD 10.340,36 M", "Prima reducida: USD 2.671,89 M", "Desinversiones: USD 3.342,91 M"],
    fuente: "Hoja de cálculo «Causas del desfinanciamiento», hojas Resultados, ESTADO, PRIMA y DESINVERSIONES"
  },
  {
    id: "diag-07",
    tema: "Diagnóstico del fondo",
    estudios: ["RESP-AN"],
    pregunta: "¿Cuánto dejó de pagar el Estado por el 40 % de las pensiones?",
    corta: "Entre 2015 y 2018 el Estado dejó de aportar USD 5.194,76 millones. Con los rendimientos que ese dinero habría generado hasta 2025, la pérdida para el fondo asciende a USD 10.340,36 millones.",
    detalle: "<table><tr><th>Año</th><th>Pensiones pagadas</th><th>Contribución no percibida</th></tr><tr><td>2015</td><td>USD 2.872,98 M</td><td>USD 861,89 M</td></tr><tr><td>2016</td><td>USD 3.276,90 M</td><td>USD 1.310,76 M</td></tr><tr><td>2017</td><td>USD 3.650,40 M</td><td>USD 1.460,16 M</td></tr><tr><td>2018</td><td>USD 3.904,87 M</td><td>USD 1.561,95 M</td></tr></table><p>Los rendimientos no percibidos se calculan con la rentabilidad neta anual del portafolio de cada año (entre 4,87 % y 9,88 %).</p>",
    cifras: ["Capital: USD 5.194,76 M", "Rendimientos: USD 5.145,60 M", "Total: USD 10.340,36 M (7,9 % del PIB 2025)"],
    fuente: "Hoja de cálculo «Causas del desfinanciamiento», hoja ESTADO"
  },
  {
    id: "diag-08",
    tema: "Diagnóstico del fondo",
    estudios: ["RESP-AN"],
    pregunta: "¿Cómo afectó la reducción de la prima de aporte al IVM?",
    corta: "La Resolución C.D. 501 bajó la prima del IVM del 9,74 % al 5,96 % en 2015 y 2016, y la subió de forma gradual hasta 2019. En esos años el fondo dejó de recibir aportes que, con sus rendimientos, suman USD 2.671,89 millones a 2025.",
    detalle: "<p>Prima IVM por año según C.D. 501 (frente al 9,74 % de la C.D. 261 de 2009, que ratificó la tasa fijada en 2005 por la C.D. 081; ese 9,74 % cubre las 12 pensiones, la decimotercera, la decimocuarta y el auxilio de funerales): 2015–2016: 5,96 %; 2017: 6,90 %; 2018: 7,76 %; 2019: 8,96 %; 2020: 9,96 %; desde 2021: 10,56 % (11,06 % con el 0,5 % de la C.D. 609).</p><p>A partir de 2020 la prima superó a la de la C.D. 261, lo que compensa parcialmente la pérdida: el capital neto no percibido es USD 691,01 M, pero los rendimientos no percibidos suman USD 1.980,88 M.</p>",
    cifras: ["Prima 2015: 5,96 % frente a 9,74 %", "Pérdida total: USD 2.671,89 M"],
    fuente: "Hoja de cálculo «Causas del desfinanciamiento», hoja PRIMA"
  },
  {
    id: "diag-09",
    tema: "Diagnóstico del fondo",
    estudios: ["OFICIOS", "RESP-AN"],
    pregunta: "¿Qué son las desinversiones y cuánto le costaron al fondo?",
    corta: "Son ventas de inversiones del fondo para pagar obligaciones. Entre 2015 y 2024 se desinvirtieron USD 8.770,92 millones; sumando los rendimientos que se dejaron de ganar (USD 4.619,00 M), el costo total es de USD 13.389,93 millones.",
    detalle: "<table><tr><th>Año</th><th>Capital desinvertido</th><th>Lucro cesante</th></tr><tr><td>2015</td><td>345,00</td><td>321,47</td></tr><tr><td>2016</td><td>1.649,26</td><td>1.311,26</td></tr><tr><td>2017</td><td>1.755,00</td><td>1.169,44</td></tr><tr><td>2018</td><td>1.762,66</td><td>1.009,90</td></tr><tr><td>2020</td><td>1.033,00</td><td>410,59</td></tr><tr><td>2021</td><td>830,00</td><td>271,29</td></tr><tr><td>2023</td><td>1.156,00</td><td>107,75</td></tr><tr><td>2024</td><td>240,00</td><td>17,30</td></tr><tr><td><b>Total</b></td><td><b>8.770,92</b></td><td><b>4.619,00</b></td></tr></table><p>Millones de USD. Las desinversiones reducen la reserva y también su capacidad de generar rendimientos futuros. Se asocian a la falta del 40 % del Estado (2015–2018), a los cambios en las tasas de aportación y al crecimiento del gasto.</p><p><b>Dos cifras de desinversiones, que miden cosas distintas:</b></p><ul><li><b>Valuación actuarial IVM 2024 (tabla 5.51) y oficio IESS-DG-2026-2935-M:</b> desinversiones de 2015 a 2024 por USD 8.770,92 M de capital y USD 4.619,00 M de lucro cesante (total USD 13.389,93 M). Cada desinversión se capitaliza mes a mes hasta diciembre de 2024, con la tasa equivalente mensual del rendimiento neto de cada año.</li><li><b>Hoja de cálculo «Causas del desfinanciamiento» (hojas DESINVERSIONES y Resultados):</b> desinversiones de 2015 a 2025 por USD 8.870,92 M de capital (incluye USD 100 M de 2025) y USD 3.342,91 M de lucro cesante. Las desinversiones de 2015 a 2022 se capitalizan hasta diciembre de 2022 con la tasa anual dividida para 12, y las de 2023 a 2025 con una tasa anual de 8,8 % hasta 2025. Es la cifra que se usa para el total de causas del desfinanciamiento (USD 16.355,15 M).</li></ul>",
    cifras: ["Capital desinvertido 2015–2024: USD 8.770,92 M", "Lucro cesante: USD 4.619,00 M", "Total: USD 13.389,93 M"],
    fuente: "Respuesta a memorando IESS-DG-2026-2935-M, numeral 8, tabla 4 (fuente: tabla 5.51 de la valuación IVM 2024)"
  },

  // ───────────────────────── LA REFORMA ─────────────────────────
  {
    id: "ref-01",
    tema: "La reforma de los décimos",
    estudios: ["REF2026"],
    pregunta: "¿En qué consiste exactamente la reforma propuesta?",
    corta: "Se propone que el décimo tercer y el décimo cuarto sueldo paguen aportes al IESS con una tasa del 20,60 %, y que todo ese dinero vaya solo al fondo de pensiones (IVM). La forma de calcular las pensiones no cambia.",
    detalle: "<p>Hoy los décimos no forman parte de la materia gravada. Con la reforma, se aplica la misma tasa total de aportación (20,60 %) sobre ellos, pero <b>los recursos se destinan exclusivamente al Seguro IVM</b>.</p><p>Para calcular las pensiones se mantiene la metodología vigente: los doce sueldos ordinarios del año divididos para doce (12/12). La reforma empezaría a aplicarse en <b>2027</b>.</p>",
    cifras: ["Tasa: 20,60 % sobre los décimos", "Destino: 100 % al IVM", "Vigencia: desde 2027"],
    fuente: "Informe IESS-DAIE-2026-INF-35, resumen ejecutivo y secciones 3.1.2 y 3.2 (págs. 6, 10–11)"
  },
  {
    id: "ref-02",
    tema: "La reforma de los décimos",
    estudios: ["REF2026"],
    pregunta: "¿Cuánto dinero adicional recibe el IVM con la reforma?",
    corta: "En 2027, los aportes de los afiliados al IVM suben de USD 3.820,65 millones a USD 4.623,40 millones: es decir, USD 802,75 millones más en el primer año, y USD 932,62 millones más en 2030.",
    detalle: "<p>A valor presente, los aportes de afiliados durante todo el horizonte pasan de USD 85.988,74 M a USD 103.355,29 M.</p><p>Es una fuente de ingresos <b>recurrente</b>, no un ingreso extraordinario de un solo año.</p>",
    cifras: ["2027: +USD 802,75 M", "2030: +USD 932,62 M", "VP aportes con reforma: USD 103.355,29 M"],
    fuente: "Informe IESS-DAIE-2026-INF-35, tablas 3.1–3.4 (págs. 12–16)"
  },
  {
    id: "ref-03",
    tema: "La reforma de los décimos",
    estudios: ["REF2026"],
    pregunta: "¿Cuántos años de vida le da la reforma al fondo?",
    corta: "Dos años. El último año con reserva positiva pasa de 2029 a 2031. En 2030, en lugar de un saldo negativo de USD 644,85 millones, el fondo tendría USD 3.143,87 millones.",
    detalle: "<p>Además de extender dos años las reservas positivas, la reforma reduce los faltantes acumulados: en 2032 el requerimiento de financiamiento baja de USD 6.860,47 M a USD 500,21 M (mejora de USD 6.360,26 M). En 2029 las reservas suben de USD 1.619,18 M a USD 4.297,12 M.</p>",
    cifras: ["Último año positivo: 2029 → 2031", "2030: −644,85 → +3.143,87 M", "2032: −6.860,47 → −500,21 M"],
    fuente: "Informe IESS-DAIE-2026-INF-35, tablas 3.6 y 3.8 (págs. 19 y 22)"
  },
  {
    id: "ref-04",
    tema: "La reforma de los décimos",
    estudios: ["REF2026"],
    pregunta: "¿Cuánto reduce la reforma el déficit actuarial?",
    corta: "Lo reduce en USD 17.546,18 millones (9,87 %): de USD 177.786,98 millones a USD 160.240,80 millones. La cobertura sube del 50,47 % al 55,44 %.",
    detalle: "<p>El activo actuarial crece USD 18.240,84 M (+10,07 %) y el pasivo solo USD 694,66 M (+0,19 %), únicamente por el mayor gasto administrativo. Por eso el 96,19 % del ingreso adicional se traduce en mejora neta del balance.</p>",
    cifras: ["Mejora: USD 17.546,18 M", "Cobertura: 50,47 % → 55,44 % (+4,97 p.p.)"],
    fuente: "Informe IESS-DAIE-2026-INF-35, tablas 3.5, 3.6 y 3.7 (págs. 18–21)"
  },
  {
    id: "ref-05",
    tema: "La reforma de los décimos",
    estudios: ["REF2026"],
    pregunta: "¿Por qué la tasa es del 20,60 % y no otra?",
    corta: "Porque es la misma tasa total de aportación que ya se aplica al sueldo mensual de los afiliados en relación de dependencia (9,45 % personal y 11,15 % patronal en el sector privado; 11,45 % y 9,15 % en el sector público). No se crea una tasa nueva, solo se amplía la base.",
    detalle: "<p>La diferencia es que, sobre los décimos, el 100 % de esa tasa va al IVM, en lugar de repartirse entre los distintos seguros.</p><p>El IESS también evaluó una alternativa con 11,06 % (Opción 5): genera menos ingresos, su último año con reserva positiva sería 2030 (uno antes que con la reforma) y solo reduce el déficit en 5,4 %.</p>",
    cifras: ["Privado: 9,45 % + 11,15 %", "Público: 11,45 % + 9,15 %"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.5.2; hojas «Valores aporte» y «Medidas»"
  },
  {
    id: "ref-06",
    tema: "La reforma de los décimos",
    estudios: ["RESP-AN"],
    pregunta: "¿Qué relación tiene la reforma con la décima tercera y décima cuarta pensión de los jubilados?",
    corta: "El IVM paga a los jubilados una décima tercera y una décima cuarta pensión, pero hoy solo el 0,5 % de aporte (C.D. 609) las financia y en 2025 apenas cubrió el 17,6 % de su costo. Con la reforma, los aportes sobre los décimos de los activos y el 0,5 % cubrirían el 95,1 % del costo de las décimas pensiones en 2027.",
    detalle: "<p>Gasto en décimas pensiones: USD 810,52 M en 2025 y USD 929,59 M en 2026. El ingreso específico (0,5 %) fue de USD 142,53 M y USD 146,91 M: cobertura del 17,6 % y 15,8 %. Ojo: no es la misma medida que el 6,87 % del estudio actuarial IVM 2024. El 17,6 % (hoja de cálculo de la DAIE) compara el 0,5 % solo con el gasto en décimas pensiones de 2025; el 6,87 % compara el 0,5 % con el gasto en décimas pensiones más auxilio de funerales en el largo plazo.</p><p>Proyección con la reforma:</p><table><tr><th>Año</th><th>Ingreso 0,5 %</th><th>Ingreso 20,60 % décimos</th><th>Gasto décimas pensiones</th><th>Cobertura</th></tr><tr><td>2027</td><td>172,72</td><td>802,75</td><td>1.025,86</td><td>95,1 %</td></tr><tr><td>2028</td><td>182,10</td><td>845,76</td><td>1.129,29</td><td>91,0 %</td></tr><tr><td>2029</td><td>191,50</td><td>888,95</td><td>1.239,41</td><td>87,2 %</td></tr><tr><td>2030</td><td>200,99</td><td>932,62</td><td>1.356,33</td><td>83,6 %</td></tr><tr><td>2031</td><td>210,59</td><td>976,77</td><td>1.480,33</td><td>80,2 %</td></tr></table><p>Valores en millones de USD. Es un argumento de equidad: los décimos que recibe el jubilado se financian con aportes sobre los décimos que recibe el trabajador activo.</p>",
    cifras: ["Cobertura 2025: 17,6 %", "Cobertura 2027 con reforma: 95,1 %"],
    fuente: "Hoja de cálculo «Cálculos», hojas HISTÓRICO y PRESENTACIÓN"
  },
  {
    id: "ref-07",
    tema: "La reforma de los décimos",
    estudios: ["REF2026"],
    pregunta: "¿Desde cuándo se aplicaría la reforma?",
    corta: "El estudio considera 2027 como el primer año de implementación.",
    detalle: "<p>Los valores de 2026 que aparecen en las tablas se presentan solo como referencia y no son ingresos de la reforma.</p>",
    cifras: ["Inicio: 2027"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 1 y notas de las tablas 3.10 y 3.11"
  },

  // ───────────────────────── IMPACTO EN TRABAJADORES ─────────────────────────
  {
    id: "trab-01",
    tema: "Impacto en trabajadores",
    estudios: ["RESP-AN"],
    pregunta: "¿Cuánto le descontarían a un trabajador de sus décimos?",
    corta: "Para un sueldo de USD 500, un trabajador privado aportaría USD 47,25 por cada décimo (USD 94,50 al año) y uno público USD 57,25 por cada décimo (USD 114,50 al año). Si recibe los décimos mensualizados, son unos USD 7,88 y USD 9,54 al mes.",
    detalle: "<table><tr><th>Sector</th><th>Personal</th><th>Patronal</th><th>Total</th></tr><tr><td>Privado (9,45 % / 11,15 %)</td><td>USD 94,50</td><td>USD 111,50</td><td>USD 206,00</td></tr><tr><td>Público (11,45 % / 9,15 %)</td><td>USD 114,50</td><td>USD 91,50</td><td>USD 206,00</td></tr></table><p>Ejemplo anual con décimo tercero y décimo cuarto de USD 500 cada uno. El décimo cuarto equivale a un salario básico unificado, así que en la práctica depende del SBU vigente.</p>",
    cifras: ["Privado: USD 94,50/año", "Público: USD 114,50/año", "Mensualizado privado: USD 7,88/mes"],
    fuente: "Hoja de cálculo «Valores aporte»"
  },
  {
    id: "trab-02",
    tema: "Impacto en trabajadores",
    estudios: ["REF2026"],
    pregunta: "¿Al aportar sobre los décimos, va a subir mi pensión?",
    corta: "No. La reforma busca dar liquidez al fondo, no aumentar prestaciones. La pensión se sigue calculando con los doce sueldos ordinarios divididos para doce (12/12), igual que hoy. Tampoco baja.",
    detalle: "<p>El artículo 233 de la Ley de Seguridad Social prohíbe crear o mejorar prestaciones si no están financiadas y respaldadas en estudios actuariales. Como el fondo es deficitario, no hay margen para elevar pensiones.</p><p>El informe aplica un criterio de prudencia: no reconoce reducciones de gasto por cambios metodológicos y mantiene el gasto en prestaciones idéntico al escenario base (USD 355.501,89 M en ambos escenarios).</p>",
    cifras: ["Metodología: 12/12 (sin cambios)", "Gasto en prestaciones: igual en ambos escenarios"],
    fuente: "Informe IESS-DAIE-2026-INF-35, secciones 3.2, 3.6.5 y 3.6.6; tabla 3.16 (págs. 36–37)",
    critica: true
  },
  {
    id: "trab-03",
    tema: "Impacto en trabajadores",
    estudios: ["REF2026"],
    pregunta: "¿Se va a reducir la pensión de quienes ya están jubilados?",
    corta: "No. La reforma no toca la cuantía de las pensiones en curso de pago ni la de las nuevas pensiones. Solo amplía la base de aportación.",
    detalle: "<p>El IESS evaluó una alternativa que reducía un 13 % las pensiones (Opción 2), pero no es la recomendada. La propuesta ratificada mantiene la metodología vigente y no modifica prestaciones causadas.</p>",
    cifras: ["Pensiones en curso: sin cambios"],
    fuente: "Informe IESS-DAIE-2026-INF-35, secciones 3.6.4 y 3.6.6; hoja «Medidas»"
  },
  {
    id: "trab-04",
    tema: "Impacto en trabajadores",
    estudios: ["REF2026"],
    pregunta: "¿Cuántos afiliados están cerca de jubilarse y a cuántos afecta la reforma?",
    corta: "De 3.370.023 afiliados activos proyectados en 2026, solo el 1,94 % (65.500) cumple hoy los requisitos de jubilación por vejez. El 84,2 % de quienes no los cumplen tiene menos de 55 años, y el 66,7 % del total de afiliados activos tiene menos de 15 años de aportes.",
    detalle: "<table><tr><th>Edad</th><th>Afiliados</th><th>Cumplen requisitos</th><th>%</th></tr><tr><td>Menores de 45</td><td>2.089.099</td><td>0</td><td>0,00 %</td></tr><tr><td>45 a 54</td><td>691.827</td><td>0</td><td>0,00 %</td></tr><tr><td>55 a 59</td><td>277.719</td><td>379</td><td>0,14 %</td></tr><tr><td>60 a 64</td><td>195.359</td><td>21.778</td><td>11,15 %</td></tr><tr><td>65 a 69</td><td>77.486</td><td>29.005</td><td>37,43 %</td></tr><tr><td>70 o más</td><td>38.532</td><td>14.338</td><td>37,21 %</td></tr></table>",
    cifras: ["Afiliados 2026: 3.370.023", "Cumplen requisitos: 1,94 %"],
    fuente: "Informe IESS-DAIE-2026-INF-35, tabla 3.15 (pág. 35)"
  },
  {
    id: "trab-05",
    tema: "Impacto en trabajadores",
    estudios: ["RESP-AN"],
    pregunta: "¿Quiénes aportan más con la reforma, los de sueldos bajos o altos?",
    corta: "El aporte es proporcional al décimo, así que quien gana más aporta más en dólares. Según la distribución usada por el IESS, cerca del 54 % de los afiliados gana hasta 1,5 SBU, pero solo aportan alrededor del 32 % del ingreso adicional por el décimo tercero.",
    detalle: "<p>En 2027, del ingreso por el décimo tercer sueldo (USD 531,11 M), los afiliados que ganan hasta 1 SBU aportan USD 40,86 M (7,7 %) y los de 1 a 1,5 SBU USD 127,84 M (24,1 %), mientras que los que ganan más de 5,5 SBU aportan USD 86,22 M (16,2 %), siendo apenas el 2,7 % de los afiliados.</p>",
    cifras: ["Hasta 1,5 SBU: ~54 % de afiliados", "Más de 5,5 SBU: 2,7 % de afiliados y 16,2 % del ingreso"],
    fuente: "Hoja de cálculo «Cálculos», hoja RANGOS"
  },

  // ───────────────────────── EMPLEADORES Y ESTADO ─────────────────────────
  {
    id: "pge-01",
    tema: "Impacto en empleadores y Estado",
    estudios: ["REF2026"],
    pregunta: "¿Cuánto le cuesta la reforma al Presupuesto General del Estado?",
    corta: "Como empleador, el Estado pagaría USD 87,20 millones adicionales en 2027 (USD 61,80 M por el décimo tercero y USD 25,40 M por el décimo cuarto). Entre 2027 y 2030 el costo acumulado es USD 374,71 millones.",
    detalle: "<p>Se calcula aplicando la tasa patronal del sector público (9,15 %) a la masa salarial de los décimos de las entidades del PGE, que representan el 81,70 % de la masa salarial pública de 2025 (USD 7.338,65 M de USD 8.982,10 M).</p><p>Por cada USD 100 de décimos del sector público, el PGE paga unos USD 7,48 adicionales.</p><table><tr><th>Período</th><th>Costo acumulado</th></tr><tr><td>2027–2030</td><td>USD 374,71 M</td></tr><tr><td>2027–2035</td><td>USD 947,07 M</td></tr><tr><td>2027–2064</td><td>USD 6.195,25 M (nominal)</td></tr></table>",
    cifras: ["2027: USD 87,20 M", "2030: USD 100,27 M", "2040: USD 148,92 M"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.5, tablas 3.9, 3.11 y 3.12 (págs. 23–31)",
    critica: true
  },
  {
    id: "pge-02",
    tema: "Impacto en empleadores y Estado",
    estudios: ["REF2026"],
    pregunta: "¿Cuánto aportará el sector público en total por los décimos?",
    corta: "En 2027, el sector público (aportes personales y patronales) aportaría USD 240,28 millones: USD 170,29 M por el décimo tercero y USD 69,99 M por el décimo cuarto. Sube a USD 276,31 M en 2030 y USD 410,37 M en 2040.",
    detalle: "<p>Ese valor incluye la parte del servidor público (11,45 %) y la del Estado empleador (9,15 %). Solo la parte patronal de las entidades del PGE (USD 87,20 M en 2027) es gasto fiscal adicional.</p>",
    cifras: ["2027: USD 240,28 M", "2030: USD 276,31 M", "2064: USD 602,73 M"],
    fuente: "Informe IESS-DAIE-2026-INF-35, tabla 3.10 (pág. 29)"
  },
  {
    id: "pge-03",
    tema: "Impacto en empleadores y Estado",
    estudios: ["REF2026"],
    pregunta: "¿El costo de USD 87 millones es el impacto fiscal total de la reforma?",
    corta: "No. Es solo el gasto adicional del Estado como empleador. El informe aclara que no es una cuantificación integral del impacto fiscal: no incluye, por ejemplo, efectos sobre la contribución estatal para pensiones.",
    detalle: "<p>Debe distinguirse el rol del Estado como <b>empleador</b> (aportes patronales) de su rol como <b>contribuyente</b> al financiamiento de pensiones (40 %). La estimación cubre solo el primero.</p>",
    cifras: [],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.5.3 (págs. 31–32)"
  },
  {
    id: "pge-04",
    tema: "Impacto en empleadores y Estado",
    estudios: ["RESP-AN"],
    pregunta: "¿Cuánto más le cuesta a una empresa privada por cada trabajador?",
    corta: "La empresa paga el 11,15 % de los décimos. Para un trabajador con décimos de USD 500 cada uno, son USD 111,50 al año (unos USD 9,29 al mes).",
    detalle: "<p>Es un costo laboral adicional que puede ser un argumento de los gremios. La respuesta es que se aplica la misma tasa vigente, sin crear una nueva, y que sin la reforma el último año con reserva positiva del IVM es 2029.</p>",
    cifras: ["Patronal privado: 11,15 %", "Ejemplo: USD 111,50/año"],
    fuente: "Hoja de cálculo «Valores aporte»",
    critica: true
  },

  // ───────────────────────── PENSIONES Y METODOLOGÍA ─────────────────────────
  {
    id: "met-01",
    tema: "Pensiones y metodología de cálculo",
    estudios: ["REF2026"],
    pregunta: "¿Qué es la metodología «12/12» y por qué se recomienda mantenerla?",
    corta: "La base de cálculo de la pensión se obtiene sumando los doce sueldos ordinarios del año y dividiendo para doce. Se recomienda mantenerla porque la reforma es una medida de liquidez y cambiarla tendría un efecto pequeño en el gasto: −0,08 % en 2027 y −1,6 % acumulado.",
    detalle: "<p>El IESS comparó la metodología vigente con la alternativa de las reformas integral y urgente (incluir los décimos en la base y dividir para 14):</p><ul><li>Variación del gasto en 2027: −0,08 %.</li><li>Primera década: menos del 1 %.</li><li>Gasto acumulado: USD 1.510.800 M (vigente) frente a USD 1.486.200 M (alternativa), −1,6 %.</li></ul><p>Por su poco efecto en el corto y mediano plazo, se mantiene 12/12 y el informe no da por hecho ningún ahorro (criterio de prudencia).</p>",
    cifras: ["2027: −0,08 %", "Acumulado: −1,6 %"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.6.3, tabla 3.14 (págs. 34–35)"
  },
  {
    id: "met-02",
    tema: "Pensiones y metodología de cálculo",
    estudios: ["REF2026", "RESP-AN"],
    pregunta: "La primera versión decía «dividir para 14». ¿Por qué cambió?",
    corta: "Por las observaciones de la Asamblea (Oficio AN-CDEP-2026-0056-O). El análisis complementario mostró que dividir para 14 casi no reduce el gasto en el corto plazo, así que se recomienda mantener 12/12. Los resultados financieros no cambian porque ya se habían calculado con el gasto vigente.",
    detalle: "<p>Las tablas de gasto del informe (3.2, 3.4 y 3.16) ya usaban el gasto del escenario base: el valor presente de prestaciones es USD 355.501,89 M en ambos escenarios. Por eso el IESS <b>ratifica</b> los resultados sin recalcular.</p><p>En la hoja «Medidas», la «Opción 4» (20,60 % sin modificar la base de cálculo) da exactamente el mismo balance actuarial que la reforma: −USD 160.240,81 M.</p>",
    cifras: ["Balance actuarial: −USD 160.240,80 M en ambos casos"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.6 (págs. 32–38); hoja «Medidas»",
    critica: true
  },
  {
    id: "met-03",
    tema: "Pensiones y metodología de cálculo",
    estudios: ["REF2026"],
    pregunta: "¿Por qué el pasivo actuarial sube USD 694 millones con la reforma si las pensiones no cambian?",
    corta: "Porque sube el gasto administrativo asociado a los mayores ingresos. Las prestaciones no cambian.",
    detalle: "<p>Los gastos administrativos pasan de USD 3.439,55 M a USD 4.134,21 M (VP). El total de beneficios se mantiene en USD 355.501,89 M.</p>",
    cifras: ["Gasto administrativo: +USD 694,66 M"],
    fuente: "Informe IESS-DAIE-2026-INF-35, tablas 3.1 y 3.3; conclusiones (pág. 39)"
  },
  {
    id: "met-04",
    tema: "Pensiones y metodología de cálculo",
    estudios: ["REF2026"],
    pregunta: "¿Quién avaló los modelos actuariales?",
    corta: "Los modelos son los de la valuación actuarial con corte al 31-12-2024, aprobada por el actuario externo (Oficio O-CAN/CEC-1047/2026). El informe de reforma los actualiza con datos al 31-12-2025.",
    detalle: "<p>El informe está firmado por el Director Actuarial, de Investigación y Estadística del IESS, calificado por la Superintendencia de Bancos (Resolución SB-INJ-2024-1054).</p>",
    cifras: [],
    fuente: "Informe IESS-DAIE-2026-INF-35, secciones 3 y 3.6.1 y firma (págs. 9, 32 y 40)"
  },

  // ───────────────────────── BASE LEGAL Y CONTEXTO ─────────────────────────
  {
    id: "leg-01",
    tema: "Base legal y contexto",
    estudios: ["REF2026"],
    pregunta: "¿Cuál es la base constitucional y legal de la reforma?",
    corta: "La Constitución (art. 3 num. 1 y art. 34) establece la seguridad social como derecho irrenunciable y deber primordial del Estado, regido por principios como solidaridad, suficiencia y sostenibilidad. La Ley de Seguridad Social (arts. 1–4 y 233) exige que las prestaciones estén financiadas y respaldadas en estudios actuariales.",
    detalle: "<p>El artículo 4 de la Ley de Seguridad Social establece las fuentes de financiamiento y el 233 prohíbe crear o mejorar prestaciones sin financiamiento respaldado actuarialmente. La reforma fortalece las fuentes de financiamiento sin crear nuevas prestaciones.</p>",
    cifras: [],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 2.1 (pág. 8)"
  },
  {
    id: "leg-02",
    tema: "Base legal y contexto",
    estudios: ["REF2026"],
    pregunta: "¿Por qué se presenta esta medida con urgencia?",
    corta: "Porque las reformas integral y urgente requieren un trámite legislativo largo que no responde a la falta de liquidez. El Consejo Directivo del IESS pidió priorizar medidas que den liquidez inmediata y sean viables técnica, constitucional y legalmente.",
    detalle: "<p>Lo dispuso el Consejo Directivo (memorando IESS-PCD-2026-0480-M, 29-11-2026) para que el Presidente de la República ejerza su iniciativa legislativa. También se considera el riesgo económico por el Fenómeno de El Niño, que podría afectar el empleo formal y los aportes.</p>",
    cifras: [],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 2.1 (págs. 7–9)"
  },
  {
    id: "leg-03",
    tema: "Base legal y contexto",
    estudios: ["REF2026"],
    pregunta: "¿Qué tiene que ver el Fenómeno de El Niño con la reforma?",
    corta: "Es un riesgo que puede reducir el empleo formal y los aportes al IESS. La reforma funciona como medida de seguridad para sostener los ingresos ante esa posible caída.",
    detalle: "<p>El informe recuerda los efectos de la pandemia, la crisis eléctrica y el riesgo de El Niño sobre la actividad productiva, el empleo y los ingresos de hogares, empresas y Estado.</p>",
    cifras: [],
    fuente: "Informe IESS-DAIE-2026-INF-35, secciones 2.1, 2.2 y 4 (págs. 8–9 y 38)"
  },
  {
    id: "leg-04",
    tema: "Base legal y contexto",
    estudios: ["REF2026"],
    pregunta: "¿La reforma trata distinto a los afiliados públicos y privados?",
    corta: "No en el universo cubierto. La precisión normativa sobre afiliados del sector público y privado no modifica el universo contributivo de las proyecciones ni las condiciones de financiamiento. Lo único que cambia es el reparto entre aporte personal y patronal, igual que hoy.",
    detalle: "",
    cifras: [],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.6.6 (pág. 37)"
  },

  // ───────────────────────── PREGUNTAS CRÍTICAS ─────────────────────────
  {
    id: "crit-01",
    tema: "Preguntas críticas",
    estudios: ["REF2026"],
    pregunta: "¿No es esto un impuesto encubierto a los décimos de los trabajadores?",
    corta: "No es un impuesto: es un aporte a la seguridad social que va íntegramente al fondo que paga las pensiones, incluidas las décimas pensiones de los jubilados. No va a la caja fiscal y usa la misma tasa vigente del 20,60 %.",
    detalle: "<p>La medida amplía la base contributiva para salvaguardar la liquidez del fondo que garantiza las pensiones de los mismos afiliados. Sin ella, el último año con reserva positiva del IVM es 2029; con ella, 2031.</p>",
    cifras: ["100 % al IVM", "Último año con reserva positiva: 2029 sin reforma, 2031 con reforma"],
    fuente: "Informe IESS-DAIE-2026-INF-35, secciones 1 y 3.2",
    critica: true
  },
  {
    id: "crit-02",
    tema: "Preguntas críticas",
    estudios: ["REF2026"],
    pregunta: "Si la reforma solo da dos años, ¿para qué aprobarla?",
    corta: "Porque es un primer paso que da margen para discutir reformas de fondo sin que el fondo se quede sin reservas. Además, no solo aplaza dos años: mejora en USD 6.360 millones el balance capitalizado de 2032 y el déficit actuarial en USD 17.546 millones.",
    detalle: "<p>El propio informe reconoce que la reforma no resuelve por sí sola el desequilibrio estructural y que se necesitan reformas paramétricas y estructurales de mayor alcance.</p>",
    cifras: ["Mejora 2032: USD 6.360,26 M", "Déficit: −9,87 %"],
    fuente: "Informe IESS-DAIE-2026-INF-35, secciones 3.4.3 y 4 (págs. 22 y 39–40)",
    critica: true
  },
  {
    id: "crit-03",
    tema: "Preguntas críticas",
    estudios: ["REF2026", "RESP-AN"],
    pregunta: "¿Por qué los trabajadores deben pagar por la deuda que el Estado no ha pagado?",
    corta: "La deuda del Estado es real y está cuantificada: con sus rendimientos llega a USD 10.340 millones por el 40 % no pagado entre 2015 y 2018. Pero aunque se cobrara, no corrige el desequilibrio de largo plazo de USD 177.787 millones. Cobrar al Estado y fortalecer los aportes son medidas complementarias, no excluyentes.",
    detalle: "<p>Además, el Estado también paga más con la reforma: como empleador aporta USD 87,20 M adicionales en 2027. Y el estudio asume que el Estado cubre su 40 %, con un 2,71 % de no pago y un tope del 3 % del PIB.</p>",
    cifras: ["Deuda 40 % con rendimientos: USD 10.340,36 M", "Déficit actuarial: USD 177.786,98 M"],
    fuente: "Hoja «Causas del desfinanciamiento»; informe IESS-DAIE-2026-INF-35, secciones 3.1.1 y 3.5",
    critica: true
  },
  {
    id: "crit-04",
    tema: "Preguntas críticas",
    estudios: ["REF2026"],
    pregunta: "¿No sería mejor que el Estado aporte más en lugar de cargar a los trabajadores?",
    corta: "El estudio limita el aporte estatal al IVM al 3 % del PIB porque subirlo presionaría las finanzas públicas, que ya destinan cerca del 4,97 % del PIB a Educación y 3,78 % a Salud. El esfuerzo se reparte: trabajadores, empleadores y Estado como empleador.",
    detalle: "",
    cifras: ["Tope estatal: 3 % del PIB"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.1.1 (pág. 10)",
    critica: true
  },
  {
    id: "crit-05",
    tema: "Preguntas críticas",
    estudios: ["REF2026"],
    pregunta: "¿Esto no afectará el empleo formal en plena crisis?",
    corta: "Es un riesgo que se reconoce. Por eso se usa la misma tasa vigente en lugar de subirla, y la medida busca precisamente proteger el sistema ante una posible caída de aportes por El Niño. La alternativa de subir 2 puntos la tasa a todos los afiliados (Opción 3) da un resultado menor.",
    detalle: "<p>La Opción 3 (subir 2 % la prima IVM) reduce el déficit solo en 9,1 %, frente al 9,87 % de la reforma, con un aporte permanente en todos los sueldos mensuales.</p>",
    cifras: ["Opción 3: −9,1 % del déficit", "Reforma: −9,87 %"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 2.1; hoja «Medidas»",
    critica: true
  },
  {
    id: "crit-06",
    tema: "Preguntas críticas",
    estudios: ["REF2026"],
    pregunta: "¿Qué garantía hay de que el dinero no se use para otra cosa?",
    corta: "La propuesta establece que los recursos se destinan exclusivamente al financiamiento del Seguro IVM. La ley debe recogerlo de forma expresa; esa es la garantía.",
    detalle: "<p>Recomendación práctica: que el texto legal disponga una asignación exclusiva y un reporte periódico de los ingresos recaudados por los décimos.</p>",
    cifras: [],
    fuente: "Informe IESS-DAIE-2026-INF-35, secciones 1, 3.2 y 3.6.6",
    critica: true
  },
  {
    id: "crit-07",
    tema: "Preguntas críticas",
    estudios: ["REF2026"],
    pregunta: "¿Por qué confiar en proyecciones a 40 años?",
    corta: "Son la metodología estándar en seguridad social y la que exige la ley (art. 233). Usan hipótesis de la valuación con corte 2024 aprobada por el actuario externo, actualizadas a 2025. Lo más sólido son las cifras de corto plazo: balance corriente negativo desde 2026 y último año con reserva positiva en 2029.",
    detalle: "<p>La disponibilidad real de recursos también depende de la liquidez del portafolio, de la recuperación de lo que se debe al fondo y del cumplimiento de las fuentes de financiamiento.</p>",
    cifras: ["Horizonte: 2026–2064", "Tasa actuarial: 6,25 %"],
    fuente: "Informe IESS-DAIE-2026-INF-35, secciones 3 y 3.4.3",
    critica: true
  },
  {
    id: "crit-08",
    tema: "Preguntas críticas",
    estudios: ["REF2026"],
    pregunta: "¿Por qué se cobra más al trabajador si su pensión no va a mejorar? ¿No es injusto?",
    corta: "Porque el fondo que paga su pensión futura solo tiene reservas positivas hasta 2029. El aporte no mejora la pensión, pero protege que se pueda pagar. Además, los jubilados reciben décima tercera y cuarta pensión, cuyo aporte específico (0,5 %) cubrió solo el 17,6 % de su costo en 2025.",
    detalle: "<p>El principio de solidaridad (art. 34 de la Constitución) sostiene que los aportes de los activos financian las pensiones vigentes. Con la reforma, el aporte sobre los décimos de los activos junto con el 0,5 % cubriría el 95,1 % del costo de las décimas pensiones en 2027.</p>",
    cifras: ["Cobertura de décimas pensiones 2025: 17,6 %", "Con reforma (2027): 95,1 %"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.6; hoja «Cálculos»",
    critica: true
  },

  // ───────────────────────── ALTERNATIVAS ─────────────────────────
  {
    id: "alt-01",
    tema: "Alternativas y próximos pasos",
    estudios: ["RESP-AN"],
    pregunta: "¿Qué otras medidas se evaluaron y por qué se eligió esta?",
    corta: "Se evaluaron cinco opciones. Cobrar 9,15 % a las pensiones o recortarlas un 13 % reducen más el déficit, pero afectan directamente a los jubilados. Subir 2 % la prima a todos reduce menos (9,1 %). Gravar los décimos al 20,60 % reduce el déficit en 9,87 % sin tocar el cálculo de las pensiones.",
    detalle: "<table><tr><th>Medida</th><th>Déficit actuarial</th><th>Reducción</th><th>Cobertura</th><th>Último año con reserva positiva</th></tr><tr><td>Base (sin reforma)</td><td>−177.786,98</td><td>—</td><td>50,47 %</td><td>2029</td></tr><tr><td><b>Reforma: 20,60 % sobre los décimos (12/12)</b></td><td>−160.240,80</td><td>9,87 %</td><td>55,44 %</td><td>2031</td></tr><tr><td>Opción 1: prima de 9,15 % a las 14 pensiones</td><td>−149.083,99</td><td>16,1 %</td><td>58,6 %</td><td>2031</td></tr><tr><td>Opción 2: recortar 13 % las pensiones</td><td>−135.601,58</td><td>23,7 %</td><td>56,8 %</td><td>2031</td></tr><tr><td>Opción 3: subir 2 % la prima a todos</td><td>−161.669,52</td><td>9,1 %</td><td>55,0 %</td><td>2031</td></tr><tr><td>Opción 5: 11,06 % sobre los décimos y base /14</td><td>−168.261,03</td><td>5,4 %</td><td>53,2 %</td><td>2030</td></tr></table><p>Valores en millones de USD. La Opción 4 de la hoja (20,60 % sin cambiar la base de cálculo, es decir 12/12) coincide con la reforma recomendada.</p>",
    cifras: ["5 alternativas evaluadas", "Reforma: −9,87 % sin tocar pensiones"],
    fuente: "Hoja de cálculo «Medidas», hojas Opciones e Indicadores"
  },
  {
    id: "alt-02",
    tema: "Alternativas y próximos pasos",
    estudios: ["REF2026"],
    pregunta: "¿Qué pasa con las reformas «integral» y «urgente» de la valuación 2024?",
    corta: "Siguen siendo necesarias. La integral haría superavitario el fondo (+USD 12.399,40 M) con reserva positiva hasta 2064; la urgente (cinco medidas) deja un déficit de USD 29.092,22 M y su último año con reserva positiva es 2038. Esta reforma es un primer paso y no las reemplaza.",
    detalle: "<p>Ambas incluyen gravar los décimos, más cambios paramétricos y estructurales: más años para la base de cálculo, nuevos coeficientes de pensión y mecanismos de sostenibilidad demográfica. Los efectos de un paquete no son la suma de efectos individuales.</p>",
    cifras: ["Integral: +USD 12.399,40 M, superavitario", "Urgente: −USD 29.092,22 M, último año con reserva positiva 2038"],
    fuente: "Informe IESS-DAIE-2026-INF-35, sección 3.6.1, tabla 3.13 (pág. 33)"
  },
  {
    id: "alt-03",
    tema: "Alternativas y próximos pasos",
    estudios: ["REF2026"],
    pregunta: "¿Qué viene después de esta reforma?",
    corta: "Avanzar con reformas paramétricas y estructurales de mayor alcance, como las de la valuación 2024, para lograr un equilibrio entre ingresos y obligaciones. Esta medida da un margen de tiempo para discutirlas.",
    detalle: "<p>El informe señala que deben considerarse la capacidad contributiva de afiliados y empleadores, las obligaciones del Estado y la protección de los derechos de las generaciones actuales y futuras.</p>",
    cifras: [],
    fuente: "Informe IESS-DAIE-2026-INF-35, conclusiones (págs. 39–40)"
  },

  // ───────────────────────── RESPUESTAS OFICIALES A LA ASAMBLEA ─────────────────────────
  {
    id: "of-01",
    tema: "Diagnóstico del fondo",
    estudios: ["OFICIOS"],
    pregunta: "¿Desde cuándo el IVM es deficitario?",
    corta: "Desde al menos 2003. La valuación de ese año, revisada por Mercer, ya mostraba un déficit actuarial de USD 3.700 millones. No es un problema nuevo ni de un solo gobierno.",
    detalle: "<table><tr><th>Valuación con corte a</th><th>Balance actuarial</th></tr><tr><td>31-12-2003</td><td>−3.700,00</td></tr><tr><td>31-12-2010</td><td>−5.141,00</td></tr><tr><td>31-12-2018</td><td>−4.551,46</td></tr><tr><td>31-12-2020</td><td>−21.103,88</td></tr><tr><td>31-12-2022</td><td>−152.184,10</td></tr><tr><td>31-12-2024</td><td>−168.543,90</td></tr><tr><td>31-12-2025 (informe de reforma)</td><td>−177.786,98</td></tr></table><p>Millones de USD. Las diferencias no se explican solo por el paso del tiempo: también cambian los datos, las hipótesis, las metodologías y los horizontes de cada estudio.</p>",
    cifras: ["2003: −USD 3.700 M", "2024: −USD 168.543,90 M"],
    fuente: "Respuesta a memorando IESS-DG-2026-2935-M, numeral 8, tablas 6, 7 y 9",
    critica: true
  },
  {
    id: "of-02",
    tema: "Diagnóstico del fondo",
    estudios: ["OFICIOS"],
    pregunta: "¿Desde qué año los aportes no alcanzan para pagar las pensiones?",
    corta: "Desde 2016. Ese año los aportes personales y patronales (USD 1.511,30 M) no cubrieron el 60 % del gasto en pensiones que le corresponde al IESS (USD 1.977,60 M). Solo en 2019 alcanzaron, y desde 2020 vuelven a faltar cada año: USD 383,16 M en 2024.",
    detalle: "<table><tr><th>Año</th><th>Aportes</th><th>60 % del gasto</th><th>Diferencia</th></tr><tr><td>2016</td><td>1.511,30</td><td>1.977,60</td><td>−466,30</td></tr><tr><td>2017</td><td>1.871,25</td><td>2.201,76</td><td>−330,51</td></tr><tr><td>2018</td><td>2.232,07</td><td>2.356,69</td><td>−124,62</td></tr><tr><td>2019</td><td>2.790,05</td><td>2.532,13</td><td>+257,92</td></tr><tr><td>2020</td><td>2.466,06</td><td>2.729,44</td><td>−263,38</td></tr><tr><td>2021</td><td>2.827,10</td><td>2.902,82</td><td>−75,72</td></tr><tr><td>2022</td><td>3.072,90</td><td>3.110,16</td><td>−37,26</td></tr><tr><td>2023</td><td>3.252,45</td><td>3.456,16</td><td>−203,71</td></tr><tr><td>2024</td><td>3.349,58</td><td>3.732,74</td><td>−383,16</td></tr></table><p>Millones de USD. El otro 40 % del gasto en pensiones le corresponde al Estado.</p>",
    cifras: ["Primer año: 2016 (−USD 466,30 M)", "2024: −USD 383,16 M"],
    fuente: "Respuesta a memorando IESS-DG-2026-2935-M, numeral 8, tabla 2 (fuente: tabla 5.21 de la valuación IVM 2024)"
  },
  {
    id: "of-03",
    tema: "Diagnóstico del fondo",
    estudios: ["OFICIOS"],
    pregunta: "¿Qué factores explican el desequilibrio del IVM?",
    corta: "Hay factores financieros (el Estado no pagó su 40 % entre 2015 y 2018, retrasos de pago, desinversiones), normativos (bajas de tasas por las resoluciones C.D. 501 y 515, más beneficios sin financiamiento, eliminación del aporte de jubilados a las décimas pensiones), demográficos (menos nacimientos y más años de vida) y actuariales (tasas de aportación insuficientes).",
    detalle: "<p>El dato demográfico más fuerte: la <b>tasa de soporte</b> baja de <b>4,31 afiliados por pensionista en 2024 a 1,11 en 2064</b>. Cada vez habrá menos personas aportando por cada jubilado.</p><p>La DAIE concluye que el desequilibrio no es reciente ni se debe a un único factor.</p>",
    cifras: ["Tasa de soporte 2024: 4,31", "Tasa de soporte 2064: 1,11"],
    fuente: "Respuesta a memorando IESS-DG-2026-2935-M, numeral 8, tabla 8"
  },
  {
    id: "of-04",
    tema: "Preguntas críticas",
    estudios: ["OFICIOS", "REF2026"],
    pregunta: "¿Por qué cada estudio da un último año con reserva positiva distinto?",
    corta: "Porque cada estudio usa datos de su fecha de corte y distintos escenarios. Sin reforma (escenario base), el último año con reserva positiva era 2026 en la valuación 2022, 2028 en la de 2024 y 2029 en el informe de reforma (datos a 2025). Con la reforma de los décimos pasa a 2031.",
    detalle: "<table><tr><th>Estudio</th><th>Último año positivo</th><th>Primer año negativo</th></tr><tr><td>Valuación 31-12-2022</td><td>2026 (1.710,77)</td><td>2027 (−140,20)</td></tr><tr><td>Valuación 31-12-2024</td><td>2028 (1.867,79)</td><td>2029 (−15,61)</td></tr><tr><td>Informe de reforma 31-12-2025</td><td>2029 (1.619,18)</td><td>2030 (−644,85)</td></tr></table><p>Millones de USD. Usar reservas (desinvertir) no es lo mismo que agotarlas: el fondo ya usa reservas desde 2015; el problema es cuando ya no alcanzan.</p><p><b>Sobre el año 2031:</b> aparece en tres contextos distintos: (1) el informe de reforma con la reforma de los décimos; (2) el escenario legal de la valuación 2024 (el Estado paga completo y a tiempo); y (3) el escenario legal de la valuación 2022, según la tabla 2.1 de la valuación 2024. Conviene decir siempre a qué estudio y escenario se refiere.</p>",
    cifras: ["Valuación 2022 (base): 2026", "Valuación 2024 (base): 2028", "Informe de reforma sin reforma: 2029", "Informe de reforma con reforma: 2031"],
    fuente: "Respuesta a memorando IESS-DG-2026-2935-M, numeral 8, tabla 5; informe IESS-DAIE-2026-INF-35, tabla 3.2",
    critica: true
  },
  {
    id: "of-05",
    tema: "La reforma de los décimos",
    estudios: ["OFICIOS"],
    pregunta: "¿Cuánto se recaudaría en 2027, separado por aporte personal y patronal, sector público y privado?",
    corta: "USD 802,75 millones en 2027: USD 391,58 M de aportes personales y USD 411,17 M de aportes patronales. El sector privado aporta USD 562,47 M y el público USD 240,28 M.",
    detalle: "<table><tr><th>Sector</th><th>Personal</th><th>Patronal</th><th>Total</th></tr><tr><td>Privado</td><td>258,03</td><td>304,44</td><td>562,47</td></tr><tr><td>Público</td><td>133,55</td><td>106,73</td><td>240,28</td></tr><tr><td><b>Total</b></td><td><b>391,58</b></td><td><b>411,17</b></td><td><b>802,75</b></td></tr></table><p>Proyección del sector privado por año (total): 2028: 593,77; 2029: 624,99; 2030: 656,32; 2031: 687,85; 2032: 719,46. Sector público: 2028: 251,99; 2029: 263,96; 2030: 276,31; 2031: 288,92; 2032: 301,78. Millones de USD.</p>",
    cifras: ["Total 2027: USD 802,75 M", "Personal: USD 391,58 M", "Patronal: USD 411,17 M"],
    fuente: "Respuesta a memorando IESS-DG-2026-3066-M, numeral 5.2; respuesta a IESS-DG-2026-2950-M, numeral 1"
  },
  {
    id: "of-06",
    tema: "La reforma de los décimos",
    estudios: ["OFICIOS"],
    pregunta: "¿El Seguro Social Campesino recibe algo de lo recaudado por los décimos?",
    corta: "No. Todo lo recaudado sobre los décimos va al IVM; no se aplica el 0,70 % del Seguro Social Campesino sobre estas remuneraciones. Esto no cambia las fuentes de financiamiento que el Campesino ya tiene.",
    detalle: "<p>El reparto definitivo dependerá del texto que apruebe la Asamblea.</p>",
    cifras: ["Destino: 100 % IVM", "SSC: sin cambios en su financiamiento actual"],
    fuente: "Respuesta a memorando IESS-DG-2026-2950-M, numeral 2",
    critica: true
  },
  {
    id: "of-07",
    tema: "Base legal y contexto",
    estudios: ["OFICIOS"],
    pregunta: "¿Qué leyes hay que reformar para aplicar la medida?",
    corta: "Según la Procuraduría General del IESS (memorando IESS-PG-2026-0535-M, 30-11-2026), hay que reformar el Código del Trabajo y la Ley de Seguridad Social.",
    detalle: "<p>Los documentos de sustento son el informe actuarial IESS-DAIE-2026-INF-35 (remitido con memorando IESS-DAIE-2026-0659-M) y ese pronunciamiento jurídico. Si la ley se aprueba, el Consejo Directivo del IESS deberá dictar la normativa de aplicación.</p>",
    cifras: [],
    fuente: "Respuesta a memorando IESS-DG-2026-2950-M, numerales 2 y 9"
  },
  {
    id: "of-08",
    tema: "Alternativas y próximos pasos",
    estudios: ["OFICIOS"],
    pregunta: "¿Qué pasaría si se exonera a los trabajadores de menores ingresos?",
    corta: "Se evaluaron dos variantes. A: no cobrar el aporte personal sobre el décimo cuarto. B: exonerar a quienes ganan hasta 2 SBU. Ambas mejoran la situación sin reforma, pero recaudan menos: el último año con reserva positiva sería 2030 en lugar de 2031.",
    detalle: "<table><tr><th>Año</th><th>Sin reforma</th><th>Reforma</th><th>Escenario A</th><th>Escenario B</th></tr><tr><td>2029</td><td>1.619,18</td><td>4.297,12</td><td>3.379,86</td><td>3.048,74</td></tr><tr><td>2030</td><td>−644,85</td><td>3.143,87</td><td>1.847,93</td><td>1.385,26</td></tr><tr><td>2031</td><td>−3.448,12</td><td>1.565,55</td><td>−149,73</td><td>−755,63</td></tr><tr><td>2032</td><td>−6.860,47</td><td>−500,21</td><td>−2.678,20</td><td>−3.439,74</td></tr></table><p>Balance capitalizado en millones de USD. En 2027 se dejaría de recaudar USD 271,64 M en el escenario A y USD 372,01 M en el B. En 2027, el escenario A beneficia a 2.852.153 afiliados y el B a 701.074.</p>",
    cifras: ["Menos recaudación 2027: A −271,64 M; B −372,01 M", "Último año con reserva positiva: 2030 (en lugar de 2031)"],
    fuente: "Respuesta a memorando IESS-DG-2026-2950-M, numeral 5, tablas 7, 8 y 9",
    critica: true
  },
  {
    id: "of-09",
    tema: "Impacto en trabajadores",
    estudios: ["OFICIOS"],
    pregunta: "¿Cuántos afiliados hay por rango de sueldo y cuánto aporta cada grupo?",
    corta: "La mayoría de afiliados gana poco: hasta 1 SBU hay 73.969 afiliados públicos y 923.941 privados. En el otro extremo, más de 5 SBU hay 42.548 públicos y 76.182 privados, que en 2027 aportarían USD 46,19 M y USD 110,51 M.",
    detalle: "<table><tr><th>Rango</th><th>Afiliados públicos</th><th>Afiliados privados</th><th>Aporte 2027 público</th><th>Aporte 2027 privado</th></tr><tr><td>Hasta 1 SBU</td><td>73.969</td><td>923.941</td><td>11,02</td><td>92,07</td></tr><tr><td>1 a 1,5 SBU</td><td>116.949</td><td>922.142</td><td>19,35</td><td>150,82</td></tr><tr><td>1,5 a 2 SBU</td><td>159.826</td><td>293.667</td><td>33,46</td><td>72,01</td></tr><tr><td>2 a 3 SBU</td><td>217.612</td><td>204.233</td><td>74,57</td><td>69,60</td></tr><tr><td>3 a 5 SBU</td><td>100.836</td><td>119.357</td><td>55,69</td><td>67,46</td></tr><tr><td>Más de 5 SBU</td><td>42.548</td><td>76.182</td><td>46,19</td><td>110,51</td></tr></table><p>Aportes en millones de USD (personal más patronal). Según la Procuraduría, la valoración del efecto sobre el ingreso disponible de los trabajadores y los costos de los empleadores corresponde a la Asamblea.</p>",
    cifras: ["Hasta 1 SBU: 73.969 públicos y 923.941 privados", "Más de 5 SBU: 42.548 públicos y 76.182 privados"],
    fuente: "Respuesta a memorando IESS-DG-2026-2950-M, numeral 4, tablas 4, 5 y 6"
  },
  {
    id: "of-10",
    tema: "Pensiones y metodología de cálculo",
    estudios: ["OFICIOS"],
    pregunta: "¿Cuánto cuestan la décima tercera y la décima cuarta pensión y a cuántas personas se pagan?",
    corta: "En 2025, el Seguro General Obligatorio pagó USD 467,80 M de décima tercera y USD 342,72 M de décima cuarta pensión, a 808.140 beneficiarios. En 2026 se proyectan USD 504,97 M de décima tercera y USD 371,53 M de décima cuarta para 855.004 beneficiarios.",
    detalle: "<table><tr><th>Régimen</th><th>Año</th><th>13.ª pensión</th><th>14.ª pensión</th><th>Beneficiarios</th></tr><tr><td>SGO</td><td>2024</td><td>433,37</td><td>316,15</td><td>763.844</td></tr><tr><td>SGO</td><td>2025</td><td>467,80</td><td>342,72</td><td>808.140</td></tr><tr><td>SGO</td><td>2026*</td><td>504,97</td><td>371,53</td><td>855.004</td></tr><tr><td>Riesgos del Trabajo</td><td>2025</td><td>3,90</td><td>3,95</td><td>13.585</td></tr></table><p>Millones de USD. *Proyectado. En el Seguro Social Campesino no aplica. Antes, los jubilados aportaban un 2,76 % para financiar estas pensiones; ese aporte se eliminó y se reemplazó por un 0,5 % (C.D. 609).</p>",
    cifras: ["2025: USD 810,52 M", "Beneficiarios 2025: 808.140"],
    fuente: "Respuesta a memorando IESS-DG-2026-2950-M, numeral 7, tablas 10 y 11; hoja «Cálculos», HISTÓRICO"
  },
  {
    id: "of-11",
    tema: "Pensiones y metodología de cálculo",
    estudios: ["OFICIOS"],
    pregunta: "¿Cómo se aplicaría a quienes no reciben décimos, a quienes aportan menos de 12 meses o a las personas del trabajo no remunerado del hogar?",
    corta: "Para quienes no reciben décimos o aportan menos de doce meses en un año, el Consejo Directivo del IESS fijará las reglas una vez aprobada la ley. La medida no se aplica al régimen del trabajo no remunerado del hogar.",
    detalle: "<p>El informe actuarial evalúa las obligaciones del fondo en conjunto; no simula pensiones individuales por nivel de sueldo.</p>",
    cifras: [],
    fuente: "Respuesta a memorando IESS-DG-2026-2950-M, numeral 6"
  },
  {
    id: "of-12",
    tema: "Preguntas críticas",
    estudios: ["OFICIOS"],
    pregunta: "¿Qué pasaría si el Estado pagara a tiempo su 40 % y su deuda? ¿Haría falta la reforma?",
    corta: "Aun así, el fondo seguiría siendo deficitario. En la valuación 2024, el escenario legal (pago completo y a tiempo del 40 % y amortización de la deuda entre 2027 y 2036) deja un déficit de USD 110.951,98 M, y su último año con reserva positiva es 2031.",
    detalle: "<table><tr><th>Escenario legal sin reforma (corte 2024)</th><th>Resultado</th></tr><tr><td>Balance corriente 2027</td><td>−517,62</td></tr><tr><td>Balance capitalizado 2027</td><td>4.734,97</td></tr><tr><td>Activo actuarial</td><td>233.378,33</td></tr><tr><td>Pasivo actuarial</td><td>344.330,31</td></tr><tr><td>Balance actuarial</td><td>−110.951,98</td></tr><tr><td>Último año con reserva positiva</td><td>2031</td></tr></table><p>Millones de USD. <b>Importante:</b> este escenario usa la valuación con corte 2024, no el corte 2025 del informe de reforma. No se evaluaron la reforma junto con el pago completo del Estado, ni la recuperación de la mora patronal. Hay que decirlo con transparencia si lo preguntan.</p>",
    cifras: ["Escenario legal: −USD 110.951,98 M", "Último año con reserva positiva: 2031"],
    fuente: "Respuesta a memorando IESS-DG-2026-3066-M, numerales 5.5 y 5.6",
    critica: true
  },
  {
    id: "of-13",
    tema: "Preguntas críticas",
    estudios: ["OFICIOS"],
    pregunta: "¿Por qué no se cobra primero la mora patronal en vez de gravar los décimos?",
    corta: "Hoy el IESS no tiene un estudio actuarial que compare, con las mismas hipótesis, el efecto de recuperar la mora patronal frente a gravar los décimos. Las dos medidas no se excluyen: cobrar la mora es una obligación permanente y los décimos son una fuente estable y recurrente.",
    detalle: "<p>No existen escenarios evaluados con recuperación efectiva de la mora, con o sin reforma. Si un asambleísta lo pide, la respuesta honesta es que es un análisis pendiente que la DAIE podría elaborar.</p>",
    cifras: [],
    fuente: "Respuesta a memorando IESS-DG-2026-2935-M, numeral 10; IESS-DG-2026-3066-M, numeral 5.6",
    critica: true
  },
  {
    id: "of-14",
    tema: "Pensiones y metodología de cálculo",
    estudios: ["OFICIOS"],
    pregunta: "¿Quién contrató al actuario externo que aprobó los estudios? ¿Cuánto le costó al IESS?",
    corta: "Para los estudios con corte 2022 y 2024, el actuario externo, PhD. Meitner Cadena Cepeda, fue elegido, contratado y pagado por el BID con una cooperación técnica no reembolsable (EC-T1492). El IESS no pagó nada. Los estudios con corte 2018 y 2020 sí fueron contratados por el IESS.",
    detalle: "<p>El BID entregó los resultados de la revisión externa con el Oficio O-CAN/CEC-1047/2026. Los términos de referencia y el contrato están en manos del BID, que es a quien deben pedirse.</p>",
    cifras: ["Costo para el IESS (cortes 2022 y 2024): USD 0"],
    fuente: "Respuesta a memorando IESS-DG-2026-2995-M, numerales 11 y 12",
    critica: true
  },
  {
    id: "of-15",
    tema: "Base legal y contexto",
    estudios: ["OFICIOS"],
    pregunta: "¿Las valuaciones actuariales están aprobadas? ¿Dónde se pueden consultar?",
    corta: "Sí. Las valuaciones del IVM con corte 2022 y 2024 fueron aprobadas por un actuario externo independiente y el Consejo Directivo las conoció y aprobó el 29 de noviembre de 2026. Están publicadas en iess.gob.ec/estudios-actuariales.",
    detalle: "<p>Así lo exigen los artículos 15 y 27, literal p), de la Ley de Seguridad Social: las aportaciones se basan en estudios actuariales independientes, y el Consejo Directivo conoce los balances actuariales aprobados por actuarios externos. Fue notificado con el memorando IESS-PCD-2026-0480-M.</p><p>Enlace: <a href=\"https://www.iess.gob.ec/estudios-actuariales/\" target=\"_blank\" rel=\"noopener\">https://www.iess.gob.ec/estudios-actuariales/</a></p>",
    cifras: [],
    fuente: "Respuestas a memorandos IESS-DG-2026-2935-M (numeral 6), 2950-M (numeral 8) y 3067-M"
  }
];
