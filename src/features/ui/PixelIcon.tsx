// Iconos dibujados píxel a píxel. Cada letra del mapa es un color de la paleta
// recibida; el punto es transparente.
const ICONS = {
    sol: [
        '...x..x...',
        '.x......x.',
        '....xx....',
        'x..xaax..x',
        '..xaaaax..',
        '..xaaaax..',
        'x..xaax..x',
        '....xx....',
        '.x......x.',
        '...x..x...',
    ],
    rombo: [
        '....xx....',
        '...xaax...',
        '..xa..ax..',
        '.xa.xx.ax.',
        'xa.xaax.ax',
        'xa.xaax.ax',
        '.xa.xx.ax.',
        '..xa..ax..',
        '...xaax...',
        '....xx....',
    ],
    ajustes: [
        '..........',
        '......aa..',
        'xxxxxxaaxx',
        '......aa..',
        '..........',
        '..........',
        '..aa......',
        'xxaaxxxxxx',
        '..aa......',
        '..........',
    ],
    cerrar: [
        'xx......xx',
        'xxx....xxx',
        '.xxx..xxx.',
        '..xxxxxx..',
        '...xxxx...',
        '...xxxx...',
        '..xxxxxx..',
        '.xxx..xxx.',
        'xxx....xxx',
        'xx......xx',
    ],
    moneda: [
        '...xxxx...',
        '.xxaaaaxx.',
        '.xabbaaax.',
        'xabaaaaadx',
        'xaaaaaaadx',
        'xaaaaaaadx',
        'xaaaaaaddx',
        '.xaaaaddx.',
        '.xxdddddx.',
        '...xxxx...',
    ],
} as const

export type PixelIconName = keyof typeof ICONS

interface PixelIconProps {
    name: PixelIconName
    size?: number
    /** Colores por letra del mapa: x (contorno), a (relleno), b (brillo), d (sombra). */
    colors?: Partial<Record<'x' | 'a' | 'b' | 'd', string>>
    className?: string
}

export function PixelIcon({ name, size = 20, colors = {}, className }: PixelIconProps) {
    const palette = { x: 'currentColor', a: 'currentColor', b: 'currentColor', d: 'currentColor', ...colors }
    const grid = ICONS[name]
    const rects: React.ReactNode[] = []
    grid.forEach((row, y) => {
        ;[...row].forEach((cell, x) => {
            if (cell === '.') return
            rects.push(
                <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={palette[cell as keyof typeof palette]} />,
            )
        })
    })

    return (
        <svg
            viewBox="0 0 10 10"
            width={size}
            height={size}
            shapeRendering="crispEdges"
            aria-hidden="true"
            className={className}
        >
            {rects}
        </svg>
    )
}
