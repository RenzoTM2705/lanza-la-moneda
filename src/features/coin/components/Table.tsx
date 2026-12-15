import { useEffect, useMemo } from 'react'
import { createMantaTexture } from '../pixel/pixelArt'

// Manta tejida (aguayo) extendida sobre la mesa. La superficie está en y = 0:
// la moneda reposa justo encima, así que esa referencia no cambia.
export function Table() {
    const manta = useMemo(() => createMantaTexture(), [])
    useEffect(() => () => manta.texture.dispose(), [manta])

    return (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[manta.width, manta.depth]} />
            <meshBasicMaterial map={manta.texture} alphaTest={0.5} toneMapped={false} />
        </mesh>
    )
}
