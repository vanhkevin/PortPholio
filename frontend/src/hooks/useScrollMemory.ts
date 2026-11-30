import { useEffect, useLayoutEffect, useRef } from 'react'
import { useNavigationType } from 'react-router-dom'

// Cards, code editors and diagrams get their height a little after they appear.
const SETTLE_MS = 700
const EVENTS = ['touchstart', 'wheel', 'keydown', 'mousedown'] as const

// The page has `scroll-behavior: smooth`, which would slide to the new place instead of being there.
export const jumpTo = (y: number) => window.scrollTo({ top: y, behavior: 'instant' })

// Puts the page at `y` before it is painted, and keeps it there while late content grows; any touch,
// wheel or key of the reader ends that.
function holdScroll(y: number): () => void {
  let isOver = false
  const stop = () => {
    isOver = true
    for (const event of EVENTS) window.removeEventListener(event, stop)
  }
  const started = performance.now()
  const step = () => {
    if (isOver) return
    if (Math.abs(window.scrollY - y) > 1) jumpTo(y)
    if (performance.now() - started < SETTLE_MS) requestAnimationFrame(step)
    else stop()
  }
  for (const event of EVENTS) window.addEventListener(event, stop, { passive: true })
  step()
  return stop
}

interface ScrollMemoryOptions {
  // Id of the open lesson, if any.
  lessonId: string | undefined
  // Path of the view behind it.
  viewPath: string
  tab: string
  // A part of the page is scrolled to instead (#section).
  hasHash: boolean
}

/*
  Where the page is scrolled to when the screen changes. Coming back from a lesson (or with the browser's
  Back) returns to the same place; a lesson or another tab starts at the top. The returned function asks
  for the top after the next change of view (another day opened from a map).
*/
export function useScrollMemory({ lessonId, viewPath, tab, hasHash }: ScrollMemoryOptions): () => void {
  const navigationType = useNavigationType()
  const positions = useRef(new Map<string, number>())
  const key = lessonId ? `lesson:${lessonId}` : viewPath
  const last = useRef({ key, tab, lessonId })
  const wantsTop = useRef(false)
  const release = useRef<(() => void) | null>(null)

  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    const onScroll = () => positions.current.set(last.current.key, window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.history.scrollRestoration = previous
      window.removeEventListener('scroll', onScroll)
      release.current?.()
    }
  }, [])

  useLayoutEffect(() => {
    const before = last.current
    if (before.key === key) return
    last.current = { key, tab, lessonId }
    const isTop = wantsTop.current
    wantsTop.current = false
    const isBack = navigationType === 'POP'
    const saved = positions.current.get(key) ?? 0
    let target: number | null = null
    if (lessonId) target = isBack ? saved : hasHash ? null : 0
    else if (hasHash) target = null
    else if (isTop) target = 0
    else if (before.lessonId || isBack) target = saved
    else if (before.tab !== tab) target = 0
    if (target === null) return
    release.current?.()
    // A fresh screen only jumps once: a search result may scroll to its match right after.
    release.current = target === 0 ? null : holdScroll(target)
    if (target === 0) jumpTo(0)
  }, [key, tab, lessonId, hasHash, navigationType])

  return () => {
    wantsTop.current = true
  }
}
