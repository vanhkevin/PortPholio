// Colours of the home page. They change with the scroll position, so the scene writes them on <html>;
// the navbar, the footer and the contact window follow because they use the same variables.
export type Theme = 'light' | 'dark'

export interface Tone {
  background: string
  foreground: string
  muted: string
}

type ToneName = 'base' | 'deep' | 'end'

const DARK_INK = { foreground: '#111111', muted: '#565656' }
const LIGHT_INK = { foreground: '#f2f2f2', muted: '#a8a8a8' }

export const TONES: Record<Theme, Record<ToneName, Tone>> = {
  dark: {
    base: { background: '#161616', ...LIGHT_INK },
    deep: { background: '#0c0c0c', ...LIGHT_INK },
    end: { background: '#e9e9e9', ...DARK_INK },
  },
  light: {
    base: { background: '#ececec', ...DARK_INK },
    deep: { background: '#f7f7f7', ...DARK_INK },
    end: { background: '#111111', ...LIGHT_INK },
  },
}

const VARIABLES = ['--background', '--foreground', '--muted-foreground', '--border'] as const

export function applyTone({ background, foreground, muted }: Tone) {
  const { style } = document.documentElement
  const values = [background, foreground, muted, `color-mix(in srgb, ${foreground} 18%, ${background})`]
  VARIABLES.forEach((name, i) => style.setProperty(name, values[i]))
}

export function clearTone() {
  VARIABLES.forEach((name) => document.documentElement.style.removeProperty(name))
}
