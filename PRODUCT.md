# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Grupos de amigos que resuelven una apuesta, un turno o un reto en el momento, casi siempre desde el móvil y con la pantalla a la vista de todos. A la vez es una pieza de portafolio: quien la revisa evalúa el oficio de front-end, 3D y animación.

## Product Purpose
Lanzar una moneda y decidir **Cara** o **Sello** de forma justa y vistosa. El éxito es que el resultado se entienda al instante, que nadie dude de su imparcialidad y que el lanzamiento sea un pequeño momento compartido.

## Positioning
El resultado se decide antes de la animación con `crypto.getRandomValues` y la moneda 3D siempre aterriza mostrando exactamente esa cara: el espectáculo nunca contradice el resultado.

## Operating Context
Uso rápido y repetido en reuniones, juegos y decisiones del día a día. Una sola pantalla: escena con la moneda, resultado y botón de lanzar; un panel lateral para ajustes.

## Capabilities and Constraints
- Escena 3D (React Three Fiber) con giro, salto, sacudida de impacto y sonido; respeta `prefers-reduced-motion`.
- Tres diseños de moneda: Oro, Plata, Bronce.
- Modo reto: un texto para Cara y otro para Sello; no se puede lanzar sin completar ambos.
- Contador de lanzamientos e historial de los últimos 10.
- Persistencia en `localStorage`; botón para restablecer todo.
- Stack existente: React + TypeScript + Vite + Tailwind CSS 4, pnpm.
- Terminología: "Cara", "Sello", "Lanzar", "Modo reto".

## Brand Commitments
- Nombre: LANZA LA MONEDA.
- Logo: moneda dorada con un sol (`public/logo-lanza-la-moneda.png`).
- Estilo visual pedido por el autor: pixel art, conservando la animación existente (moneda 3D renderizada en píxeles).
- Todo el contenido y la documentación en español.

## Evidence on Hand
Sin testimonios, métricas ni prensa; no inventarlos. Sonido de impacto en `public/sounds/sonido-moneda.MP3`.

## Product Principles
1. El azar es honesto: lo que se muestra es lo que se decidió.
2. Un toque para lanzar; nada se interpone entre la persona y el botón.
3. El lanzamiento es el espectáculo; la interfaz lo acompaña.
4. Lo que la persona configura se recuerda.

## Accessibility & Inclusion
Respetar `prefers-reduced-motion`, navegación por teclado con foco visible, contraste AA y anuncio del resultado por lector de pantalla (`aria-live`).
