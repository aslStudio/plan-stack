export const themes = ['light', 'dark'] as const
export const accentColors = ['violet', 'blue', 'orange', 'green', 'mono'] as const

export type Theme = (typeof themes)[number]
export type AccentColor = (typeof accentColors)[number]

export type Appearance = {
    theme: Theme
    accentColor: AccentColor
}

const themeStorageKey = 'planstask.theme'
const accentStorageKey = 'planstask.accentColor'

function isTheme(value: string | null): value is Theme {
    return themes.some((theme) => theme === value)
}

function isAccentColor(value: string | null): value is AccentColor {
    return accentColors.some((accent) => accent === value)
}

export function getAppearance(): Appearance {
    const theme = document.documentElement.dataset.theme ?? null
    const accent = document.documentElement.dataset.accent ?? null

    return {
        theme: isTheme(theme) ? theme : 'light',
        accentColor: isAccentColor(accent) ? accent : 'violet'
    }
}

export function setTheme(theme: Theme): void {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(themeStorageKey, theme)
}

export function setAccentColor(accentColor: AccentColor): void {
    document.documentElement.dataset.accent = accentColor
    localStorage.setItem(accentStorageKey, accentColor)
}

export function initializeAppearance(): void {
    const theme = localStorage.getItem(themeStorageKey)
    const accentColor = localStorage.getItem(accentStorageKey)

    document.documentElement.dataset.theme = isTheme(theme) ? theme : 'light'
    document.documentElement.dataset.accent = isAccentColor(accentColor) ? accentColor : 'violet'
}
