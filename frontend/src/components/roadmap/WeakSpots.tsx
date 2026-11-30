import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { ArrowRight, BookOpen, CircleCheck, Code2, MessagesSquare, Target, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { QuestionCard } from '@/components/learn/QuestionCard'
import { useReviewDeck } from '@/components/learn/ReviewDeckContext'
import type { ChoiceQuestion } from '@/data/lessons/types'
import { getTodayIso } from '@/lib/roadmapStats'
import { countIdeas, type WeakGroup, type WeakIdea } from '@/lib/weakSpots'

const ROUND_SIZE = 10
const IDEAS_SHOWN = 3
const KIND: Record<WeakIdea['kind'], { icon: LucideIcon; label: string }> = {
  choice: { icon: Target, label: 'Quiz' },
  code: { icon: Code2, label: 'Coding' },
  explain: { icon: MessagesSquare, label: 'Interview' },
}

interface RoundItem {
  question: ChoiceQuestion
  order: number[]
}

function shuffle<T>(items: T[]): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

// The weakest quiz ideas, one question each.
function createRound(groups: WeakGroup[]): RoundItem[] {
  const ideas = groups.flatMap((g) => g.ideas.filter((i) => i.questions.length > 0)).sort((a, b) => b.weight - a.weight)
  return shuffle(ideas.slice(0, ROUND_SIZE)).map((idea) => {
    const question = idea.questions[Math.floor(Math.random() * idea.questions.length)]
    return { question, order: shuffle(question.options.map((_, i) => i)) }
  })
}

interface WeakSpotsProps {
  groups: WeakGroup[]
  onOpenLesson: (lessonId: string, anchor?: string) => void
}

// What to study again: the lesson parts whose questions were answered wrong, and a short practice round.
export function WeakSpots({ groups, onOpenLesson }: WeakSpotsProps) {
  const deck = useReviewDeck()
  // A snapshot: answering changes the list, not the round.
  const [round, setRound] = useState<RoundItem[] | null>(null)
  const [index, setIndex] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [correct, setCorrect] = useState(0)
  const quizIdeas = groups.reduce((n, g) => n + g.ideas.filter((i) => i.questions.length > 0).length, 0)

  function start() {
    setRound(createRound(groups))
    setIndex(0)
    setChosen(null)
    setCorrect(0)
  }

  if (round && index < round.length) {
    const { question, order } = round[index]
    return (
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.04] p-4">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="font-semibold uppercase tracking-widest">
            Practice · {index + 1}/{round.length}
          </span>
          <button type="button" onClick={() => setRound(null)} className="rounded-full px-2 py-1 font-semibold hover:bg-foreground/[0.06] hover:text-foreground">
            Stop
          </button>
        </div>
        <QuestionCard
          key={index}
          question={question}
          order={order}
          chosen={chosen}
          hasLessonLink={false}
          onChoose={(option) => {
            const isCorrect = option === question.answer
            setChosen(option)
            if (isCorrect) setCorrect((n) => n + 1)
            deck?.practice(question, isCorrect)
          }}
        />
        {chosen !== null && (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setChosen(null)
                setIndex(index + 1)
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background hover:bg-foreground/85 transition-colors"
            >
              {index + 1 < round.length ? 'Next' : 'Finish'} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div>
      {round && (
        <p className="mb-4 flex items-center gap-2 rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
          <CircleCheck className="h-4 w-4 shrink-0" /> {correct}/{round.length} correct. What you missed comes back in your flashcards tomorrow.
        </p>
      )}
      {groups.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border px-4 py-8 text-center">
          <CircleCheck className="mx-auto h-6 w-6 text-emerald-500" />
          <p className="mt-2 text-sm font-semibold">No weak spots right now</p>
          <p className="mt-1 text-sm text-muted-foreground">Ideas you get wrong in a test or a flashcard are listed here until you remember them.</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            {countIdeas(groups)} {countIdeas(groups) === 1 ? 'idea' : 'ideas'} you got wrong. Read the part again, then practise. An idea leaves this list after two good reviews in a row.
          </p>
          {quizIdeas > 0 && (
            <button
              type="button"
              onClick={start}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground px-4 py-3 text-sm font-semibold text-background hover:bg-foreground/85 transition-colors"
            >
              <Target className="h-4 w-4" /> Practice {Math.min(quizIdeas, ROUND_SIZE)} {quizIdeas === 1 ? 'idea' : 'ideas'}
            </button>
          )}
          <ul className="mt-4 space-y-3">
            {groups.map((group) => (
              <li key={group.id} className="rounded-2xl border border-border bg-card/40 p-4">
                <button type="button" onClick={() => onOpenLesson(group.lessonId, group.anchor)} className="-m-2 flex w-[calc(100%+1rem)] items-start gap-3 rounded-xl p-2 text-left hover:bg-foreground/[0.04] transition-colors">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold leading-snug">{group.label}</span>
                    <span className="block text-xs text-muted-foreground">
                      {group.day !== null && `Day ${group.day} · `}
                      {group.lessonTitle}
                    </span>
                  </span>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                </button>
                <ul className="mt-3 space-y-2 border-t border-border/60 pt-3">
                  {group.ideas.slice(0, IDEAS_SHOWN).map((idea) => {
                    const { icon: Icon, label } = KIND[idea.kind]
                    return (
                      <li key={idea.key} className="flex items-start gap-2 text-sm">
                        <Icon className={cn('mt-1 h-3.5 w-3.5 shrink-0', idea.weight >= 3 ? 'text-red-500' : 'text-amber-500')} aria-label={label} />
                        <span className="min-w-0 flex-1">
                          <span className="line-clamp-2 leading-snug">{idea.label}</span>
                          <span className="text-xs text-muted-foreground">{!idea.due ? 'Wrong in your last test' : idea.due <= getTodayIso() ? 'Flashcard due now' : `Flashcard on ${format(parseISO(idea.due), 'd MMM')}`}</span>
                        </span>
                      </li>
                    )
                  })}
                  {group.ideas.length > IDEAS_SHOWN && <li className="text-xs text-muted-foreground">and {group.ideas.length - IDEAS_SHOWN} more</li>}
                </ul>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
