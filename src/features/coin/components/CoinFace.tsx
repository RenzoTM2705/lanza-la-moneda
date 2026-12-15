import type { Texture } from 'three'

interface CoinFaceProps {
    texture: Texture
    radius: number
    facing: 'front' | 'back'
    thickness: number
}

// Cara de la moneda: un disco con la textura pixelada (sol o rombo).
export function CoinFace({ texture, radius, facing, thickness }: CoinFaceProps) {
    const yOffset = facing === 'front' ? thickness / 2 + 0.002 : -(thickness / 2 + 0.002)
    const rotationX = facing === 'front' ? -Math.PI / 2 : Math.PI / 2

    return (
        <mesh position={[0, yOffset, 0]} rotation={[rotationX, 0, 0]}>
            <circleGeometry args={[radius, 40]} />
            <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
    )
}
