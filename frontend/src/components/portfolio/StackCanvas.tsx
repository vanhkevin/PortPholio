import { useEffect, useLayoutEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import { TONES, applyTone, clearTone, type Theme } from './palette'
import type { StackScene } from './stackScene'

interface StackCanvasProps {
  images: string[]
}

// Fixed behind the page content. three.js is loaded after the text is on screen; without WebGL the
// page stays readable on its first colour.
export function StackCanvas({ images }: StackCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<StackScene | null>(null)
  const { resolvedTheme } = useTheme()
  const theme: Theme = resolvedTheme === 'light' ? 'light' : 'dark'
  const themeRef = useRef(theme)

  useLayoutEffect(() => {
    themeRef.current = theme
    if (sceneRef.current) sceneRef.current.setTheme(theme)
    else applyTone(TONES[theme].base)
  }, [theme])

  useLayoutEffect(() => clearTone, [])

  useEffect(() => {
    let isGone = false
    async function start() {
      const { createStackScene } = await import('./stackScene')
      const host = hostRef.current
      if (isGone || !host) return
      const sections = [...document.querySelectorAll<HTMLElement>('[data-scene]')]
      sceneRef.current = createStackScene({ host, sections, images, theme: themeRef.current })
    }
    start().catch((error: unknown) => console.warn('3D scene is not available', error))
    return () => {
      isGone = true
      sceneRef.current?.destroy()
      sceneRef.current = null
    }
  }, [images])

  return <div ref={hostRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
