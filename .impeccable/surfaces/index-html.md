---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["src/app/App.tsx"]
---

# Superficie: pantalla única de Lanza la moneda

- Alcance: rediseño completo (index.html, App, escena 3D, panel de ajustes, estilos).
- Modo: Experience. Audiencia y trabajo: ver PRODUCT.md.
- Restricciones: lógica, persistencia y animación (giro, salto, sacudida, sonido) intactas.

## Direction contract

THESIS: La moneda cae sobre una manta tejida en la que cada hilo es un píxel; el pixel art nace del telar, no de la máquina recreativa. Rechaza el arcade de neón sobre negro con Press Start 2P.

OWN-WORLD: Fondo índigo noche (#1b1440) con rombos escalonados tejidos; franjas de aguayo en magenta #e0306f, naranja #f47a1f, amarillo maíz #ffcb3d, verde #1fa06e y crema de lana #f6ead2. Marcos de 9 cortes con esquinas escalonadas, sin sombras difuminadas; botones como fichas tejidas que se hunden 4 px al pulsar. Tipos: Jersey 10 para títulos y resultado, Pixelify Sans para la interfaz.

STORY: La persona ve la moneda sobre la manta, pulsa LANZAR, la moneda gira y salta en píxeles, aterriza con golpe y sonido, y el resultado aparece en grande; en el panel ajusta la moneda, los retos y revisa el historial.

FIRST VIEWPORT: Cabecera con una franja de aguayo de borde a borde, título centrado y botón de ajustes a la derecha; la manta y la moneda ocupan el centro (~60 % del alto); debajo, el resultado y el botón LANZAR centrado, siempre visible sin desplazar en 375×667.

FORM: seed: none (pinned) — "usa un estilo pixelart si es posible, la animación debe permanecer"; moneda "3D pixelado".

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
