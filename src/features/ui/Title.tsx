import { PixelIcon } from './PixelIcon'

export function Title() {
    return (
        <h1 className="flex items-center gap-3 font-display whitespace-nowrap text-[2.25rem] leading-none tracking-[0.02em] text-lana px-text-shadow sm:text-[3.25rem] sm:tracking-[0.04em]">
            <PixelIcon name="sol" size={28} className="sun-twinkle hidden text-maiz sm:block" colors={{ a: 'var(--color-naranja)' }} />
            <span>LANZA LA MONEDA</span>
        </h1>
    )
}
