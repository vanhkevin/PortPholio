// The body of a knowledge notification, short enough to show whole: a phone shows about four lines of
// ~40 characters before it cuts the text with "…". So the main idea comes first and fits on its own, and the
// example is added only when it fits too.

const MAX_MEANING = 100
const MAX_BODY = 150
const MIN_PART = 25

// Glossary text as plain words: [[key|shown]] → shown, [[key]] → key, no code backticks.
export const toPlainText = (text: string) => text.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1').replaceAll('`', '')

// The text itself when short, otherwise the longest run of its first parts that fits (parts end at ";", ":",
// a dash or a comma), so what is shown is always whole ideas, never a sentence cut in the middle.
// "Transmission Control Protocol: the reliable way…" keeps what follows the colon when it fits.
export function getMainIdea(text: string, max = MAX_MEANING): string {
  if (text.length <= max) return text
  const ends = [...text.matchAll(/\s*[;:,]\s+|\s+[—–-]\s+/g)].map((match) => match.index)
  const fitIn = (limit: number) => ends.filter((end) => end >= MIN_PART && end <= limit).at(-1)
  // A long text with no break early enough may use the whole body.
  const fit = fitIn(max) ?? (text.length > MAX_BODY ? fitIn(MAX_BODY) : undefined)
  return fit === undefined ? text : text.slice(0, fit)
}

// The first sentence of an example, when it is short enough to sit under the meaning.
function getShortExample(example: string, room: number): string | null {
  if (example.length <= room) return example
  const firstSentence = /^.+?[.!?](?=\s|$)/.exec(example)?.[0]
  return firstSentence && firstSentence.length >= MIN_PART && firstSentence.length <= room ? firstSentence : null
}

export function getNoticeBody(meaning: string, example: string, exampleLabel: string): string {
  const main = getMainIdea(toPlainText(meaning))
  const room = MAX_BODY - main.length - exampleLabel.length - 3
  const shortExample = getShortExample(toPlainText(example), room)
  return shortExample ? `${main}\n${exampleLabel}: ${shortExample}` : main
}
