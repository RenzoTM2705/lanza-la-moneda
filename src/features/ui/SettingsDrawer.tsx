import { useEffect, useRef } from 'react'
import { coinPresets } from '../coin/data/coinPresets'
import type { CoinFace, CoinPreset } from '../coin/types'
import { PixelIcon } from './PixelIcon'

interface SettingsDrawerProps {
    isOpen: boolean
    onClose: () => void
    activePreset: CoinPreset
    onSelectPreset: (preset: CoinPreset) => void
    isChallengeMode: boolean
    onToggleChallengeMode: () => void
    challenges: { cara: string; sello: string }
    onChallengeChange: (face: 'cara' | 'sello', value: string) => void
    launchCount: number
    history: CoinFace[]
    onReset: () => void
}

const sectionTitle = 'font-display text-[1.75rem] leading-none text-maiz'
const inputClass =
    'px-frame w-full bg-noche-baja px-3 py-2.5 text-lana placeholder:text-lana-suave/70 focus:outline-none focus-visible:[--frame:var(--color-maiz)]'

export function SettingsDrawer({
    isOpen, onClose, activePreset, onSelectPreset, isChallengeMode, onToggleChallengeMode,
    challenges, onChallengeChange, launchCount, history, onReset,
}: SettingsDrawerProps) {
    const closeRef = useRef<HTMLButtonElement>(null)

    // Al abrir, el foco va al botón de cerrar; Escape cierra el panel.
    useEffect(() => {
        if (!isOpen) return
        closeRef.current?.focus()
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [isOpen, onClose])

    return (
        <>
            <div
                onClick={onClose}
                className={`drawer-backdrop fixed inset-0 z-40 bg-tinta/70 transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                aria-hidden="true"
            />

            <aside
                role="dialog"
                aria-modal="true"
                aria-labelledby="titulo-configuracion"
                inert={!isOpen}
                className={`drawer-panel fixed right-0 top-0 z-50 flex h-dvh w-full max-w-sm bg-noche-alta transition-transform duration-200 ease-[steps(5,end)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {/* Borde tejido del panel */}
                <div className="franja-vertical h-full shrink-0" aria-hidden="true" />

                <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-center justify-between gap-4 px-6 pb-4 pt-6">
                        <h2 id="titulo-configuracion" className="font-display text-[2.25rem] leading-none text-lana">
                            Configuración
                        </h2>
                        <button
                            ref={closeRef}
                            type="button"
                            onClick={onClose}
                            className="flex h-11 w-11 shrink-0 items-center justify-center text-lana-suave hover:text-magenta"
                            aria-label="Cerrar configuración"
                        >
                            <PixelIcon name="cerrar" size={18} />
                        </button>
                    </div>

                    <div className="flex-1 space-y-9 overflow-y-auto px-6 pb-8 pt-2">
                        {/* Diseño de moneda */}
                        <section className="space-y-4">
                            <h3 className={sectionTitle}>Diseño de moneda</h3>
                            <div className="grid grid-cols-3 gap-4 px-1">
                                {coinPresets.map(preset => {
                                    const selected = preset.id === activePreset.id
                                    return (
                                        <button
                                            key={preset.id}
                                            type="button"
                                            onClick={() => onSelectPreset(preset)}
                                            aria-pressed={selected}
                                            className={`px-frame flex flex-col items-center gap-2 px-2 pb-2.5 pt-3 text-[0.95rem] leading-tight ${selected
                                                ? 'bg-lana text-tinta [--frame:var(--color-maiz)]'
                                                : 'bg-noche-baja text-lana hover:[--frame:var(--color-lana-suave)]'}`}
                                        >
                                            <PixelIcon
                                                name="moneda"
                                                size={30}
                                                colors={{
                                                    x: preset.pixel.ink,
                                                    a: preset.pixel.mid,
                                                    b: preset.pixel.light,
                                                    d: preset.pixel.dark,
                                                }}
                                            />
                                            <span>{preset.label}</span>
                                        </button>
                                    )
                                })}
                            </div>
                        </section>

                        {/* Modo retos */}
                        <section className="space-y-4">
                            <div className="flex items-center justify-between gap-4">
                                <div className="space-y-1">
                                    <h3 className={sectionTitle}>Modo retos</h3>
                                    <p className="text-base text-lana-suave">Cada cara de la moneda trae su reto.</p>
                                </div>
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={isChallengeMode}
                                    aria-label="Alternar modo retos"
                                    onClick={onToggleChallengeMode}
                                    className={`px-frame relative h-8 w-16 shrink-0 ${isChallengeMode ? 'bg-verde' : 'bg-noche-baja'}`}
                                >
                                    <span
                                        className={`absolute top-1 h-6 w-6 transition-[left] duration-100 ease-[steps(2,end)] ${isChallengeMode ? 'left-9 bg-lana' : 'left-1 bg-lana-suave'}`}
                                    />
                                </button>
                            </div>

                            {isChallengeMode && (
                                <div className="space-y-4 px-1">
                                    <label className="block space-y-2">
                                        <span className="flex items-center gap-2 text-base text-lana">
                                            <PixelIcon name="sol" size={14} className="text-maiz" /> Si sale cara
                                        </span>
                                        <input
                                            id="challenge-cara"
                                            className={inputClass}
                                            value={challenges.cara}
                                            onChange={e => onChallengeChange('cara', e.target.value)}
                                            placeholder="Ej: Invitar la cena"
                                        />
                                    </label>
                                    <label className="block space-y-2">
                                        <span className="flex items-center gap-2 text-base text-lana">
                                            <PixelIcon name="rombo" size={14} className="text-maiz" /> Si sale sello
                                        </span>
                                        <input
                                            id="challenge-sello"
                                            className={inputClass}
                                            value={challenges.sello}
                                            onChange={e => onChallengeChange('sello', e.target.value)}
                                            placeholder="Ej: Lavar los platos"
                                        />
                                    </label>
                                </div>
                            )}
                        </section>

                        {/* Estadísticas */}
                        <section className="space-y-4">
                            <div className="flex items-end justify-between gap-4">
                                <h3 className={sectionTitle}>Estadísticas</h3>
                                <p className="text-base text-lana-suave">
                                    Total{' '}
                                    <span className="font-display text-[2rem] leading-none text-lana tabular-nums">{launchCount}</span>
                                </p>
                            </div>

                            <div className="space-y-2">
                                <p className="text-base text-lana-suave">Últimos lanzamientos</p>
                                {history.length === 0 ? (
                                    <p className="text-base text-lana-suave">Sin lanzamientos todavía.</p>
                                ) : (
                                    <ol className="flex flex-wrap gap-3 px-1 pt-1">
                                        {history.map((face, i) => (
                                            <li
                                                key={i}
                                                className={`px-frame flex h-9 w-9 items-center justify-center ${face === 'cara' ? 'bg-maiz text-tinta' : 'bg-verde text-lana'}`}
                                                title={face === 'cara' ? 'Cara' : 'Sello'}
                                            >
                                                <PixelIcon name={face === 'cara' ? 'sol' : 'rombo'} size={20} />
                                                <span className="sr-only">{face === 'cara' ? 'Cara' : 'Sello'}</span>
                                            </li>
                                        ))}
                                    </ol>
                                )}
                            </div>
                        </section>
                    </div>

                    <div className="px-6 pb-8 pt-2">
                        <button
                            type="button"
                            onClick={onReset}
                            className="px-frame w-full bg-noche-baja py-2.5 text-magenta [--frame:var(--color-magenta)] hover:bg-magenta hover:text-lana"
                        >
                            Restablecer todo
                        </button>
                    </div>
                </div>
            </aside>
        </>
    )
}
