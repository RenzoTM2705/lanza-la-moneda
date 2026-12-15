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

<!-- impeccable:design-map -->
Name: Lanza la moneda
Colors: primary: maiz #ffcb3d; secondary: magenta #e0306f; tertiary: verde #1fa06e; neutral: noche #1b1440
Fonts: Jersey 10 (display, result, title); Pixelify Sans (body)
Type sizes: display 3.25rem, result 4.25rem, title 1.75rem, body 1.0625rem
Spacing: px 4px, sm 8px, md 16px, lg 24px, xl 36px
Radius: none 0px
Elevation:
- Marcos de píxel: .px-frame
- Canto de ficha: .px-button
- Sombra de la moneda sobre la manta: un disco de tinta translúcido que se encoge cuando la moneda sube.
Components (7): Botón LANZAR, Botón de icono, Interruptor de retos, Selector de moneda, Fichas de historial, Iconos, Campo de reto
Map: public/fonts/
Full: .impeccable/design-full.md (read a section when you need its detail)
