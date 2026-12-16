import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { CalendarClock, Check, CircleCheck, CircleDot, Circle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { tr } from '@/lib/i18n'

export type GraphStatus = 'done' | 'started' | 'new' | 'planned'

export interface GraphItem {
  id: string
  title: string
  detail: string
  status: GraphStatus
  // Missing = not written and not scheduled yet.
  onOpen?: () => void
}

export interface GraphBranch {
  id: string
  title: string
  // [done, total] lessons in the course.
  count?: [number, number]
  // Holds the next lesson to learn.
  isNext: boolean
  modules: Array<{ title: string; items: GraphItem[] }>
}

interface CourseGraphProps {
  branches: GraphBranch[]
}

// Courses as a map, top to bottom: each course is drawn below the ones it builds on.
const LAYERS = [['python'], ['dsa', 'networking'], ['mock', 'ai', 'os'], ['databases'], ['sd'], ['career']]
const LINKS: Array<[string, string]> = [
  ['python', 'dsa'],
  ['python', 'networking'],
  ['dsa', 'mock'],
  ['dsa', 'ai'],
  ['networking', 'os'],
  ['os', 'databases'],
  ['databases', 'sd'],
  ['sd', 'career'],
]

interface OpenState {
  course: string | null
  module: number | null
}

// The open branch survives leaving the page (opening a lesson and coming back) until the app reloads.
let savedOpen: OpenState = { course: null, module: null }

interface Edge {
  from: string
  to: string
}

const STATUS_ICON = {
  done: <CircleCheck className="h-3.5 w-3.5 text-emerald-500" />,
  started: <CircleDot className="h-3.5 w-3.5 text-violet-500" />,
  new: <Circle className="h-3.5 w-3.5 text-muted-foreground/60" />,
  planned: <CalendarClock className="h-3.5 w-3.5 text-muted-foreground/50" />,
} satisfies Record<GraphStatus, ReactNode>

const STATUS_CLASS = {
  done: 'border-emerald-500/50 bg-emerald-500/[0.06]',
  started: 'border-violet-500/50 bg-violet-500/[0.05]',
  new: 'border-border bg-background',
  planned: 'border-dashed border-border bg-background text-muted-foreground',
} satisfies Record<GraphStatus, string>

export function CourseGraph({ branches }: CourseGraphProps) {
  const [open, setOpen] = useState<OpenState>(savedOpen)
  const containerRef = useRef<HTMLDivElement>(null)
  const nodes = useRef(new Map<string, HTMLElement>())
  const [paths, setPaths] = useState<Array<{ d: string; isActive: boolean }>>([])
  const [size, setSize] = useState({ width: 0, height: 0 })

  const byId = new Map(branches.map((b) => [b.id, b]))
  const update = (next: OpenState) => {
    savedOpen = next
    setOpen(next)
  }
  const toggleCourse = (id: string) => update(open.course === id ? { course: null, module: null } : { course: id, module: null })
  const toggleModule = (index: number) => update({ ...open, module: open.module === index ? null : index })

  // Links that would run through the open branch's rows are hidden while it is open.
  const openLayer = LAYERS.findIndex((layer) => layer.includes(open.course ?? ''))
  const layerOf = (id: string) => LAYERS.findIndex((layer) => layer.includes(id))
  const edges: Edge[] = LINKS.filter(([from, to]) => openLayer < 0 || layerOf(from) > openLayer || layerOf(to) <= openLayer).map(([from, to]) => ({
    from: `c:${from}`,
    to: `c:${to}`,
  }))
  const rows: ReactNode[] = []
  LAYERS.forEach((layer, index) => {
    rows.push(
      <Row key={`layer-${index}`}>
        {layer.map((id) => {
          const branch = byId.get(id)
          return branch && <CourseNode key={id} branch={branch} isOpen={open.course === id} onToggle={() => toggleCourse(id)} nodeRef={register(`c:${id}`)} />
        })}
      </Row>
    )
    const branch = layer.includes(open.course ?? '') ? byId.get(open.course ?? '') : undefined
    if (!branch) return
    const parent = `c:${branch.id}`
    const showItems = (items: GraphItem[], from: string, key: string) => {
      items.forEach((item) => edges.push({ from, to: `i:${item.id}` }))
      rows.push(
        <Row key={key} isNew>
          {items.map((item) => (
            <ItemNode key={item.id} item={item} nodeRef={register(`i:${item.id}`)} />
          ))}
        </Row>
      )
    }
    if (branch.modules.length === 1) {
      showItems(branch.modules[0].items, parent, `items-${branch.id}`)
      return
    }
    branch.modules.forEach((_, i) => edges.push({ from: parent, to: `m:${branch.id}/${i}` }))
    rows.push(
      <Row key={`modules-${branch.id}`} isNew>
        {branch.modules.map((module, i) => {
          const lessons = module.items.filter((item) => item.status !== 'planned')
          const done = lessons.filter((item) => item.status === 'done').length
          return (
            <ModuleNode
              key={module.title}
              title={module.title}
              count={lessons.length > 0 ? [done, lessons.length] : undefined}
              total={module.items.length}
              isOpen={open.module === i}
              onToggle={() => toggleModule(i)}
              nodeRef={register(`m:${branch.id}/${i}`)}
            />
          )
        })}
      </Row>
    )
    const module = open.module === null ? undefined : branch.modules[open.module]
    if (module) showItems(module.items, `m:${branch.id}/${open.module}`, `items-${branch.id}-${open.module}`)
  })

  function register(id: string) {
    return (el: HTMLElement | null) => {
      if (el) nodes.current.set(id, el)
      else nodes.current.delete(id)
    }
  }

  const edgeKey = edges.map((e) => `${e.from}>${e.to}`).join('|')
  const measure = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const box = container.getBoundingClientRect()
    setSize({ width: box.width, height: box.height })
    const rectOf = (id: string) => nodes.current.get(id)?.getBoundingClientRect()
    // A branch's children can wrap onto several lines: the first line hangs from the parent,
    // each later node from the nearest node on the line above, so no link crosses a node.
    const links: Array<[string, string]> = []
    const children = new Map<string, string[]>()
    for (const key of edgeKey.split('|')) {
      const [from, to] = key.split('>')
      if (from.startsWith('c:') && to.startsWith('c:')) links.push([from, to])
      else children.set(from, [...(children.get(from) ?? []), to])
    }
    for (const [parent, ids] of children) {
      const lines: Array<Array<{ id: string; x: number }>> = []
      let lastTop = Number.NEGATIVE_INFINITY
      for (const id of ids) {
        const r = rectOf(id)
        if (!r) continue
        if (r.top - lastTop > 4) lines.push([])
        lastTop = r.top
        lines[lines.length - 1].push({ id, x: r.left + r.width / 2 })
      }
      lines.forEach((line, index) => {
        for (const node of line) {
          if (index === 0) {
            links.push([parent, node.id])
            continue
          }
          const above = lines[index - 1].reduce((best, n) => (Math.abs(n.x - node.x) < Math.abs(best.x - node.x) ? n : best))
          links.push([above.id, node.id])
        }
      })
    }
    const next: Array<{ d: string; isActive: boolean }> = []
    for (const [from, to] of links) {
      const a = rectOf(from)
      const b = rectOf(to)
      if (!a || !b) continue
      const x1 = a.left + a.width / 2 - box.left
      const y1 = a.bottom - box.top
      const x2 = b.left + b.width / 2 - box.left
      const y2 = b.top - box.top
      const mid = (y1 + y2) / 2
      next.push({ d: `M${x1} ${y1} C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`, isActive: !(from.startsWith('c:') && to.startsWith('c:')) })
    }
    setPaths(next)
  }, [edgeKey])

  useLayoutEffect(() => {
    measure()
    const container = containerRef.current
    if (!container) return
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [measure])

  return (
    <div ref={containerRef} className="relative flex flex-col gap-10 py-2">
      <svg className="pointer-events-none absolute inset-0" width={size.width} height={size.height} aria-hidden="true">
        {paths.map((p, i) => (
          <path
            key={i}
            d={p.d}
            fill="none"
            strokeWidth={p.isActive ? 1.5 : 1.25}
            className={p.isActive ? 'stroke-emerald-500/60' : 'stroke-foreground/25'}
          />
        ))}
      </svg>
      {rows}
    </div>
  )
}

