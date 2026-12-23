# BITÁCORA — BRUNO STUDIO

## 2026-12-15 19:30 — arranque: el centro de operaciones en Figma
- Pedido: crear en Figma un dashboard de planificación para BRUNO con 7 bloques: identidad, situación, monetización, producción, universo, metas y rentabilidad. Tiene que ser visual e infantil, con números grandes y editable con componentes y auto layout. El brief completo está en `brief-original.md`.
- Se verificaron en el blog oficial de YouTube los umbrales de 2027 del brief, y están bien:
  - desde el 01/02/2027, 1.000 suscriptores y además 8.000 h en 365 días o 20 M de vistas de Shorts en 90 días;
  - para cobrar de Shorts hay que sostener 10 M de vistas cada 90 días.
- Se verificaron las cuentas del brief, y cierran:
  - 150–300 Shorts × 3 plataformas + 12 largos = 462–912 publicaciones;
  - 40.000 vistas × 4 min = 2.667 h por mes;
  - US$0,33 por 1.000 vistas: 100.000 vistas dan US$33.
- Se creó el archivo de Figma qcIuGRIji6UtolGicVYexx con:
  - las variables, los estilos de texto y los componentes;
  - a Bruno, dibujado en 2D como referencia para el 3D, con bufanda verde como rasgo fijo;
  - la portada y los bloques 01 a 05 completos.
- Se sumaron 4 avisos al bloque 03, que no estaban en el brief pero importan:
  - las horas de Shorts no cuentan para las horas de reproducción;
  - el contenido «creado para niños» no lleva anuncios personalizados ni comentarios;
  - YouTube no monetiza contenido repetitivo o producido en masa;
  - el ingreso al programa lo revisa YouTube.
- **Corte:** se agotó el cupo del MCP de Figma (plan Starter: 20 llamadas por mes). Los bloques 06 y 07 quedaron solo con el encabezado. La spec para terminarlos está en `spec-bloques-06-07.md`.

## 2026-12-15 19:45 — bloques 06 y 07 en SVG
- Juan Manuel eligió terminar los bloques que faltaban con SVG para pegar en Figma, porque el cupo del MCP se había agotado.
- Se generaron `figma\\bruno-bloque-06-metas.svg` y `figma\\bruno-bloque-07-rentabilidad.svg`, con el mismo sistema del archivo: colores de las variables, Baloo 2 y Nunito, tarjetas de radio 32 y a Bruno.
- Se revisaron con la vista previa en Chrome, usando las fuentes reales de fontsource.
- Cuentas de los niveles: objetivo ÷ 0,33 × 1.000 da ~303 mil, ~1,5 M, ~3 M, ~6,1 M y ~15,2 M vistas largas por mes.

## 2026-12-15 20:00 — versión en Google Docs
- Pedido: pasar el centro de operaciones a algo que pueda editar el amigo/socio; sugirió Docs.
- Se armó un HTML con los 7 bloques, con imágenes embebidas (portada y Bruno) y tablas en los colores de la marca. Se subió con el conector de Drive, que lo convirtió a Google Doc: https://docs.google.com/document/d/1RDGo7R6eFON66K990tQLoBk1pB2W48g6bosuj7PGM5I/edit.
- Se revisó la exportación a PDF: 10 páginas, todo entró bien. Lo único: los números de 24 pt se parten en la fila de 5 KPI del bloque 06.

## 2026-12-15 20:10 — versión en Google Slides
- Pedido: «hacelo en presentaciones, más fácil para entender el diseño».
- Se armó una presentación de 22 slides con `pptxgenjs`, siguiendo el estilo del Figma: crema, tarjetas redondeadas, Bruno y los íconos rasterizados desde los SVG. Pasó la validación y la QA visual en LibreOffice, con las fuentes reales.
- Se subió a Drive como Google Slides: https://docs.google.com/presentation/d/16wrwq2mkUz9hF9HDKW8WHw3mPPwHeMx7UjnqMnHMAi0/edit. El .pptx y el generador quedaron en `presentacion\`.

