import { forwardRef, useEffect, useMemo } from 'react'
import type { Group } from 'three'
import { CoinFace } from './CoinFace'
import { createEdgeTexture, createFaceTexture, createToonGradient } from '../pixel/pixelArt'
import type { CoinPreset } from '../types'

interface CoinProps {
    preset: CoinPreset
    radius?: number
    thickness?: number
}

export const Coin = forwardRef<Group, CoinProps>(
    ({ preset, radius = 1, thickness = 0.25 }, ref) => {
        // Texturas pixeladas por diseño de moneda; se liberan al cambiar de moneda.
        const textures = useMemo(
            () => ({
                cara: createFaceTexture('cara', preset.pixel),
                sello: createFaceTexture('sello', preset.pixel),
                edge: createEdgeTexture(preset.pixel),
            }),
            [preset.pixel],
        )
        const gradient = useMemo(() => createToonGradient(), [])

        useEffect(
            () => () => {
                textures.cara.dispose()
                textures.sello.dispose()
                textures.edge.dispose()
            },
            [textures],
        )
        useEffect(() => () => gradient.dispose(), [gradient])

        return (
            <group ref={ref} position={[0, 0.125, 0]}>
                {/* Canto estriado con luz en tres bandas */}
                <mesh>
                    <cylinderGeometry args={[radius, radius, thickness, 40, 1, true]} />
                    <meshToonMaterial map={textures.edge} gradientMap={gradient} />
                </mesh>

                <CoinFace texture={textures.cara} radius={radius} facing="front" thickness={thickness} />
                <CoinFace texture={textures.sello} radius={radius} facing="back" thickness={thickness} />
            </group>
        )
    }
)
Coin.displayName = 'Coin'