function Row({ children, isNew }: { children: ReactNode; isNew?: boolean }) {
  return (
    <motion.div
      initial={isNew ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className={cn('relative flex flex-wrap justify-center', isNew ? 'gap-x-3 gap-y-6' : 'gap-3')}
    >
      {children}
    </motion.div>
  )
}

interface CourseNodeProps {
  branch: GraphBranch
  isOpen: boolean
  onToggle: () => void
  nodeRef: (el: HTMLElement | null) => void
}

function CourseNode({ branch, isOpen, onToggle, nodeRef }: CourseNodeProps) {
  const [done, total] = branch.count ?? [0, 0]
  const isComplete = total > 0 && done === total
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)
  return (
    <button
      ref={nodeRef}
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className={cn(
        'relative flex w-[calc((100%-1.5rem)/3)] max-w-44 flex-col rounded-xl border px-2.5 pb-2 pt-2.5 text-left transition-colors',
        isOpen ? 'border-foreground bg-foreground text-background' : 'border-border bg-card hover:border-foreground/40',
        branch.isNext && !isOpen && 'border-emerald-500/70'
      )}
    >
      {branch.isNext && (
        <span className="absolute -top-2 left-2 rounded-full bg-emerald-500 px-1.5 text-[9px] font-semibold uppercase leading-4 tracking-wider text-white">
          {tr('Next')}
        </span>
      )}
      <span className="text-[13px] font-semibold leading-tight">{branch.title}</span>
      {branch.count && (
        <span className="mt-2 flex items-center gap-1.5">
          <span className={cn('h-1 flex-1 overflow-hidden rounded-full', isOpen ? 'bg-background/20' : 'bg-foreground/10')}>
            <span className="block h-full rounded-full bg-emerald-500" style={{ width: `${percent}%` }} />
          </span>
          <span className={cn('flex items-center gap-0.5 font-mono text-[10px]', isOpen ? 'opacity-70' : 'text-muted-foreground', isComplete && 'text-emerald-500 opacity-100')}>
            {isComplete && <Check className="h-3 w-3" />}
            {done}/{total}
          </span>
        </span>
      )}
    </button>
  )
}

