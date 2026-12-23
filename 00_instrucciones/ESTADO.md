# ESTADO — BRUNO STUDIO

_Última actualización: 15/12/2026, 19:30._

## Figma: qcIuGRIji6UtolGicVYexx (plan Starter, en las drafts de Juan Manuel)

**Límite de Figma:** el plan Starter, con asiento de visualización, permite 20 llamadas al MCP de Figma por mes. Se agotaron el 15/12/2026. Para seguir hay que esperar a que se renueve el cupo, subir de plan, o armar lo que falta a mano siguiendo la spec.

### Hecho
- **Sistema**:
  - Colección de variables «Bruno», con 16 colores:
    - fondo: crema, blanco, arena
    - línea
    - texto: tinta, suave
    - marca: marrón, marrón oscuro, verde, amarillo, celeste, mejilla
    - suave: verde, amarillo, celeste, marrón
  - Colección «Bruno espacios»:
    - radios: tarjeta 32, bloque 48
    - espacios: s, m, l, xl
  - 9 estilos de texto `Bruno/…`: Display, Título, Subtítulo, Número, Número chico, Cuerpo, Cuerpo fuerte, Etiqueta, Pequeño. Usan Baloo 2 y Nunito.
- **Componentes** (página `🧩 Componentes`), con sus IDs:
  - Bruno/Cabeza 3:18
  - Bruno/Cuerpo entero 3:44
  - Íconos 3:48 a 3:88: Aventuras, Amigos, Cocinero, Aprendé, Profesiones, Inventor, Misterios, Sueños, Musical, Especiales
  - Chip 4:2 (Texto)
  - KPI 4:4 (Etiqueta, Valor, Nota)
  - Barra de progreso 4:10 (Indicador, Valor; se estira el ancho de «Relleno»)
  - Encabezado de bloque 4:16
  - Muestra de color 4:22
  - Tarjeta de categoría 4:26 (Título, Descripción, Ícono intercambiable)
  - Fila de métrica 4:35 (Métrica, Objetivo, Real, Diferencia, Estado)
- **Tablero** (página `🐻 Centro de operaciones`, wrapper 4:42), con portada celeste (4:43) y estos bloques:
  - **01 Identidad** (4:84):
    - el personaje y su personalidad;
    - público 3–8, formato 3D y tono;
    - paleta de 6 colores y las dos tipografías;
    - 3 propuestas: logotipo, isotipo con logotipo, y avatar;
    - dirección visual;
    - banner de YouTube a escala, con la zona segura;
    - cabecera del canal y celulares con TikTok e Instagram.
  - **02 Situación** (4:91): 4 KPI de partida, objetivo principal y secundario, rol de cada plataforma.
  - **03 Monetización** (4:98):
    - los 1.000 suscriptores como base común;
    - camino A, videos largos (4.000 h → 8.000 h desde el 01/02/2027), con su barra;
    - camino B, Shorts (10 M → 20 M; desde el 01/02/2027 hay que sostener 10 M cada 90 días para cobrar), con su barra;
    - línea de tiempo y 4 avisos: Shorts no suma horas, contenido para niños, nada repetitivo, revisión de YouTube.
  - **04 Producción** (4:105):
    - 3 formatos;
    - producción mensual: 150–300, 8, 4 y 462–912;
    - semana tipo de lunes a domingo y mes tipo en 4 semanas;
    - 5 herramientas: Higgsfield va marcada como opcional.
  - **05 Universo** (4:112):
    - 10 tarjetas de categoría con su ícono;
    - personajes secundarios, escenarios y recursos reutilizables;
    - la regla «historias siempre nuevas».

### Bloques 06 y 07: hechos en SVG para pegar
- `figma\\bruno-bloque-06-metas.svg` (1616×1474) y `figma\\bruno-bloque-07-rentabilidad.svg` (1616×1998). Al lado están sus vistas previas en PNG y el generador `generar_bloques_06_07.py`.
- Miden 1616 px de ancho, el ancho interno de cada bloque. Se pegan dentro del frame del bloque, debajo del encabezado: seleccionar el frame, arrastrar el SVG o pegar su código con Ctrl+V.
- Quedan textos (Baloo 2 y Nunito) y formas editables, pero **no** son componentes ni auto layout.
  - Cuando se renueve el cupo de Figma, se pueden rehacer con componentes: Fila de métrica 4:35, KPI 4:4 y Barra 4:10.
- Contenido:
  - **06:** las metas de los meses 1, 2 y 3 con sus barras; el objetivo a 90 días en 5 KPI; las notas; la tabla de resultados reales con 7 filas.
  - **07:** RPM de referencia; gráfico de barras doble con los valores del brief; los 5 niveles de ingreso con las vistas necesarias; finanzas del mes con la ganancia neta y el reparto 50/50; los 3 avisos.

### Falta
1. Pegar los dos SVG en los bloques 06 (4:119) y 07 (4:126) del Figma, si Juan Manuel no lo hizo.
3. **Revisión visual de los bloques 04 y 05:** se armaron, pero no se pudo sacar la captura por el límite. Hay que revisar que no haya texto cortado y que las tarjetas tengan la misma altura.
4. **Detalles menores:**
   - En el bloque 03, las barras muestran un relleno de unos 100 px aunque el avance real es 0; hay que llevar «Relleno» a 12 px.
   - En los bloques 01 y 02, igualar la altura de las tarjetas de cada fila: los hijos con `layoutSizingVertical = FILL`.

## Google Doc (15/12, 20:00)
- Versión editable para el socio: https://docs.google.com/document/d/1RDGo7R6eFON66K990tQLoBk1pB2W48g6bosuj7PGM5I/edit. Está en el Drive de moviojuanmanuel@gmail.com y todavía no está compartida.
- Trae los 7 bloques completos: portada con Bruno, paleta y tablas editables (calendarios, metas, resultados reales de los meses 1 a 3, niveles y finanzas con el reparto 50/50).
- Detalle pendiente: en el bloque 06, la fila de 5 KPI parte en dos líneas los números grandes («450–900», «900.000», «120.000»). Se arregla bajando esa letra a unos 18 pt; para hacerlo desde Claude hace falta el conector de Google Docs, que no estaba en el chat.

## Google Slides (15/12, 20:10)
- Presentación editable de 22 slides, en 16:9: https://docs.google.com/presentation/d/16wrwq2mkUz9hF9HDKW8WHw3mPPwHeMx7UjnqMnHMAi0/edit. Está en el Drive de Juan Manuel y todavía no está compartida.
- Recorrido:
  1. portada y mapa de los 7 bloques;
  2. 01, en 4 slides: Bruno, paleta y tipos, logos, redes;
  3. 02, en 2: partida y objetivos, plataformas;
  4. 03, en 2: caminos, y fechas con avisos;
  5. 04, en 3: formatos, semana y mes, herramientas;
  6. 05, en 2: 10 categorías, universo;
  7. 06, en 3: metas por mes, 90 días, tabla de resultados reales;
  8. 07, en 3: RPM con gráfico, niveles, finanzas 50/50;
  9. cierre con las reglas de oro.
- Lo arma `pptxgenjs` con el tema «Bruno Studio» (Baloo 2 y Nunito). Se subió con el conector de Drive, que lo convirtió a Google Slides, y se revisó exportado a PDF: la conversión salió fiel.
- **Detalle:** en el gráfico de la slide 19, Google perdió las etiquetas del eje y muestra 1 a 5 en vez de 100 mil, 500 mil, 1 M, 5 M y 10 M vistas. Los valores sí están. Se arregla editando el gráfico en Slides; desde Claude hace falta el conector de Google Slides.

