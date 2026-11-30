import { z } from 'zod'

// Shape of a private study track (see lib/privateTracks.ts). Also used by
// scripts/build-private-track.ts to check a track before it is uploaded.

const linkSchema = z.object({ label: z.string(), url: z.string() })
const primerSchema = z.object({ read: z.string(), section: z.string().optional() })

const choiceSchema = z.object({
  id: z.string(),
  concept: z.string().optional(),
  question: z.string(),
  code: z.string().optional(),
  // The first option is the correct one; the test shuffles them.
  options: z.array(z.string()).min(2),
  explain: z.string(),
  ref: linkSchema.optional(),
  primer: primerSchema.optional(),
})

const codeSchema = z.object({
  id: z.string(),
  title: z.string(),
  prompt: z.string(),
  starter: z.string(),
  tests: z.string(),
  hint: z.string().optional(),
  solution: z.string(),
  ref: linkSchema.optional(),
  primer: primerSchema.optional(),
})

const explainSchema = z.object({
  id: z.string(),
  question: z.string(),
  points: z.array(z.string()),
  answer: z.string(),
  primer: primerSchema.optional(),
})

const missionSchema = z.object({
  id: z.string(),
  title: z.string(),
  skin: z.enum(['terminal', 'http']),
  story: z.string(),
  objective: z.string(),
  banner: z.string().optional(),
  start: z.string(),
  flag: z.string().min(1),
  rules: z.array(
    z.object({
      id: z.string().optional(),
      match: z.array(z.string()).min(1),
      not: z.array(z.string()).optional(),
      needs: z.array(z.string()).optional(),
      reply: z.string(),
      foul: z.boolean().optional(),
    })
  ),
  files: z.record(z.string(), z.object({ content: z.string(), mode: z.string().regex(/^[r-][w-][x-][r-][w-][x-][r-][w-][x-]$/).optional(), owner: z.string().optional() })).optional(),
  fallback: z.string(),
  hints: z.array(z.string()),
  debrief: z.string(),
  walkthrough: z.array(z.string()).min(1),
})

const spotSchema = z.object({
  id: z.string(),
  title: z.string(),
  prompt: z.string(),
  code: z.string(),
  lines: z.array(z.number().int().positive()).min(1),
  hint: z.string(),
  explain: z.string(),
})

// Blocks a private lesson may use (no animated visuals).
const blockSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), md: z.string() }),
  z.object({ type: z.literal('callout'), tone: z.enum(['tip', 'warning', 'interview', 'compare']), md: z.string() }),
  z.object({ type: z.literal('diagram'), mermaid: z.string(), caption: z.string().optional() }),
  z.object({ type: z.literal('quiz'), items: z.array(z.object({ question: z.string(), answer: z.string() })) }),
  z.object({ type: z.literal('code'), id: z.string(), code: z.string(), caption: z.string().optional() }),
  z.object({
    type: z.literal('exercise'),
    id: z.string(),
    title: z.string(),
    prompt: z.string(),
    starter: z.string(),
    tests: z.string(),
    hint: z.string().optional(),
    solution: z.string(),
  }),
  z.object({ type: z.literal('mission'), mission: missionSchema }),
  z.object({ type: z.literal('spot'), challenge: spotSchema }),
])

const lessonSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  minutes: z.number(),
  blocks: z.array(blockSchema),
  videos: z.array(linkSchema).optional(),
  furtherReading: z.array(linkSchema).optional(),
})

export const trackSchema = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  title: z.string(),
  about: z.string(),
  // Content date: everything was checked against its sources on this day.
  checkedOn: z.string(),
  modules: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      goal: z.string(),
      days: z.array(
        z.object({
          lessons: z.array(z.string()).default([]),
          // Practice outside the app (with a link where there is one).
          tasks: z.array(z.object({ title: z.string(), link: linkSchema.optional() })).default([]),
        })
      ),
    })
  ),
  lessons: z.array(lessonSchema),
  tests: z.record(
    z.string(),
    z.object({ choice: z.array(choiceSchema), code: z.array(codeSchema).default([]), explain: z.array(explainSchema), missions: z.array(missionSchema).default([]), sources: z.array(linkSchema).default([]) })
  ),
  glossary: z.record(z.string(), z.object({ en: z.string(), example: z.string() })).default({}),
})

export type PrivateTrackSource = z.input<typeof trackSchema>

