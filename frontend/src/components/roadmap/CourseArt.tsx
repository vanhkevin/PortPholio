import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

const HOLE = 'fill-[var(--course-soft)]'
const SOLID = 'fill-[var(--course)] stroke-none'
const FAINT = 'opacity-40'

const AI_INPUTS = [70, 150, 230]
const AI_HIDDEN = [50, 117, 183, 250]

const ART: Record<string, ReactNode> = {
  cyber: (
    <>
      <path className={FAINT} d="M150 20 262 60v82c0 72-46 116-112 142C84 258 38 214 38 142V60z" />
      <path className={FAINT} d="M150 52l84 30v62c0 54-34 88-84 110-50-22-84-56-84-110V82z" />
      <path d="M150 84l56 20v42c0 37-22 60-56 77-34-17-56-40-56-77v-42z" />
      <path className={HOLE} d="M122 146h56v42h-56z" />
      <path d="M132 146v-13a18 18 0 0 1 36 0v13" />
      <circle className={SOLID} cx="150" cy="165" r="5" />
    </>
  ),
  systems: (
    <>
      <path className={FAINT} d="M150 62 62 146M150 62v84M150 62l88 84M62 146l44 88M150 146l-44 88M150 146l44 88M238 146l-44 88" />
      <rect className={HOLE} x="112" y="38" width="76" height="46" rx="10" />
      <circle className={SOLID} cx="128" cy="61" r="4" />
      <path d="M142 61h32" />
      {[62, 150, 238].map((x) => (
        <g key={x}>
          <circle className={HOLE} cx={x} cy="146" r="25" />
          <path d={`M${x - 10} 146h20`} />
        </g>
      ))}
      {[106, 194].map((x) => (
        <g key={x} className={HOLE}>
          <path d={`M${x - 30} 222v34c0 16 60 16 60 0v-34`} />
          <ellipse cx={x} cy="222" rx="30" ry="11" />
        </g>
      ))}
    </>
  ),
  python: (
    <>
      <path d="M92 80 40 150l52 70M208 80l52 70-52 70" />
      <path className={FAINT} d="M122 104h40M122 134h64M140 164h46M140 194h28" />
      <circle className={SOLID} cx="186" cy="194" r="5" />
    </>
  ),
  dsa: (
    <>
      <path className={FAINT} d="M150 52l66 76M84 128l-38 76M216 128l-34 76M216 128l38 76" />
      <path d="M150 52 84 128M84 128l34 76" />
      <g className={HOLE}>
        <circle cx="150" cy="52" r="23" />
        <circle cx="216" cy="128" r="21" />
        <circle cx="46" cy="204" r="18" />
        <circle cx="182" cy="204" r="18" />
        <circle cx="254" cy="204" r="18" />
      </g>
      <g className={SOLID}>
        <circle cx="150" cy="52" r="9" />
        <circle cx="84" cy="128" r="21" />
        <circle cx="118" cy="204" r="18" />
      </g>
    </>
  ),
  ai: (
    <>
      <g className={FAINT}>
        {AI_HIDDEN.map((y) => (
          <path key={y} d={`${AI_INPUTS.map((from) => `M58 ${from} 150 ${y}`).join('')}M150 ${y} 242 150`} />
        ))}
      </g>
      <g className={HOLE}>
        {AI_INPUTS.map((y) => (
          <circle key={y} cx="58" cy={y} r="16" />
        ))}
        {AI_HIDDEN.map((y) => (
          <circle key={y} cx="150" cy={y} r="16" />
        ))}
      </g>
      <path d="M74 144 135 122M165 122l57 21" />
      <circle className={SOLID} cx="150" cy="117" r="16" />
      <circle className={SOLID} cx="242" cy="150" r="22" />
    </>
  ),
}

// Private courses have no drawing of their own.
const DEFAULT_ART = (
  <>
    <path className={FAINT} d="M150 40 262 96 150 152 38 96z" />
    <path d="M38 150l112 56 112-56M38 204l112 56 112-56" />
    <circle className={SOLID} cx="150" cy="96" r="8" />
  </>
)

interface CourseArtProps {
  course: string
  className?: string
}

// The line drawing of a course, in its colour (`data-course` on a parent sets it).
export function CourseArt({ course, className }: CourseArtProps) {
  return (
    <svg viewBox="0 0 300 300" aria-hidden className={cn('fill-none stroke-[var(--course)] stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]', className)}>
      {ART[course] ?? DEFAULT_ART}
    </svg>
  )
}
