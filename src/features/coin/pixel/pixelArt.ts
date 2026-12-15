import {
    CanvasTexture,
    DataTexture,
    NearestFilter,
    RedFormat,
    RepeatWrapping,
    SRGBColorSpace,
} from 'three'
import type { CoinPixelPalette } from '../types'

// Paleta de la manta (aguayo). Son los mismos tonos que usa la interfaz.
export const MANTA = {
    magenta: '#e0306f',
    naranja: '#f47a1f',
    maiz: '#ffcb3d',
    verde: '#1fa06e',
    indigo: '#2b2166',
    lana: '#f6ead2',
    tinta: '#120c2c',
} as const

// Unidades de mundo por píxel de textura en la manta.
export const MANTA_TEXEL = 1 / 8

type Paint = (x: number, y: number, color: string) => void

function createCanvas(width: number, height: number) {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')!
    const paint: Paint = (x, y, color) => {
        ctx.fillStyle = color
        ctx.fillRect(x, y, 1, 1)
    }
    return { canvas, ctx, paint }
}

function toTexture(canvas: HTMLCanvasElement) {
    const texture = new CanvasTexture(canvas)
    texture.magFilter = NearestFilter
    texture.minFilter = NearestFilter
    texture.generateMipmaps = false
    texture.colorSpace = SRGBColorSpace
    return texture
}

// ---------------------------------------------------------------------------
// Caras de la moneda (32 × 32)
// ---------------------------------------------------------------------------

const FACE = 32
const C = (FACE - 1) / 2

function drawCoinBase(paint: Paint, p: CoinPixelPalette) {
    for (let y = 0; y < FACE; y++) {
        for (let x = 0; x < FACE; x++) {
            const d = Math.hypot(x - C, y - C)
            let color = p.mid
            if (d > 14) color = p.dark // borde exterior
            else if (d > 13) color = x + y < FACE - 1 ? p.light : p.dark // bisel
            else if (d > 11.4 && d <= 12.4) color = p.dark // anillo grabado
            paint(x, y, color)
        }
    }
    // Brillo en la esquina superior izquierda
    const glints: Array<[number, number]> = [[8, 6], [7, 7], [6, 8], [9, 6], [6, 9]]
    glints.forEach(([x, y]) => paint(x, y, p.light))
}

function drawSun(paint: Paint, p: CoinPixelPalette) {
    // Disco del sol
    for (let y = 0; y < FACE; y++) {
        for (let x = 0; x < FACE; x++) {
            const d = Math.hypot(x - C, y - C)
            if (d <= 4.9) paint(x, y, p.light)
            if (d > 4.9 && d <= 5.9) paint(x, y, p.ink)
        }
    }
    // Ocho rayos
    for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4
        for (let t = 7.4; t <= 10.2; t += 0.4) {
            paint(Math.round(C + Math.cos(a) * t), Math.round(C + Math.sin(a) * t), p.ink)
        }
    }
    // Cara: ojos y sonrisa (es la "cara" de la moneda)
    paint(13, 14, p.ink)
    paint(18, 14, p.ink)
    ;[[13, 17], [14, 18], [15, 18], [16, 18], [17, 18], [18, 17]].forEach(([x, y]) => paint(x, y, p.ink))
}

function drawStepDiamond(paint: Paint, p: CoinPixelPalette) {
    // Rombo escalonado de los tejidos andinos
    for (let y = 0; y < FACE; y++) {
        for (let x = 0; x < FACE; x++) {
            const m = Math.abs(x - C) + Math.abs(y - C)
            if (m >= 8.5 && m <= 9.5) paint(x, y, p.ink)
            else if (m >= 5.5 && m <= 6.5) paint(x, y, p.ink)
            else if (m < 2) paint(x, y, p.ink)
            else if (m < 5.5 && m > 2.5) paint(x, y, p.light)
        }
    }
    // Puntos en los cuatro vértices
    ;[[15, 4], [16, 4], [15, 27], [16, 27], [4, 15], [4, 16], [27, 15], [27, 16]].forEach(([x, y]) =>
        paint(x, y, p.ink),
    )
}

export function createFaceTexture(face: 'cara' | 'sello', palette: CoinPixelPalette) {
    const { canvas, paint } = createCanvas(FACE, FACE)
    drawCoinBase(paint, palette)
    if (face === 'cara') drawSun(paint, palette)
    else drawStepDiamond(paint, palette)
    return toTexture(canvas)
}

