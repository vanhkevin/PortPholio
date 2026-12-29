import { useState, type ReactNode } from 'react'
import { Ban, ChevronDown, CircleCheck, CircleX, Lightbulb, Mail, Monitor, RotateCcw, SquareTerminal, Ticket as TicketIcon, Users, X, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DeskTerminal } from '@/components/learn/DeskTerminal'
import { Reveal } from '@/components/learn/Reveal'
import { MarkdownPreview } from '@/components/roadmap/MarkdownPreview'
import { COMPANY } from '@/data/lessons/tickets/company'
import { NEW_TICKET_STATE, gradeTicket, parseBlockTarget, parseTicketState, toggleInWorld, type TicketFinding, type TicketState } from '@/lib/ticketEngine'
import type { Ticket, TicketMail, TicketWorld } from '@/data/lessons/tickets/types'
import { tr } from '@/lib/i18n'

type Tab = 'terminal' | 'mail' | 'people' | 'machines' | 'blocks'

const TABS: Array<{ id: Tab; label: string; icon: LucideIcon }> = [
  { id: 'terminal', label: 'Terminal', icon: SquareTerminal },
  { id: 'mail', label: 'Mail', icon: Mail },
  { id: 'people', label: 'People', icon: Users },
  { id: 'machines', label: 'Machines', icon: Monitor },
  { id: 'blocks', label: 'Blocklist', icon: Ban },
]

const LABEL = 'text-[11px] font-semibold uppercase tracking-widest text-muted-foreground'
const FIELD = 'min-w-0 rounded-xl border border-border bg-background px-3 py-2 text-[16px] outline-none focus:border-foreground/40 sm:text-sm'

type Toggle = (key: keyof TicketWorld, item: string) => void

interface TicketCardProps {
  ticket: Ticket
  isPassed: boolean
  savedState?: string
  onSave?: (json: string) => void
  onSolved: () => void
}

