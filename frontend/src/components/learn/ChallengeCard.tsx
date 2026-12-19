import { useState } from 'react'
import { ChevronDown, CircleCheck, Eye, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CodeCell } from '@/components/learn/CodeCell'
import { InlineText } from '@/components/learn/InlineText'
import { QuestionCard } from '@/components/learn/QuestionCard'
import { Reveal } from '@/components/learn/Reveal'
import { MarkdownPreview } from '@/components/roadmap/MarkdownPreview'
import type { Challenge } from '@/data/lessons/challenges'
import { CHALLENGE_ANCHOR } from '@/data/lessons'
import type { ChallengeResult } from '@/hooks/useChallengeGate'
import { tr } from '@/lib/i18n'

interface ChallengeCardProps {
  lessonId: string
  challenge: Challenge
  // The lesson below is closed until there is a result.
  isLocked: boolean
  result: ChallengeResult | undefined
  onResult: (result: ChallengeResult) => void
  savedCode?: string
  onSaveCode?: (code: string) => void
}

// The same order on every visit, and a different place for the correct answer in each lesson.
function getOptionOrder(lessonId: string, count: number): number[] {
  const seed = [...lessonId].reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
  return Array.from({ length: count }, (_, i) => (i + seed) % count)
}

const getChosen = (result: ChallengeResult | undefined) => (result?.startsWith('choice:') ? Number(result.slice(7)) : null)

// A small problem to try before the lesson, with what the learner already knows.
export function ChallengeCard({ lessonId, challenge, isLocked, result, onResult, savedCode, onSaveCode }: ChallengeCardProps) {
  // A lesson opened earlier starts with the challenge folded away.
  const [isExpanded, setIsExpanded] = useState(isLocked)
  const isSolved = result === 'solved' || getChosen(result) === 0
  const isShown = isLocked || isExpanded

  return (
    <section id={CHALLENGE_ANCHOR} className="mt-6 scroll-mt-32 rounded-2xl border border-amber-500/30 bg-amber-500/[0.05] p-4">
      <button type="button" disabled={isLocked} onClick={() => setIsExpanded(!isExpanded)} aria-expanded={isShown} className="flex w-full items-center gap-2 text-left">
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
            <Zap className="h-3.5 w-3.5 shrink-0" /> {tr('Challenge first')}
          </span>
          <span className="mt-1 flex items-center gap-1.5 font-display text-lg font-bold leading-tight">
            {isSolved && <CircleCheck className="h-4 w-4 shrink-0 text-emerald-500" aria-label={tr('Solved')} />}
            {challenge.title}
          </span>
        </span>
        {!isLocked && <ChevronDown className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', !isShown && '-rotate-90')} />}
      </button>

      {isShown && (
        <div className="mt-2">
          {isLocked && (
            <p className="mb-3 text-sm text-muted-foreground">
              {challenge.kind === 'code'
                ? tr('Try it for 5 to 10 minutes with what you already know. A slow answer is fine. The lesson opens when you submit a working answer or say you are stuck.')
                : tr('Make your best guess before you read. A wrong guess is fine: it shows you what to look for.')}
            </p>
          )}
          {challenge.kind === 'code' ? (
            <>
              <div className="mb-3">
                <MarkdownPreview content={challenge.prompt} />
              </div>
              <CodeCell
                label={tr('Your solution')}
                initialCode={challenge.starter}
                savedCode={savedCode}
                tests={challenge.tests}
                isPassed={result === 'solved'}
                onSave={onSaveCode}
                onPassed={() => onResult('solved')}
                title={challenge.title}
                problem={<MarkdownPreview content={challenge.prompt} />}
              />
              <div className="mt-3 flex flex-wrap gap-2">
                <Reveal label={tr('Hint')}>
                  <MarkdownPreview content={challenge.hint} />
                </Reveal>
                {!isLocked && (
                  <Reveal label={tr('Solution')}>
                    <MarkdownPreview content={`\`\`\`python\n${challenge.solution}\n\`\`\``} />
                  </Reveal>
                )}
              </div>
            </>
          ) : (
            <QuestionCard
              question={{ id: lessonId, question: challenge.question, code: challenge.code, options: challenge.options, answer: 0, explain: challenge.explain }}
              order={getOptionOrder(lessonId, challenge.options.length)}
              chosen={getChosen(result)}
              onChoose={(index) => onResult(`choice:${index}`)}
            />
          )}
          {isLocked && (
            <button
              type="button"
              onClick={() => onResult('stuck')}
              className="mt-4 w-full rounded-xl border border-border px-3 py-3 text-sm font-semibold hover:border-foreground/40 hover:bg-foreground/[0.04] transition-colors"
            >
              {challenge.kind === 'code' ? tr('I’m stuck, show the lesson') : tr('No idea, show the lesson')}
            </button>
          )}
        </div>
      )}

      {!isLocked && result && (
        <p className="mt-3 flex items-start gap-2 border-t border-foreground/10 pt-3 text-sm">
          <Eye className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <span className="min-w-0">
            <span className="font-semibold">{tr('While you read:')}</span> <InlineText text={challenge.lookFor} />
          </span>
        </p>
      )}
    </section>
  )
}
