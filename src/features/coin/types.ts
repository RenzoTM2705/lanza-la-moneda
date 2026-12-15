import type { ThreeElements } from '@react-three/fiber'

export type CoinFace = 'cara' | 'sello'

export interface CoinMaterial {
    color: string
    edgeColor: string 
    metalness: number
    roughness: number
}

export interface CoinFaceSymbol {
    glyph: string
    accent: string
}

// Cuatro tonos por moneda para dibujarla en píxeles: brillo, cuerpo, sombra y grabado.
export interface CoinPixelPalette {
    light: string
    mid: string
    dark: string
    ink: string
}

export interface CoinPreset {
    id: string
    label: string
    material: CoinMaterial
    faceSymbols: Record<CoinFace, CoinFaceSymbol>
    pixel: CoinPixelPalette
}

export type GroupProps = ThreeElements['group']