// Canto estriado: columnas claras y oscuras que se repiten alrededor del cilindro.
export function createEdgeTexture(palette: CoinPixelPalette) {
    const { canvas, paint } = createCanvas(4, 2)
    for (let y = 0; y < 2; y++) {
        paint(0, y, palette.mid)
        paint(1, y, palette.mid)
        paint(2, y, palette.dark)
        paint(3, y, palette.ink)
    }
    const texture = toTexture(canvas)
    texture.wrapS = RepeatWrapping
    texture.repeat.set(24, 1)
    return texture
}

// Sombreado por bandas (tres tonos) para que la luz también se vea en píxeles.
export function createToonGradient() {
    const texture = new DataTexture(new Uint8Array([110, 190, 255]), 3, 1, RedFormat)
    texture.magFilter = NearestFilter
    texture.minFilter = NearestFilter
    texture.generateMipmaps = false
    texture.needsUpdate = true
    return texture
}

// ---------------------------------------------------------------------------
// Manta tejida (aguayo)
// ---------------------------------------------------------------------------

type Band = { kind: 'solid'; color: string; rows: number } | { kind: 'rombos' | 'diagonal'; rows: number }

// Franjas desde el borde de la manta hacia el centro (la otra mitad es su reflejo).
const HALF_BANDS: Band[] = [
    { kind: 'solid', color: MANTA.verde, rows: 2 },
    { kind: 'solid', color: MANTA.magenta, rows: 2 },
    { kind: 'solid', color: MANTA.maiz, rows: 1 },
    { kind: 'diagonal', rows: 3 },
    { kind: 'solid', color: MANTA.magenta, rows: 1 },
    { kind: 'solid', color: MANTA.maiz, rows: 1 },
    { kind: 'rombos', rows: 9 },
    { kind: 'solid', color: MANTA.maiz, rows: 1 },
    { kind: 'solid', color: MANTA.lana, rows: 1 },
]
const CENTER_ROWS = 18 // campo índigo donde cae la moneda
const FRINGE = 3 // columnas de flecos a cada lado
const BODY_W = 56

function mantaRows(): Array<{ band: Band; row: number } | null> {
    const half: Array<{ band: Band; row: number }> = []
    HALF_BANDS.forEach(band => {
        for (let r = 0; r < band.rows; r++) half.push({ band, row: r })
    })
    const mirrored = [...half].reverse()
    return [...half, ...Array.from({ length: CENTER_ROWS }, () => null), ...mirrored]
}

export function createMantaTexture() {
    const rows = mantaRows()
    const width = BODY_W + FRINGE * 2
    const height = rows.length
    const { canvas, paint } = createCanvas(width, height)

    rows.forEach((entry, y) => {
        for (let bx = 0; bx < BODY_W; bx++) {
            const x = bx + FRINGE
            if (!entry) {
                // Campo central: índigo con pequeños puntos de lana
                const dot = (bx % 8 === 3 && y % 4 === 1) || (bx % 8 === 7 && y % 4 === 3)
                paint(x, y, dot ? MANTA.lana : MANTA.indigo)
                continue
            }
            const { band, row } = entry
            if (band.kind === 'solid') {
                paint(x, y, band.color)
            } else if (band.kind === 'diagonal') {
                paint(x, y, (bx + row) % 4 < 2 ? MANTA.magenta : MANTA.maiz)
            } else {
                const dx = Math.abs((bx % 10) - 4.5)
                const dy = Math.abs(row - 4)
                const m = Math.round(dx - 0.5) + dy
                let color: string = MANTA.naranja
                if (m === 4) color = MANTA.maiz
                else if (m === 3 || m === 2) color = MANTA.verde
                else if (m < 2) color = MANTA.magenta
                paint(x, y, color)
            }
        }
        // Flecos: hilos de lana en filas alternas, transparentes en el resto
        if (y % 2 === 0) {
            for (let f = 0; f < FRINGE; f++) {
                paint(f, y, MANTA.lana)
                paint(width - 1 - f, y, MANTA.lana)
            }
        }
    })

    return {
        texture: toTexture(canvas),
        width: width * MANTA_TEXEL,
        depth: height * MANTA_TEXEL,
    }
}
