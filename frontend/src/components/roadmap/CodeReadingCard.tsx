import { useState, type ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Code2, FileText, Gauge, Languages, Lightbulb, type LucideIcon } from 'lucide-react'
import { InlineText } from '@/components/learn/InlineText'
import { MarkdownPreview } from '@/components/roadmap/MarkdownPreview'
import { loadCodeReading } from '@/data/codeReading'
import { READING_LANGS, type ReadingLang } from '@/data/codeReading/types'
import { cn } from '@/lib/utils'
import { tr } from '@/lib/i18n'

const LANG_LABEL: Record<ReadingLang, string> = { python: 'Python', javascript: 'JavaScript', php: 'PHP', java: 'Java' }
const LANG_KEY = 'roadmap:reading-lang'

function getSavedLang(): ReadingLang {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    return READING_LANGS.find((l) => l === saved) ?? 'python'
  } catch {
    return 'python'
  }
}

function Section({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <section className="mt-5 first:mt-0">
      <h4 className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        {title}
      </h4>
      {children}
    </section>
  )
}

interface CodeReadingCardProps {
  category: string
  slug: string
}

export function CodeReadingCard({ category, slug }: CodeReadingCardProps) {
  const [lang, setLang] = useState<ReadingLang>(getSavedLang)
  const { data: reading, isPending, isError } = useQuery({
    queryKey: ['code-reading', category, slug],
    queryFn: () => loadCodeReading(category, slug),
    staleTime: Infinity,
  })

  function selectLang(next: ReadingLang) {
    setLang(next)
    try {
      localStorage.setItem(LANG_KEY, next)
    } catch {
      // Private mode: the choice just is not remembered.
    }
  }

  if (isPending) return <p className="rounded-2xl border border-violet-500/25 bg-violet-500/[0.04] px-4 py-3.5 text-sm text-muted-foreground">{tr('Loading…')}</p>
  if (isError || !reading) return <p className="rounded-2xl border border-violet-500/25 bg-violet-500/[0.04] px-4 py-3.5 text-sm text-muted-foreground">{tr('Could not load this solution. Check your connection and try again.')}</p>

  return (
    <div className="min-w-0 rounded-2xl border border-violet-500/25 bg-violet-500/[0.04] px-3 py-4 sm:px-4">
      <Section icon={FileText} title={tr('Problem')}>
        <p className="text-sm leading-relaxed">
          <InlineText text={reading.problem} />
        </p>
        <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 rounded-xl bg-background/60 px-3.5 py-3 text-sm">
          <dt className="text-xs font-semibold text-muted-foreground">{tr('Input')}</dt>
          <dd className="min-w-0 break-words font-mono text-[13px]">{reading.example.input}</dd>
          <dt className="text-xs font-semibold text-muted-foreground">{tr('Output')}</dt>
          <dd className="min-w-0 break-words font-mono text-[13px]">{reading.example.output}</dd>
          {reading.example.why && (
            <>
              <dt className="text-xs font-semibold text-muted-foreground">{tr('Why')}</dt>
              <dd className="min-w-0 text-[13px] leading-relaxed">
                <InlineText text={reading.example.why} />
              </dd>
            </>
          )}
        </dl>
      </Section>

      <Section icon={Lightbulb} title={tr('Idea')}>
        <p className="text-sm leading-relaxed">
          <InlineText text={reading.idea} />
        </p>
      </Section>

      <Section icon={Gauge} title={tr('Cost')}>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-lg bg-violet-500/10 px-2.5 py-1.5">
            {tr('Time')}{' '}<span className="font-mono font-semibold">{reading.complexity.time}</span>
          </span>
          <span className="rounded-lg bg-violet-500/10 px-2.5 py-1.5">
            {tr('Space')}{' '}<span className="font-mono font-semibold">{reading.complexity.space}</span>
          </span>
        </div>
      </Section>

      <Section icon={Code2} title={tr('Solution')}>
        <div role="tablist" aria-label={tr('Language')} className="mb-2 flex flex-wrap gap-1">
          {READING_LANGS.map((l) => (
            <button
              key={l}
              type="button"
              role="tab"
              aria-selected={lang === l}
              onClick={() => selectLang(l)}
              className={cn(
                'rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3',
                lang === l ? 'bg-foreground text-background' : 'bg-foreground/[0.06] hover:bg-foreground/[0.12]'
              )}
            >
              {LANG_LABEL[l]}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="min-w-0">
          <MarkdownPreview content={`\`\`\`${lang}\n${reading.code[lang]}\n\`\`\``} />
        </div>
      </Section>

      <Section icon={Languages} title={tr('Reading across languages')}>
        <ul className="space-y-2 text-sm leading-relaxed">
          {reading.notes.map((note) => (
            <li key={note} className="flex gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-500" />
              <span className="min-w-0">
                <InlineText text={note} />
              </span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}
