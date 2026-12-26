import { Fragment, useDeferredValue, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BookOpen, Bug, CalendarDays, ClipboardCheck, Clock, Crosshair, FileText, Languages, NotebookPen, PlayCircle, Search, SquareCode, SquareFunction, X, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { findInText, type SearchTerm } from '@/lib/searchQuery'
import { getNoteEntries, getSearchEntries, search, type SearchCourse, type SearchEntry, type SearchHit, type SearchKind, type SearchNote } from '@/lib/searchIndex'
import { InlineText } from '@/components/learn/InlineText'
import { ReferenceCard } from '@/components/roadmap/ReferenceCard'
import { TheoryCard } from '@/components/roadmap/TheoryCard'
import { getLang, tr, trNodes } from '@/lib/i18n'

const KIND_ICON: Record<SearchKind, LucideIcon> = {
  day: CalendarDays,
  lesson: BookOpen,
  section: FileText,
  exercise: SquareCode,
  mission: Crosshair,
  spot: Bug,
  visual: PlayCircle,
  test: ClipboardCheck,
  problem: SquareCode,
  task: CalendarDays,
  note: NotebookPen,
  word: Languages,
  ref: SquareFunction,
  theory: BookOpen,
}
const RECENT_KEY = 'roadmap:recent-searches'
const SUGGESTIONS =
  getLang() === 'vi'
    ? ['lỗi bảo mật thường gặp', 'tìm kiếm nhị phân', 'cân bằng tải', 'sorted', 'two sum', 'threat model']
    : ['common vulnerabilities', 'binary search', 'load balancing', 'sorted', 'two sum', 'threat model']

function readRecent(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string').slice(0, 5) : []
  } catch {
    return []
  }
}

function saveRecent(query: string) {
  try {
    const next = [query, ...readRecent().filter((q) => q !== query)].slice(0, 5)
    localStorage.setItem(RECENT_KEY, JSON.stringify(next))
  } catch {
    // Not remembering recent searches is fine.
  }
}

// Marks what was found: the words typed, or the synonym that matched.
function Marked({ text, terms }: { text: string; terms: SearchTerm[] }) {
  const shown = text.normalize('NFC')
  const parts: ReactNode[] = []
  let at = 0
  for (const [start, end] of findInText(shown, terms)) {
    parts.push(
      <Fragment key={at}>{shown.slice(at, start)}</Fragment>,
      <mark key={`m${start}`} className="rounded bg-amber-400/30 text-inherit">
        {shown.slice(start, end)}
      </mark>
    )
    at = end
  }
  return [...parts, <Fragment key="end">{shown.slice(at)}</Fragment>]
}

interface SearchDialogProps {
  isOpen: boolean
  courses: SearchCourse[]
  activeCourse: string
  notes: SearchNote[]
  onClose: () => void
  // `query` is the matching text of the result, so the page can jump to the first place it appears.
  onSelect: (entry: SearchEntry, query: string) => void
  // Typed in when the dialog opens (a knowledge notification for a word no lesson teaches yet).
  initialQuery?: string
}

