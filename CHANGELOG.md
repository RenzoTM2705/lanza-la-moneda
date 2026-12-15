# Historial de cambios

## Rediseño pixel art — 2026-12-15

Rediseño visual completo de la aplicación. El objetivo (lanzar una moneda justa y vistosa), la lógica y la animación no cambian.

### Dirección visual

- Nuevo mundo visual: **la manta tejida**. El pixel art se inspira en los aguayos andinos (cada hilo es un píxel) en lugar del arcade de neón.
- Paleta de aguayo: índigo noche, lana, magenta, naranja, amarillo maíz y verde.
- Tipografías pixeladas autoalojadas: **Jersey 10** (títulos y resultado) y **Pixelify Sans** (interfaz). Se retira Space Grotesk y la carga desde Google Fonts.

### Escena 3D

- El lienzo se renderiza a baja resolución (cada píxel de arte mide de 3 a 6 px de pantalla) y se amplía sin suavizado (`image-rendering: pixelated`).
- La cámara se ajusta para que la moneda ocupe siempre la misma fracción de la pantalla, en móvil y escritorio.
- Moneda nueva: caras dibujadas píxel a píxel (un **sol con cara** para cara y un **rombo escalonado** para sello) y canto estriado con luz en tres bandas (material toon).
- Cada diseño (Oro Clásico, Plata, Bronce) tiene su paleta de cuatro tonos.
- La mesa de madera se reemplaza por una manta tejida con franjas, rombos y flecos.
- Nueva sombra de la moneda que se encoge cuando la moneda sube.
- La animación se conserva intacta: giro, salto, golpe, sacudida, sonido y respeto a `prefers-reduced-motion`.

### Interfaz

- Franjas de aguayo arriba y abajo de la pantalla y en el borde del panel.
- Botón LANZAR como ficha pixelada que se hunde al pulsar.
- Resultado grande con icono (sol o rombo) y entrada por pasos, anunciado a lectores de pantalla (`aria-live`).
- Mensaje de ayuda cuando aún no hay resultado o faltan los retos.
- Panel de configuración rediseñado: selector de monedas con iconos pixelados, interruptor pixel, campos con marco de píxel e historial con fichas de sol y rombo.
- Iconos dibujados píxel a píxel en SVG (se elimina el carácter ⚙).

### Accesibilidad y correcciones

- El panel cerrado queda `inert` (ya no se puede enfocar), se cierra con Escape y enfoca el botón de cerrar al abrirse.
- Rutas corregidas para producción: sonido (`/sounds/…`), favicon (`/logo-lanza-la-moneda.png`) y tipografías.
- Nuevo logo PNG del sol como favicon.
- Se elimina la dependencia `@react-three/drei` y el componente sin uso `CoinEdge`.

### Documentación

- `PRODUCT.md`: contexto de producto.
- `DESIGN.md` y `.impeccable/design.json`: sistema visual.
- `.impeccable/surfaces/index-html.md`: contrato de dirección de la pantalla.
