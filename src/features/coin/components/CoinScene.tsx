import { useEffect, useLayoutEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MathUtils, type Group, type PerspectiveCamera } from 'three'
import { Lighting } from './Lighting'
import { Table } from './Table'
import { Coin } from './Coin'
import { CoinShadow } from './CoinShadow'
import { useCoinFlip } from '../hooks/useCoinFlip'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import type { CoinPreset, CoinFace } from '../types'

interface CoinSceneProps {
    preset: CoinPreset
    flipRequest: CoinFace | null
    onSettled: (face: CoinFace) => void
}

function SceneContent({ preset, flipRequest, onSettled }: CoinSceneProps) {
    const prefersReducedMotion = usePrefersReducedMotion()
    const { groupRef, flip, shakeState } = useCoinFlip(onSettled, prefersReducedMotion)
    const lastRequest = useRef<CoinFace | null>(null)

    const sceneGroupRef = useRef<Group>(null)

    useEffect(() => {
        if (flipRequest && flipRequest !== lastRequest.current) {
            lastRequest.current = flipRequest
            flip(flipRequest)
        }
        if (!flipRequest) {
            lastRequest.current = null
        }
    }, [flipRequest, flip])

    // Aplicamos la sacudida al grupo entero
    useFrame(() => {
        if (sceneGroupRef.current) {
            if (shakeState.current.time > 0) {
                const intensity = 0.1 * (shakeState.current.time / 0.2)
                sceneGroupRef.current.position.x = (Math.random() - 0.5) * intensity
                sceneGroupRef.current.position.y = (Math.random() - 0.5) * intensity
            } else {
                sceneGroupRef.current.position.set(0, 0, 0)
            }
        }
    })

    return (
        <group ref={sceneGroupRef}>
            <Lighting />
            <Table />
            <CoinShadow coinRef={groupRef} />
            <Coin preset={preset} ref={groupRef} />
        </group>
    )
}

// La moneda ocupa siempre la misma fracción del lado menor del lienzo.
const COIN_SCREEN_FRACTION = 0.5
const COIN_DIAMETER = 2

// Pixel art real: el lienzo se dibuja a baja resolución y el navegador lo amplía
// sin suavizar. Cada píxel de arte mide entre 3 y 6 píxeles de pantalla, así la
// moneda conserva unos 64 píxeles de diámetro en móvil y en escritorio.
const COIN_ART_PIXELS = 64

function PixelFit() {
    const get = useThree(s => s.get)
    const size = useThree(s => s.size)
    const setDpr = useThree(s => s.setDpr)

    useLayoutEffect(() => {
        const camera = get().camera as PerspectiveCamera
        const minSide = Math.min(size.width, size.height)
        const distance = camera.position.length()
        const visibleHeight = 2 * distance * Math.tan(MathUtils.degToRad(camera.fov / 2))
        const coinOnScreen = COIN_SCREEN_FRACTION * minSide

        camera.zoom = (coinOnScreen / size.height) * (visibleHeight / COIN_DIAMETER)
        camera.updateProjectionMatrix()

        const pixel = Math.min(6, Math.max(3, Math.round(coinOnScreen / COIN_ART_PIXELS)))
        setDpr(1 / pixel)
    }, [get, size, setDpr])

    return null
}

export function CoinScene({ preset, flipRequest, onSettled }: CoinSceneProps) {
    return (
        <Canvas
            className="pixel-canvas"
            dpr={0.25}
            flat
            // Cámara alta y lente cerrada: la moneda se ve casi circular.
            camera={{ position: [0, 6.2, 3.2], fov: 32, near: 0.1, far: 100 }}
            gl={{ antialias: false }}
            aria-hidden="true"
        >
            <PixelFit />
            <SceneContent
                preset={preset}
                flipRequest={flipRequest}
                onSettled={onSettled}
            />
        </Canvas>
    )
}