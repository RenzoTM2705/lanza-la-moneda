---
name: Lanza la moneda
description: Una moneda en pixel art que cae sobre una manta tejida.
colors:
  noche: "#1b1440"
  noche-alta: "#2b2166"
  noche-baja: "#120c2c"
  tinta: "#120c2c"
  lana: "#f6ead2"
  lana-suave: "#c9bfe6"
  magenta: "#e0306f"
  naranja: "#f47a1f"
  maiz: "#ffcb3d"
  maiz-oscuro: "#c98d0c"
  verde: "#1fa06e"
typography:
  display:
    fontFamily: "Jersey 10, Pixelify Sans, ui-sans-serif, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
  result:
    fontFamily: "Jersey 10, Pixelify Sans, ui-sans-serif, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Jersey 10, Pixelify Sans, ui-sans-serif, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Pixelify Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0px"
spacing:
  px: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "36px"
components:
  button-primary:
    backgroundColor: "{colors.maiz}"
    textColor: "{colors.tinta}"
    typography: "{typography.display}"
    rounded: "{rounded.none}"
    padding: "6px 40px 8px"
  button-primary-disabled:
    backgroundColor: "#8f84b8"
    textColor: "{colors.noche-baja}"
  button-icon:
    backgroundColor: "{colors.noche-alta}"
    textColor: "{colors.lana}"
    size: "48px"
  button-icon-hover:
    backgroundColor: "{colors.magenta}"
  input:
    backgroundColor: "{colors.noche-baja}"
    textColor: "{colors.lana}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
  chip-cara:
    backgroundColor: "{colors.maiz}"
    textColor: "{colors.tinta}"
    size: "36px"
  chip-sello:
    backgroundColor: "{colors.verde}"
    textColor: "{colors.lana}"
    size: "36px"
---

# Design System: Lanza la moneda

## Overview

**Norte creativo: la manta tejida.** El pixel art de esta app nace del telar, no de la máquina recreativa: cada hilo de un aguayo es un píxel. La moneda cae sobre una manta extendida en la mesa y toda la interfaz está hecha del mismo material: fondo índigo con sarga, franjas de colores saturados con rombos escalonados y contornos de tinta sin difuminar.

La escena 3D se dibuja de verdad en píxeles (lienzo a baja resolución ampliado sin suavizado), así que la moneda conserva su animación completa: gira, salta, golpea la manta, sacude la escena y suena.

Rasgos clave:
- Píxeles nítidos en todo: lienzo, texturas, iconos, marcos y tipografía.
- Paleta de aguayo comprometida, sin grises neutros.
- Movimiento por pasos (`steps()`), como una animación de sprites; la moneda es la única pieza con movimiento continuo.

## Colors

Estrategia de paleta completa: el índigo es el suelo y cuatro colores de tejido hacen trabajos concretos.

- **Noche** es el fondo de la página, con una sarga diagonal (`/textures/tejido.svg`) un tono más clara.
- **Noche alta** pinta paneles y botones de icono; **noche baja** pinta campos y huecos hundidos.
- **Lana** es el texto principal; **lana suave** el secundario sobre índigo.
- **Maíz** es la acción y el resultado: botón LANZAR, texto "¡SALIÓ…!", títulos de sección.
- **Magenta** es el estado de alerta y el hover de los botones de icono; también abre y cierra las franjas.
- **Verde** marca lo activado (interruptor de retos) y los lanzamientos que salieron sello.
- **Naranja** vive solo en las franjas y en el relleno de los iconos.

**La regla del hilo.** Ningún color nuevo entra sin existir en la manta. Si hace falta un tono, se toma de la paleta de `pixelArt.ts` (`MANTA`), que comparte valores con `@theme`.

## Typography

- **Jersey 10** (títulos, resultado, botón LANZAR, títulos de sección): pixelada, alta y condensada; lleva una sombra dura de 4 px en tinta.
- **Pixelify Sans** (todo el texto de interfaz): pixelada y legible desde 15 px.
- Ambas se autoalojan en `public/fonts/` (subconjunto latino, que cubre el español).

**La regla del píxel entero.** Las ligaduras están desactivadas (`font-variant-ligatures: none`) porque la "fi" de Pixelify se dibuja rota, y el suavizado de fuentes está apagado.

## Layout

Una sola pantalla en columna: franja tejida superior, cabecera (título centrado, botón de ajustes a la derecha), escena 3D (56 % del alto, mínimo 340 px), resultado y LANZAR, franja tejida inferior. En móvil el título se alinea a la izquierda para caber en una línea. El ritmo de espaciado es múltiplo de 4 px, la unidad del píxel de arte.

El panel de configuración entra por la derecha (ancho máximo 384 px) con una franja tejida vertical en su borde.

## Elevation & Depth

No hay sombras difuminadas. La profundidad se construye con:
- **Marcos de píxel** (`.px-frame`): cuatro sombras sólidas de 4 px que dejan las esquinas escalonadas.
- **Canto de ficha** (`.px-button`): un borde inferior extra que desaparece al pulsar; el botón baja 4 px.
- **Sombra de la moneda** sobre la manta: un disco de tinta translúcido que se encoge cuando la moneda sube.

## Shapes

Todo es rectangular con esquinas escalonadas; no hay radios. La moneda es la única forma redonda y se dibuja con 40 segmentos para que su borde se lea en píxeles.

## Components

- **Botón LANZAR**: ficha de maíz con contorno y canto; deshabilitado pasa a lila apagado.
- **Botón de icono** (ajustes): cuadrado de 48 px en noche alta, hover magenta.
- **Interruptor de retos**: pista de 64 × 32 px; el bloque salta en dos pasos.
- **Selector de moneda**: tres fichas con una moneda pixelada en la paleta de cada preset; la activa en lana con marco de maíz.
- **Fichas de historial**: cuadrados de 36 px, sol en maíz (cara) o rombo en verde (sello), con texto solo para lectores de pantalla.
- **Iconos**: `PixelIcon` dibuja SVG desde mapas de 10 × 10 caracteres (`sol`, `rombo`, `ajustes`, `cerrar`, `moneda`).

## Do's and Don'ts

- Hazlo: dibuja cualquier icono o textura nueva píxel a píxel (mapa de caracteres o canvas con `NearestFilter`).
- Hazlo: usa `steps()` en las transiciones de interfaz y respeta `prefers-reduced-motion`.
- Hazlo: mantén la moneda entre 3 y 6 píxeles de pantalla por píxel de arte (`PixelFit`).
- No: sombras con desenfoque, degradados, cristal ni esquinas redondeadas.
- No: emojis o caracteres Unicode como iconos.
- No: tocar la lógica del lanzamiento para un cambio visual; el resultado se decide antes de la animación.