// Search every study day of every course. Words, Python functions and theory cards answer right here;
// everything else is listed under its day and opens at the matching part.
export function SearchDialog({ isOpen, courses, activeCourse, notes, onClose, onSelect, initialQuery = '' }: SearchDialogProps) {
  const [query, setQuery] = useState('')
  const [course, setCourse] = useState<string | null>(null)
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const deferredQuery = useDeferredValue(query)
  const entries = useMemo(() => (isOpen ? [...getSearchEntries(courses), ...getNoteEntries(notes)] : []), [isOpen, courses, notes])
  const results = useMemo(() => search(entries, deferredQuery, { courses, activeCourse, course }), [entries, deferredQuery, courses, activeCourse, course])
  const flat = [...results.courses.flatMap((c) => c.days.flatMap((d) => d.hits)), ...results.notes]
  const isEmpty = flat.length === 0 && results.cards.length === 0
  const { terms } = results
  const recent = isOpen ? readRecent() : []

  useEffect(() => {
    if (!isOpen) return
    setQuery(initialQuery)
    setCourse(null)
    setCursor(0)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = setTimeout(() => inputRef.current?.focus(), 50)
    return () => {
      clearTimeout(timer)
      document.body.style.overflow = previous
    }
    // Only when the dialog opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  useEffect(() => {
    if (cursor > 0) listRef.current?.querySelector(`[data-index="${cursor}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [cursor])

  function update(next: string) {
    setQuery(next)
    setCursor(0)
    if (listRef.current) listRef.current.scrollTop = 0
  }

  function choose({ entry, find }: SearchHit) {
    if (query.trim()) saveRecent(query.trim())
    onSelect(entry, find)
    onClose()
  }

  function handleKeyDown(e: ReactKeyboardEvent) {
    if (e.key === 'Escape') return onClose()
    // Buttons inside the results keep their own Enter key.
    if (e.target !== inputRef.current) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCursor((c) => Math.max(0, Math.min(c + 1, flat.length - 1)))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCursor((c) => Math.max(c - 1, 0))
    } else if (e.key === 'Enter' && flat[cursor]) {
      e.preventDefault()
      choose(flat[cursor])
    }
  }

  const courseTitle = (id: string | null) => courses.find((c) => c.id === id)?.title ?? ''

  function renderHit(hit: SearchHit): ReactNode {
    const { entry, snippet } = hit
    const Icon = KIND_ICON[entry.kind]
    const index = flat.indexOf(hit)
    return (
      <button
        key={entry.id}
        type="button"
        data-index={index}
        onMouseMove={() => setCursor(index)}
        onClick={() => choose(hit)}
        className={cn('flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left transition-colors', index === cursor ? 'bg-foreground/[0.07]' : 'hover:bg-foreground/[0.04]')}
      >
        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium leading-snug">
            <Marked text={entry.title} terms={terms} />
          </span>
          <span className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">{snippet ? <Marked text={snippet} terms={terms} /> : entry.subtitle}</span>
        </span>
      </button>
    )
  }

  function renderCard(hit: SearchHit): ReactNode {
    const { entry } = hit
    const { card } = entry
    if (!card) return null
    const open = entry.action && (
      <button type="button" onClick={() => choose(hit)} className="mt-1.5 inline-flex max-w-full items-center gap-1 text-left text-xs font-semibold text-sky-700 hover:underline dark:text-sky-300">
        <span className="truncate">
          {entry.course ? `${courseTitle(entry.course)}${entry.day !== null ? tr(' · Day {0}', entry.day) : ''}` : tr('Open')}
          {entry.kind === 'word' && ` · ${entry.subtitle}`}
        </span>
        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
      </button>
    )
    if (card.kind === 'word') {
      return (
        <div key={entry.id} className="rounded-2xl border border-violet-500/25 bg-violet-500/[0.04] px-4 py-3">
          <p className="text-sm font-semibold">
            <Marked text={card.title} terms={terms} />
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            <InlineText text={card.en} />
          </p>
          <p className="mt-0.5 text-[13px] text-muted-foreground/80">
            <span className="font-medium">{tr('e.g.')}</span> <InlineText text={card.example} />
          </p>
          {open}
        </div>
      )
    }
    return (
      <div key={entry.id}>
        {card.kind === 'ref' ? <ReferenceCard item={card.item} /> : <TheoryCard reference={card.reference} isOpenByDefault={false} />}
        {open && <div className="px-4">{open}</div>}
      </div>
    )
  }

  const label = 'px-3 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground first:pt-1'

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[75] flex items-start justify-center bg-black/40 backdrop-blur-[2px] sm:px-4 sm:pt-[10vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            role="dialog"
            aria-label={tr('Search')}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onKeyDown={handleKeyDown}
            className="flex h-[100dvh] w-full flex-col overflow-hidden bg-background pt-[env(safe-area-inset-top)] shadow-2xl sm:h-auto sm:max-h-[78vh] sm:max-w-2xl sm:rounded-2xl sm:border sm:border-border sm:pt-0"
          >
            <div className="flex items-center gap-2 border-b border-border px-4">
              <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => update(e.target.value)}
                placeholder={tr('Search every day of every course…')}
                aria-label={tr('Search')}
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="search"
                className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
              />
              <button type="button" onClick={onClose} aria-label={tr('Close search')} className="rounded-lg p-1.5 text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            {courses.length > 1 && (
              <div className="flex shrink-0 gap-1.5 overflow-x-auto border-b border-border px-4 py-2 [scrollbar-width:none]">
                {[{ id: null, title: tr('All') }, ...courses].map((c) => (
                  <button
                    key={c.id ?? 'all'}
                    type="button"
                    aria-pressed={course === c.id}
                    // pointerdown: iOS drops the first click while the keyboard is open.
                    onPointerDown={(e) => {
                      e.preventDefault()
                      setCourse(c.id)
                      setCursor(0)
                    }}
                    onClick={(e) => {
                      if (e.detail === 0) setCourse(c.id)
                    }}
                    className={cn(
                      'shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                      course === c.id ? 'bg-foreground text-background' : 'bg-foreground/[0.06] text-muted-foreground hover:bg-foreground/[0.12]'
                    )}
                  >
                    {tr(c.title)}
                  </button>
                ))}
              </div>
            )}

            <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
              {query.trim() === '' ? (
                <div className="space-y-4 p-2">
                  {recent.length > 0 && (
                    <div>
                      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Recent')}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {recent.map((q) => (
                          <button key={q} type="button" onClick={() => update(q)} className="inline-flex items-center gap-1 rounded-full bg-foreground/[0.06] px-2.5 py-1 text-xs hover:bg-foreground/[0.12] transition-colors">
                            <Clock className="h-3 w-3" /> {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Try')}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {SUGGESTIONS.map((q) => (
                        <button key={q} type="button" onClick={() => update(q)} className="rounded-full border border-border px-2.5 py-1 text-xs hover:border-foreground/40 hover:bg-foreground/[0.04] transition-colors">
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{tr('Results show the day that teaches it. Opening one jumps to the place your words appear.')}</p>
                </div>
              ) : isEmpty ? (
                <p className="p-6 text-center text-sm text-muted-foreground">{tr('No results for “{0}”.', query)}</p>
              ) : (
                <>
                  {results.corrected && (
                    <p className="px-3 pb-2 pt-1 text-xs text-muted-foreground">{trNodes('Showing results for {0}', <strong className="font-semibold text-foreground">{results.corrected}</strong>)}</p>
                  )}
                  {results.cards.length > 0 && <div className="space-y-2 px-1 pb-1 pt-1">{results.cards.map(renderCard)}</div>}
                  {results.courses.map(({ course: c, days, dayCount }) => (
                    <section key={c.id}>
                      <p className={label}>{tr(c.title)}</p>
                      {days.map((d) => (
                        <div key={d.day ?? 'none'} className="mb-1">
                          <p className="px-3 pt-1.5 text-xs leading-snug">
                            {d.day !== null && <span className="mr-1.5 font-semibold text-emerald-700 dark:text-emerald-400">{tr('Day')}{' '}{d.day}</span>}
                            <span className="text-muted-foreground">{tr(d.title)}</span>
                          </p>
                          {d.hits.map(renderHit)}
                        </div>
                      ))}
                      {dayCount > days.length && (
                        <button type="button" onClick={() => setCourse(c.id)} className="mx-3 mb-1 text-xs font-semibold text-muted-foreground hover:text-foreground hover:underline">
                          {dayCount - days.length === 1 ? tr('{0} more day in {1}', 1, tr(c.title)) : tr('{0} more days in {1}', dayCount - days.length, tr(c.title))}
                        </button>
                      )}
                    </section>
                  ))}
                  {results.notes.length > 0 && (
                    <section>
                      <p className={label}>{tr('Notes')}</p>
                      {results.notes.map(renderHit)}
                    </section>
                  )}
                </>
              )}
            </div>

            <div className="hidden items-center gap-3 border-t border-border px-4 py-2 text-[11px] text-muted-foreground sm:flex">
              <span>{tr('↑↓ to choose')}</span>
              <span>{tr('Enter to open')}</span>
              <span>{tr('Esc to close')}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
