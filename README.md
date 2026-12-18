# Preguntas y respuestas: reforma del IVM ante la Asamblea Nacional

Aplicación web estática (sin servidor ni compilación) con las posibles preguntas de la Asamblea Nacional sobre la reforma del Fondo del Seguro de Invalidez, Vejez y Muerte (IVM) del IESS, con respuestas sustentadas en los estudios actuariales y en las respuestas oficiales de la DAIE.

## Funciones

- **Buscador por tema** (arriba, visible en todas las pestañas): muestra las preguntas ordenadas por relevancia junto con las cifras, los gráficos y las fuentes relacionadas. Incluye temas frecuentes de un clic.
- **Preguntas**: búsqueda sin tildes, filtros por tema y fuente, marca de preguntas difíciles, respuesta corta de 30 segundos, detalle con tablas, cifras clave y fuente exacta. Botones para copiar la respuesta o el enlace directo (`#id`).
- **Cifras clave**: comparación de escenario base y reforma, con gráficos de reservas y déficit anual.
- **Modo ensayo**: preguntas al azar para practicar en voz alta antes de ver la respuesta.
- **Tablero de cifras**: índice con 5 secciones (resumen, reservas y déficit, balances por año 2026–2064 con tabla completa, financiamiento de las décimas pensiones con el aporte de 20,60 % y situación de cada seguro según las valuaciones 2024). Los gráficos muestran sus valores y la brecha entre ingresos y gastos.
- **Fuentes**: estudios cargados.
- **Imprimir**: genera un documento con todas las preguntas visibles abiertas.

## Fuentes cargadas

- Informe Actuarial IESS-DAIE-2026-INF-35, «Medidas para salvaguardar la liquidez del Fondo IVM» (diciembre 2026).
- Hojas de cálculo de respuesta a la Asamblea: Medidas, Causas del desfinanciamiento, Cálculos y Valores aporte.
- Respuestas a los memorandos IESS-DG-2026-2935-M, 2950-M, 2995-M, 3066-M y 3067-M.

- Valuaciones actuariales con corte al 31-12-2024 de IVM, Salud, Cesantía, Seguro Social Campesino, Riesgos del Trabajo y Desempleo (preguntas en `data/preguntas-2024.js`).

## Cómo agregar o editar preguntas

Todo el contenido está en `data/`:

| Archivo | Contenido |
|---|---|
| `data/preguntas.js` | Banco de preguntas. Cada entrada tiene `id`, `tema`, `estudios`, `pregunta`, `corta`, `detalle` (HTML), `cifras`, `fuente` y `critica`. |
| `data/estudios.js` | Catálogo de fuentes (`estado: "cargado"` o `"pendiente"`), temas y cifras del panel. |
| `data/series.js` | Series anuales de los balances corriente y capitalizado (tablas 3.2 y 3.4 del informe). |

Para agregar un estudio nuevo: añadirlo en `data/estudios.js` con un `id` y usar ese `id` en el campo `estudios` de sus preguntas.

## Ver en local

Abrir `index.html` en el navegador. Funciona sin conexión.

## Publicación

Se publica con GitHub Pages desde la rama `main`, carpeta raíz: https://bt7vrb2t8g-blip.github.io/preguntas-asamblea/
