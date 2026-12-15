import { useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group, Mesh } from 'three'
import { MANTA } from '../pixel/pixelArt'

interface CoinShadowProps {
    coinRef: RefObject<Group | null>
}

// Sombra de la moneda sobre la manta: se encoge cuando la moneda sube.
// Solo lee la posición; no interviene en la animación.
export function CoinShadow({ coinRef }: CoinShadowProps) {
    const meshRef = useRef<Mesh>(null)

    useFrame(() => {
        const coin = coinRef.current
        const shadow = meshRef.current
        if (!coin || !shadow) return
        const lift = Math.max(0, coin.position.y - 0.125)
        const scale = Math.max(0.55, 1 - lift * 0.3)
        shadow.scale.set(scale, scale, 1)
    })

    return (
        <mesh ref={meshRef} position={[0.12, 0.004, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.02, 20]} />
            <meshBasicMaterial color={MANTA.tinta} transparent opacity={0.55} toneMapped={false} />
        </mesh>
    )
}
