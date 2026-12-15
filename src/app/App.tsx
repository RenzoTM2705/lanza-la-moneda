import { useState } from 'react'
import { Title } from '../features/ui/Title'
import { PixelIcon } from '../features/ui/PixelIcon'
import { SettingsDrawer } from '../features/ui/SettingsDrawer'
import { CoinScene } from '../features/coin/components/CoinScene'
import { coinPresets, defaultCoinPreset } from '../features/coin/data/coinPresets'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { CoinFace } from '../features/coin/types'

export default function App() {
    const [result, setResult] = useState<CoinFace | null>(null)
    const [isFlipping, setIsFlipping] = useState(false)
    const [flipRequest, setFlipRequest] = useState<CoinFace | null>(null)
    const [isDrawerOpen, setIsDrawerOpen] = useState(false)

    // Persistencia de Moneda
    const [activePresetId, setActivePresetId] = useLocalStorage<string>('coin-preset-id', defaultCoinPreset.id)
    const activePreset = coinPresets.find(p => p.id === activePresetId) || defaultCoinPreset

    // Persistencia de Retos
    const [isChallengeMode, setIsChallengeMode] = useLocalStorage<boolean>('challenge-mode', false)
    const [challenges, setChallenges] = useLocalStorage<{ cara: string; sello: string }>('challenges', {
        cara: '',
        sello: ''
    })

    // Persistencia de Historial y Contador
    const [launchCount, setLaunchCount] = useLocalStorage<number>('launch-count', 0)
    const [history, setHistory] = useLocalStorage<CoinFace[]>('launch-history', [])

    const isChallengeValid = !isChallengeMode || (challenges.cara.trim() !== '' && challenges.sello.trim() !== '')
    const isLaunchDisabled = isFlipping || !isChallengeValid

    const handleLaunch = () => {
        if (isLaunchDisabled) return

        const array = new Uint32Array(1)
        crypto.getRandomValues(array)
        const face: CoinFace = array[0] % 2 === 0 ? 'cara' : 'sello'

        setResult(null)
        setIsFlipping(true)
        setFlipRequest(face)
    }

    const handleSettled = (face: CoinFace) => {
        setIsFlipping(false)
        setResult(face)
        setFlipRequest(null)

        // Actualizar contador e historial
        setLaunchCount(prev => prev + 1)
        setHistory(prev => [face, ...prev].slice(0, 10)) // Guardamos los últimos 10
    }

    const handleChallengeChange = (face: 'cara' | 'sello', value: string) => {
        setChallenges({ ...challenges, [face]: value })
    }

    const handleReset = () => {
        if (confirm('¿Estás seguro de que quieres restablecer todos los ajustes e historial?')) {
            setActivePresetId(defaultCoinPreset.id)
            setIsChallengeMode(false)
            setChallenges({ cara: '', sello: '' })
            setLaunchCount(0)
            setHistory([])
            setResult(null)
        }
    }

    return (
        <main className="relative flex min-h-dvh flex-col overflow-hidden">
            {/* Borde tejido superior */}
            <div className="franja w-full shrink-0" aria-hidden="true" />

            <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 pt-5 sm:px-8">
                <div className="hidden h-12 w-12 shrink-0 sm:block" aria-hidden="true" />
                <Title />
                <button
                    type="button"
                    onClick={() => setIsDrawerOpen(true)}
                    className="px-button flex h-12 w-12 shrink-0 items-center justify-center bg-noche-alta text-lana hover:bg-magenta"
                    style={{ ['--ledge' as string]: 'var(--color-tinta)' }}
                    aria-label="Abrir configuración"
                >
                    <PixelIcon name="ajustes" size={24} colors={{ a: 'var(--color-maiz)' }} />
                </button>
            </header>

            {/* La manta y la moneda */}
            <section className="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center">
                <div className="h-[56dvh] min-h-[340px] w-full">
                    <CoinScene
                        preset={activePreset}
                        flipRequest={flipRequest}
                        onSettled={handleSettled}
                    />
                </div>
            </section>

            {/* Resultado y lanzamiento */}
            <footer className="mx-auto flex w-full max-w-5xl flex-col items-center gap-5 px-5 pb-8 sm:px-8">
                <div className="flex min-h-[5.5rem] flex-col items-center justify-center gap-3 text-center" aria-live="polite">
                    {result ? (
                        <div key={launchCount} className="result-pop flex flex-col items-center gap-3">
                            <p className="flex items-center gap-3 font-display text-[3.25rem] leading-none text-maiz px-text-shadow sm:text-[4.25rem]">
                                <PixelIcon
                                    name={result === 'cara' ? 'sol' : 'rombo'}
                                    size={36}
                                    className="text-maiz"
                                    colors={{ a: 'var(--color-naranja)' }}
                                />
                                <span>¡SALIÓ {result.toUpperCase()}!</span>
                            </p>
                            {isChallengeMode && challenges[result] && (
                                <p className="px-frame max-w-md bg-lana px-4 py-1.5 text-lg text-tinta">
                                    {challenges[result]}
                                </p>
                            )}
                        </div>
                    ) : (
                        <p className="text-lg text-lana-suave sm:text-xl">
                            {isFlipping
                                ? 'La moneda está en el aire…'
                                : !isChallengeValid
                                    ? 'Escribe un reto para cara y otro para sello en Configuración.'
                                    : 'Pulsa Lanzar y deja que la suerte decida.'}
                        </p>
                    )}
                </div>

                <button
                    type="button"
                    onClick={handleLaunch}
                    disabled={isLaunchDisabled}
                    className="px-button min-w-56 bg-maiz px-10 pb-2 pt-1.5 font-display text-[2.5rem] leading-none tracking-[0.08em] text-tinta hover:bg-[#ffd966] disabled:cursor-not-allowed disabled:bg-[#8f84b8] disabled:text-noche-baja"
                    style={isLaunchDisabled ? { ['--ledge' as string]: '#5d548a' } : undefined}
                    title={!isChallengeValid ? 'Completa ambos retos para lanzar' : ''}
                >
                    {isFlipping ? 'GIRANDO…' : 'LANZAR'}
                </button>
            </footer>

            {/* Borde tejido inferior */}
            <div className="franja w-full shrink-0" aria-hidden="true" />

            <SettingsDrawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                activePreset={activePreset}
                onSelectPreset={(preset) => setActivePresetId(preset.id)}
                isChallengeMode={isChallengeMode}
                onToggleChallengeMode={() => setIsChallengeMode(!isChallengeMode)}
                challenges={challenges}
                onChallengeChange={handleChallengeChange}
                launchCount={launchCount}
                history={history}
                onReset={handleReset}
            />
        </main>
    )
}