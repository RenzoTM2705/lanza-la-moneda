# LANZA LA MONEDA

Experiencia web interactiva para lanzar una moneda en pixel art. El resultado (Cara / Sello) se determina antes de la animación y la moneda siempre aterriza mostrando exactamente ese resultado. Incluye selección de diseños de moneda, modo retos, historial y persistencia local.

## Diseño

La moneda cae sobre una **manta tejida (aguayo)** donde cada hilo es un píxel. La escena 3D se renderiza a baja resolución y se amplía sin suavizado, así que conserva toda la animación (giro, salto, golpe, sacudida y sonido) con aspecto de pixel art.

- Sistema visual completo: [DESIGN.md](DESIGN.md).
- Contexto de producto: [PRODUCT.md](PRODUCT.md).
- Historial de cambios: [CHANGELOG.md](CHANGELOG.md).

## Stack

- React + TypeScript + Vite
- Three.js / React Three Fiber
- Tailwind CSS 4
- Tipografías pixeladas autoalojadas: Jersey 10 y Pixelify Sans

## Scripts

```bash
pnpm install
pnpm dev       # desarrollo
pnpm build     # build de producción (incluye tsc)
pnpm preview   # previsualizar build
pnpm lint      # ESLint
```

## Estructura

```
public/
  fonts/        tipografías pixeladas (woff2)
  sounds/       sonido de impacto
  textures/     franjas de aguayo y tejido de fondo (SVG píxel a píxel)
src/
  app/App.tsx                     pantalla única y estado
  features/coin/
    components/                   escena 3D: moneda, manta, sombra, luces
    pixel/pixelArt.ts             texturas pixeladas generadas en canvas
    hooks/useCoinFlip.ts          animación del lanzamiento
    data/coinPresets.ts           Oro Clásico, Plata y Bronce
  features/ui/                    título, panel de configuración, iconos pixel
  styles/global.css               tokens, tipografías y piezas del mundo tejido
```