interface ModuleNodeProps {
  title: string
  count?: [number, number]
  total: number
  isOpen: boolean
  onToggle: () => void
  nodeRef: (el: HTMLElement | null) => void
}

function ModuleNode({ title, count, total, isOpen, onToggle, nodeRef }: ModuleNodeProps) {
  return (
    <button
      ref={nodeRef}
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className={cn(
        'flex w-[calc((100%-0.75rem)/2)] max-w-48 flex-col rounded-lg border px-2.5 py-2 text-left transition-colors',
        isOpen ? 'border-emerald-500 bg-emerald-500/10' : 'border-border bg-card hover:border-foreground/40'
      )}
    >
      <span className="text-xs font-semibold leading-snug line-clamp-2">{title}</span>
      <span className="mt-1 font-mono text-[10px] text-muted-foreground">
        {count ? tr('{0}/{1} lessons', count[0], count[1]) : total === 1 ? tr('{0} topic', 1) : tr('{0} topics', total)}
      </span>
    </button>
  )
}

function ItemNode({ item, nodeRef }: { item: GraphItem; nodeRef: (el: HTMLElement | null) => void }) {
  const className = cn('flex w-[calc((100%-0.75rem)/2)] max-w-48 items-start gap-1.5 rounded-lg border px-2 py-2 text-left', STATUS_CLASS[item.status])
  const content = (
    <>
      <span className="mt-px shrink-0">{STATUS_ICON[item.status]}</span>
      <span className="min-w-0">
        <span className="block text-xs font-medium leading-snug line-clamp-3">{item.title}</span>
        <span className="mt-0.5 block text-[10px] leading-tight text-muted-foreground">{item.detail}</span>
      </span>
    </>
  )
  if (!item.onOpen) {
    return (
      <div ref={nodeRef} className={className}>
        {content}
      </div>
    )
  }
  return (
    <button ref={nodeRef} type="button" onClick={item.onOpen} className={cn(className, 'transition-colors hover:border-foreground/50')}>
      {content}
    </button>
  )
}
