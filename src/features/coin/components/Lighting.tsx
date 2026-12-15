// Luz ambiental suave y una luz direccional desde arriba a la izquierda:
// el material "toon" del canto la convierte en tres bandas de color, como en pixel art.
// Las caras usan material sin luz, así se leen igual desde cualquier ángulo.
export function Lighting() {
    return (
        <>
            <ambientLight intensity={0.45} />
            <directionalLight position={[-3, 6, 4]} intensity={0.75} />
        </>
    )
}
