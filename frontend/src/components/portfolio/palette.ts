// Colours of the home page. They change with the scroll position, so the scene writes them on <html>;
// the navbar, the footer and the contact window follow because they use the same variables.
export type Theme = 'light' | 'dark'

export interface Tone {
  background: string
  foreground: string
  muted: string
}

type ToneName = 'base' | 'deep' | 'end'

const DARK_INK = { foreground: '#18221f', muted: '#475750' }
const LIGHT_INK = { foreground: '#e3e9e3', muted: '#a5b3ab' }

export const TONES: Record<Theme, Record<ToneName, Tone>> = {
  dark: {
    base: { background: '#1c2623', ...LIGHT_INK },
    deep: { background: '#141b19', ...LIGHT_INK },
    end: { background: '#a9bfb0', ...DARK_INK, muted: '#34443d' },
  },
  light: {
    base: { background: '#d7e1d9', ...DARK_INK },
    deep: { background: '#e9ece7', ...DARK_INK },
    end: { background: '#25332e', ...LIGHT_INK },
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