export default function TicketCard({ ticket, isPassed, savedState, onSave, onSolved }: TicketCardProps) {
  const [local, setLocal] = useState<TicketState | null>(null)
  const [tab, setTab] = useState<Tab>('terminal')
  const [hints, setHints] = useState(0)
  // Shown after "Close ticket", until something changes.
  const [findings, setFindings] = useState<TicketFinding[] | null>(null)
  const [isReportMissing, setIsReportMissing] = useState(false)
  const [isSolvedHere, setIsSolvedHere] = useState(false)
  const state = local ?? parseTicketState(savedState) ?? NEW_TICKET_STATE
  const { world, report, misses } = state
  const isSolved = isPassed || isSolvedHere
  const wrong = findings?.filter((f) => !f.isMet) ?? []

  function change(next: TicketState) {
    setLocal(next)
    setFindings(null)
    setIsReportMissing(false)
    onSave?.(JSON.stringify(next))
  }

  const toggle: Toggle = (key, item) => change({ ...state, world: toggleInWorld(world, key, item) })

  function close() {
    // The findings point at what is wrong, so they only come after a real try.
    if (ticket.questions.some((q) => !report[q.id]?.trim())) return setIsReportMissing(true)
    const result = gradeTicket(ticket, state)
    const isDone = result.every((f) => f.isMet)
    if (!isDone) change({ ...state, misses: misses + 1 })
    setFindings(result)
    if (isDone && !isSolved) onSolved()
    if (isDone) setIsSolvedHere(true)
  }

  return (
    <div className="min-w-0 rounded-2xl border border-border bg-card/40 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className={cn(LABEL, 'flex items-center gap-1.5')}>
          <TicketIcon className="h-3.5 w-3.5" /> {tr('Ticket')} · {tr('{0} min', ticket.minutes)} · {tr('optional')}
        </p>
        {isSolved && (
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <CircleCheck className="h-3.5 w-3.5" /> {tr('Solved')}
          </span>
        )}
      </div>
      <h2 className="mt-1 font-display text-xl font-bold leading-tight">{ticket.title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{tr('You are the only security person at {0}, a small online stationery shop. The company is invented and everything runs inside this page.', COMPANY)}</p>
      <div className="mt-3 rounded-xl bg-foreground/[0.05] px-3.5 py-3">
        <p className="text-xs font-semibold">{ticket.from}</p>
        <MarkdownPreview content={ticket.story} />
      </div>
      <p className={cn(LABEL, 'mt-4')}>{tr('What to do')}</p>
      <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-sm">
        {ticket.goals.map((goal) => (
          <li key={goal}>{goal}</li>
        ))}
      </ol>

      <div role="tablist" aria-label={tr('Security desk')} className="no-scrollbar mt-4 flex gap-1 overflow-x-auto rounded-xl bg-foreground/[0.05] p-1">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn('flex flex-1 shrink-0 whitespace-nowrap flex-col items-center gap-0.5 rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition-colors sm:flex-row sm:justify-center sm:gap-1.5 sm:text-xs', tab === id ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')}
          >
            <Icon className="h-4 w-4 sm:h-3.5 sm:w-3.5" /> {tr(label)}
          </button>
        ))}
      </div>
      <div className="mt-3">
        {/* Stays mounted: the commands typed so far must survive a look at another tab. */}
        <div hidden={tab !== 'terminal'}>
          <DeskTerminal files={ticket.files} />
        </div>
        {tab === 'mail' && <MailTab mails={ticket.mails} world={world} onToggle={toggle} />}
        {tab === 'people' && <PeopleTab ticket={ticket} world={world} onToggle={toggle} />}
        {tab === 'machines' && <MachinesTab ticket={ticket} world={world} onToggle={toggle} />}
        {tab === 'blocks' && <BlocksTab blocked={world.blocked} onToggle={toggle} />}
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <p className={LABEL}>{tr('Your report')}</p>
        <div className="mt-2 space-y-4">
          {ticket.questions.map((q) => (
            <fieldset key={q.id} className="min-w-0">
              <legend className="text-sm font-medium">{q.question}</legend>
              {q.options ? (
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {/* The right option is written first; it is shown third. */}
                  {[...q.options.keys()].map((i) => (i + 2) % (q.options?.length ?? 1)).map((i) => (
                    <button
                      key={i}
                      type="button"
                      aria-pressed={report[q.id] === String(i)}
                      onClick={() => change({ ...state, report: { ...report, [q.id]: String(i) } })}
                      className={cn('rounded-xl border px-3 py-2.5 text-left text-sm transition-colors', report[q.id] === String(i) ? 'border-foreground bg-foreground/[0.06] font-semibold' : 'border-border hover:border-foreground/40')}
                    >
                      {q.options?.[i]}
                    </button>
                  ))}
                </div>
              ) : (
                <AnswerField key={report[q.id] ?? ''} label={q.question} saved={report[q.id] ?? ''} onSave={(answer) => change({ ...state, report: { ...report, [q.id]: answer } })} />
              )}
            </fieldset>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={close} className="flex-1 rounded-2xl bg-foreground px-4 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/85">
            {tr('Close ticket')}
          </button>
          <button type="button" onClick={() => change({ ...NEW_TICKET_STATE, misses })} className="flex items-center gap-1.5 rounded-2xl border border-border px-4 py-3 text-sm font-semibold transition-colors hover:border-foreground/40">
            <RotateCcw className="h-3.5 w-3.5" /> {tr('Start over')}
          </button>
        </div>
      </div>

      <div aria-live="polite">
        {isReportMissing && <p className="mt-3 text-sm text-amber-700 dark:text-amber-300">{tr('Answer every question of the report first.')}</p>}
        {wrong.length > 0 && (
          <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] px-3.5 py-3">
            <p className="text-sm font-semibold">{wrong.length === 1 ? tr('Not closed yet: 1 thing is still wrong.') : tr('Not closed yet: {0} things are still wrong.', wrong.length)}</p>
            <FindingList findings={wrong} />
          </div>
        )}
        {findings && wrong.length === 0 && (
          <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] px-3.5 py-3">
            <p className="text-sm font-semibold">{tr('Ticket closed. This is how you left the company:')}</p>
            <FindingList findings={findings.filter((f) => ticket.rules.some((rule) => rule.id === f.id))} />
          </div>
        )}
      </div>

      {hints > 0 && !isSolved && (
        <div className="mt-4 space-y-2">
          {ticket.hints.slice(0, hints).map((hint) => (
            <div key={hint} className="flex items-start gap-2 text-sm">
              <Lightbulb className="mt-1 h-3.5 w-3.5 shrink-0 text-amber-500" />
              <div className="min-w-0 [&_code]:break-words">
                <MarkdownPreview content={hint} />
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-4 flex flex-wrap items-start gap-2">
        {!isSolved && hints < ticket.hints.length && (
          <button type="button" onClick={() => setHints(hints + 1)} className="rounded-full bg-foreground/[0.06] px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-foreground/[0.12] hover:text-foreground">
            {tr('Hint {0} of {1}', hints + 1, ticket.hints.length)}
          </button>
        )}
        {(isSolved || misses >= 2) && (
          <Reveal label={tr('Solution')}>
            <ol className="list-decimal space-y-2 pl-5 text-sm [&_code]:break-words">
              {ticket.steps.map((step) => (
                <li key={step.md}>
                  <MarkdownPreview content={step.md} withGlossary />
                  {step.command && <pre className="mt-1 whitespace-pre-wrap break-words rounded-lg bg-[#0d1117] px-3 py-2 font-mono text-[12px] text-slate-200">{step.command}</pre>}
                </li>
              ))}
            </ol>
          </Reveal>
        )}
      </div>

      {isSolved && (
        <div className="mt-4 rounded-xl bg-emerald-500/[0.08] px-3.5 py-3">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">{tr('What to take away')}</p>
          <MarkdownPreview content={ticket.debrief} withGlossary />
        </div>
      )}
    </div>
  )
}

function FindingList({ findings }: { findings: TicketFinding[] }) {
  return (
    <ul className="mt-2 space-y-1.5 text-sm">
      {findings.map((f) => (
        <li key={f.id} className="flex items-start gap-2">
          {f.isMet ? <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> : <CircleX className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />}
          <span>{f.text}</span>
        </li>
      ))}
    </ul>
  )
}

// Saved when the field loses focus, not on every key.
function AnswerField({ label, saved, onSave }: { label: string; saved: string; onSave: (answer: string) => void }) {
  const [text, setText] = useState(saved)
  return (
    <input
      value={text}
      onChange={(e) => setText(e.target.value)}
      onBlur={() => text !== saved && onSave(text)}
      aria-label={label}
      spellCheck={false}
      autoCapitalize="off"
      autoCorrect="off"
      autoComplete="off"
      className={cn(FIELD, 'mt-2 w-full font-mono')}
    />
  )
}

interface ActionButtonProps {
  isOn?: boolean
  onClick: () => void
  children: ReactNode
}

function ActionButton({ isOn = false, onClick, children }: ActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn('rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors', isOn ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'border-border hover:border-foreground/40 hover:bg-foreground/[0.04]')}
    >
      {children}
    </button>
  )
}

const Badge = ({ children }: { children: ReactNode }) => <span className="shrink-0 rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">{children}</span>

interface MailTabProps {
  mails: TicketMail[]
  world: TicketWorld
  onToggle: Toggle
}

function MailTab({ mails, world, onToggle }: MailTabProps) {
  const [openId, setOpenId] = useState<string | null>(null)
  const [isHeaderOpen, setIsHeaderOpen] = useState(false)
  // The mail whose Delete was tapped once.
  const [askedId, setAskedId] = useState<string | null>(null)
  return (
    <ul className="divide-y divide-border/60 rounded-xl border border-border">
      {mails.map((mail) => {
        const isOpen = openId === mail.id
        const isDeleted = world.deleted.includes(mail.id)
        const isQuarantined = world.quarantined.includes(mail.id)
        return (
          <li key={mail.id} className="min-w-0 px-3 py-2.5">
            <button
              type="button"
              disabled={isDeleted}
              aria-expanded={isOpen}
              onClick={() => {
                setOpenId(isOpen ? null : mail.id)
                setIsHeaderOpen(false)
                setAskedId(null)
              }}
              className="flex w-full items-start gap-2 text-left disabled:opacity-50"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-muted-foreground">
                  {mail.time} · {mail.fromName} → {mail.to}
                </span>
                <span className="block text-sm font-semibold leading-snug">{mail.subject}</span>
              </span>
              {isDeleted ? <Badge>{tr('Deleted')}</Badge> : isQuarantined && <Badge>{tr('In quarantine')}</Badge>}
              <ChevronDown className={cn('mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform', !isOpen && '-rotate-90')} />
            </button>
            {isOpen && !isDeleted && (
              <div className="mt-3">
                <pre className="whitespace-pre-wrap break-words font-sans text-sm">{mail.body}</pre>
                {isHeaderOpen && (
                  <pre className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-[#0d1117] px-3 py-2 font-mono text-[12px] leading-relaxed text-slate-200">
                    {[`From: "${mail.fromName}" <${mail.from}>`, `To: ${mail.to}`, `Subject: ${mail.subject}`, ...mail.headers].join('\n')}
                  </pre>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  <ActionButton onClick={() => setIsHeaderOpen(!isHeaderOpen)}>{isHeaderOpen ? tr('Hide headers') : tr('Show headers')}</ActionButton>
                  <ActionButton isOn={isQuarantined} onClick={() => onToggle('quarantined', mail.id)}>
                    {isQuarantined ? tr('Release from quarantine') : tr('Quarantine')}
                  </ActionButton>
                  <ActionButton
                    onClick={() => {
                      if (askedId !== mail.id) return setAskedId(mail.id)
                      onToggle('deleted', mail.id)
                      setOpenId(null)
                    }}
                  >
                    {askedId === mail.id ? tr('Tap again to delete for good') : tr('Delete')}
                  </ActionButton>
                </div>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

interface CompanyTabProps {
  ticket: Ticket
  world: TicketWorld
  onToggle: Toggle
}

function PeopleTab({ ticket, world, onToggle }: CompanyTabProps) {
  return (
    <ul className="divide-y divide-border/60 rounded-xl border border-border">
      {ticket.people.map(({ user, name, role }) => {
        const isLocked = world.locked.includes(user)
        const isReset = world.reset.includes(user)
        const isSignedOut = world.signedOut.includes(user)
        return (
          <li key={user} className="px-3 py-2.5 sm:flex sm:items-center sm:justify-between sm:gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-snug">{name}</p>
              <p className="text-xs text-muted-foreground">
                <span className="font-mono">{user}</span> · {role} · {ticket.noMfa.includes(user) ? tr('no MFA') : tr('MFA on')}
              </p>
            </div>
            <div className="mt-2 flex shrink-0 flex-wrap gap-1.5 sm:mt-0">
              <ActionButton isOn={isReset} onClick={() => onToggle('reset', user)}>
                {isReset ? tr('New password set · undo') : tr('Reset password')}
              </ActionButton>
              <ActionButton isOn={isSignedOut} onClick={() => onToggle('signedOut', user)}>
                {isSignedOut ? tr('Signed out · undo') : tr('Sign out everywhere')}
              </ActionButton>
              <ActionButton isOn={isLocked} onClick={() => onToggle('locked', user)}>
                {isLocked ? tr('Locked · unlock') : tr('Lock')}
              </ActionButton>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function MachinesTab({ ticket, world, onToggle }: CompanyTabProps) {
  return (
    <ul className="divide-y divide-border/60 rounded-xl border border-border">
      {ticket.people.map(({ host, ip, name }) => {
        const isIsolated = world.isolated.includes(host)
        return (
          <li key={host} className="flex items-center justify-between gap-3 px-3 py-2.5">
            <div className="min-w-0">
              <p className="font-mono text-sm font-semibold">{ip}</p>
              <p className="text-xs text-muted-foreground">
                <span className="font-mono">{host}</span> · {name}
              </p>
            </div>
            <ActionButton isOn={isIsolated} onClick={() => onToggle('isolated', host)}>
              {isIsolated ? tr('Cut off · reconnect') : tr('Cut off from network')}
            </ActionButton>
          </li>
        )
      })}
    </ul>
  )
}

function BlocksTab({ blocked, onToggle }: { blocked: string[]; onToggle: Toggle }) {
  const [text, setText] = useState('')
  const [hasError, setHasError] = useState(false)

  function add() {
    if (!text.trim()) return
    const target = parseBlockTarget(text)
    setHasError(target === null)
    if (target === null) return
    if (!blocked.includes(target)) onToggle('blocked', target)
    setText('')
  }

  return (
    <div className="rounded-xl border border-border p-3">
      <p className="text-sm text-muted-foreground">{tr('Nobody at the company can reach an address on this list, and it cannot reach the company.')}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          add()
        }}
        className="mt-3 flex gap-2"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label={tr('Domain or IP address')}
          placeholder={tr('Domain or IP address')}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          className={cn(FIELD, 'flex-1 font-mono')}
        />
        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault()
            add()
          }}
          onClick={(e) => {
            if (e.detail === 0) add()
          }}
          className="shrink-0 rounded-xl bg-foreground px-4 text-sm font-semibold text-background"
        >
          {tr('Block')}
        </button>
      </form>
      {hasError && <p className="mt-2 text-xs text-red-700 dark:text-red-300">{tr('Type one domain (shop.example) or one IP address (203.0.113.5).')}</p>}
      {blocked.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {blocked.map((target) => (
            <li key={target} className="flex max-w-full items-center gap-1.5 rounded-lg bg-foreground/[0.06] py-1 pl-2.5 pr-1 font-mono text-xs">
              <span className="min-w-0 break-all">{target}</span>
              <button type="button" onClick={() => onToggle('blocked', target)} aria-label={tr('Unblock {0}', target)} className="rounded p-1 hover:bg-foreground/10">
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
