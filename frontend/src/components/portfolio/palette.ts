// Colours of the home page. They change with the scroll position, so the scene writes them on <html>;
// the navbar, the footer and the contact window follow because they use the same variables.
export type Theme = 'light' | 'dark'

export interface Tone {
  background: string
  foreground: string
  muted: string
}

type ToneName = 'base' | 'deep' | 'end'

const DARK_INK = { foreground: '#241a1c', muted: '#5f5053' }
const LIGHT_INK = { foreground: '#efe8e6', muted: '#b9abab' }

export const TONES: Record<Theme, Record<ToneName, Tone>> = {
  dark: {
    base: { background: '#241c1e', ...LIGHT_INK },
    deep: { background: '#1a1516', ...LIGHT_INK },
    end: { background: '#4b1b28', ...LIGHT_INK, muted: '#d3b9bc' },
  },
  light: {
    base: { background: '#f1e8e6', ...DARK_INK },
    deep: { background: '#f3efec', ...DARK_INK },
    end: { background: '#5a2030', ...LIGHT_INK, muted: '#dcc4c6' },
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
