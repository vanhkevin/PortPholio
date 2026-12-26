import { SEARCH_SYNONYMS, SEARCH_TOPICS } from '@/data/searchSynonyms'
import { getQueryWords, hasAccents, isFiller, removeAccents, toKey, toMatchText } from '@/lib/normalize'

// Turns what was typed into the terms to look for: synonyms in both languages, whole subjects, typing
// mistakes, and the accents (typed with accents → they must match; without → any accents do).

export interface SearchTerm {
  key: string
  plain: string
  // Accents must match.
  isExact: boolean
  // Must end at the end of a word; otherwise it may be the start of a longer one.
  isWholeWord: boolean
  // How much a match counts, 0 to 1.
  factor: number
  isTopic?: boolean
}

// One part of the query; any of its terms finds it.
export interface SearchUnit {
  terms: SearchTerm[]
}

export interface SearchQuery {
  units: SearchUnit[]
  // Words that stand next to each other in the query.
  pairs: SearchTerm[]
  // Everything to mark in the results.
  terms: SearchTerm[]
  // The whole query as typed, without fillers.
  key: string
  isAccented: boolean
  isTopic: boolean
  corrected: string | null
}

interface KeyedText {
  titlePlain: string
  textKey: string
  textPlain: string
}

const isWordChar = (char: string | undefined) => char !== undefined && /[a-z0-9]/.test(char)

function getWordEnd(plain: string, end: number): number {
  // A plural still counts as the whole word.
  if (plain[end] === 's' && !isWordChar(plain[end + 1])) return end + 1
  if (plain[end] === 'e' && plain[end + 1] === 's' && !isWordChar(plain[end + 2])) return end + 2
  return end
}

// Counts the matches of a term in a key: always from the start of a word.
export function findInKey(key: string, plain: string, term: SearchTerm): { count: number; isWhole: boolean } {
  let count = 0
  let isWhole = false
  for (let at = plain.indexOf(term.plain); at !== -1; at = plain.indexOf(term.plain, at + 1)) {
    if (at > 0 && isWordChar(plain[at - 1])) continue
    const end = at + term.plain.length
    const isWordEnd = !isWordChar(plain[getWordEnd(plain, end)])
    if (term.isWholeWord && !isWordEnd) continue
    if (term.isExact && key.slice(at, end) !== term.key) continue
    count++
    if (isWordEnd) isWhole = true
  }
  return { count, isWhole }
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Places of the terms in a text as it is shown (NFC), first to last, without overlaps.
export function findInText(text: string, terms: SearchTerm[]): Array<[number, number]> {
  if (terms.length === 0) return []
  const key = toMatchText(text)
  const plain = removeAccents(key)
  const found: Array<[number, number]> = []
  for (const term of terms) {
    const pattern = new RegExp(`(?<![a-z0-9])${term.plain.split(' ').map(escape).join(' +')}`, 'g')
    for (const match of plain.matchAll(pattern)) {
      const end = match.index + match[0].length
      if (term.isWholeWord && isWordChar(plain[getWordEnd(plain, end)])) continue
      if (term.isExact && key.slice(match.index, end).replace(/ +/g, ' ') !== term.key) continue
      found.push([match.index, end])
    }
  }
  found.sort((a, b) => a[0] - b[0] || b[1] - a[1])
  return found.filter(([start], i) => found.slice(0, i).every(([, end]) => end <= start))
}

function toTerm(key: string, factor: number, options: Partial<SearchTerm> = {}): SearchTerm {
  return { key, plain: removeAccents(key), isExact: true, isWholeWord: false, factor, ...options }
}

interface Meaning {
  synonyms: Set<string>
  topic: Set<string>
}

const byKey = new Map<string, Meaning>()
// Typed without accents. A single word is left out: "bien", "cay" and "ham" could be anything.
const byPlain = new Map<string, Meaning>()

function addMeaning(name: string, kind: keyof Meaning, others: string[]) {
  const key = toKey(name)
  const plain = removeAccents(key)
  const maps: Array<[Map<string, Meaning>, string]> = [[byKey, key]]
  if (plain === key || key.includes(' ')) maps.push([byPlain, plain])
  for (const [map, at] of maps) {
    const meaning = map.get(at) ?? { synonyms: new Set(), topic: new Set() }
    others.forEach((o) => toKey(o) !== key && meaning[kind].add(toKey(o)))
    map.set(at, meaning)
  }
}
for (const group of SEARCH_SYNONYMS) for (const name of group) addMeaning(name, 'synonyms', group)
for (const { ask, find } of SEARCH_TOPICS) for (const name of ask) addMeaning(name, 'topic', find)
// Words of the names above; the English lessons have none of the Vietnamese ones.
const nameWords = new Set([...byKey.keys()].flatMap((k) => k.split(' ')))
const MAX_NAME_WORDS = Math.max(...[...byKey.keys()].map((k) => k.split(' ').length))

// "caching" also finds "cache", "vulnerabilities" also finds "vulnerability".
function getStem(word: string): string | null {
  if (!/^[a-z]+$/.test(word)) return null
  if (word.length >= 6 && word.endsWith('ies')) return word.slice(0, -3)
  if (word.length >= 7 && word.endsWith('ing')) return word.slice(0, -3)
  if (word.length >= 5 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1)
  return null
}

// Edits (a letter added, missing, changed or two swapped) between two words; stops above `max`.
function getDistance(a: string, b: string, max: number): number {
  let before: number[] = []
  let last = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1)
    }
    if (Math.min(...row) > max) return max + 1
    before = last
    last = row
  }
  return last[b.length]
}

const vocabularies = new WeakMap<KeyedText[], Map<string, number>>()

// Every word of the lessons with how often it is used; words of titles count more.
function getVocabulary(entries: KeyedText[]): Map<string, number> {
  let words = vocabularies.get(entries)
  if (!words) {
    words = new Map()
    for (const entry of entries) {
      for (const word of entry.textPlain.split(/[ .]+/)) words.set(word, (words.get(word) ?? 0) + 1)
      for (const word of entry.titlePlain.split(/[ .]+/)) words.set(word, (words.get(word) ?? 0) + 5)
    }
    vocabularies.set(entries, words)
  }
  return words
}

function getCorrection(word: string, entries: KeyedText[]): string | null {
  if (!/^[a-z]{4,}$/.test(word)) return null
  const max = word.length >= 8 ? 2 : 1
  let best: { word: string; distance: number; count: number } | null = null
  for (const [candidate, count] of getVocabulary(entries)) {
    if (count < 3 || candidate[0] !== word[0] || Math.abs(candidate.length - word.length) > max) continue
    const distance = getDistance(word, candidate, max)
    if (distance > max) continue
    if (!best || distance < best.distance || (distance === best.distance && count > best.count)) best = { word: candidate, distance, count }
  }
  return best?.word ?? null
}

export function parseQuery(input: string, entries: KeyedText[]): SearchQuery {
  const typed = getQueryWords(input)
  const isAccented = typed.some(hasAccents)
  const isKnown = (term: SearchTerm) => entries.some((e) => findInKey(e.textKey, e.textPlain, term).count > 0)
  // An accent that appears nowhere in the lessons is a slip: "bẳng băm" is read as "bang bam".
  const hasSlip = typed.some((word) => hasAccents(word) && !nameWords.has(word) && !isKnown(toTerm(word, 1)))
  const getMeaning = (list: string[], i: number, size: number) => {
    const name = list.slice(i, i + size).join(' ')
    return isAccented ? (byKey.get(name) ?? (hasSlip && size > 1 ? byPlain.get(removeAccents(name)) : undefined)) : byPlain.get(name)
  }
  // The longest name that starts at word `i`: how many words it has, 0 = none.
  const getNameSize = (list: string[], i: number) => {
    let size = Math.min(MAX_NAME_WORDS, list.length - i)
    while (size > 0 && !getMeaning(list, i, size)) size--
    return size
  }
  const named = new Set<number>()
  typed.forEach((_, i) => {
    for (let k = getNameSize(typed, i) - 1; k >= 0; k--) named.add(i + k)
  })

  let isCorrected = false
  const words = typed.map((word, i) => {
    if (isFiller(word, isAccented) || named.has(i) || isKnown(toTerm(word, 1, { isExact: false }))) return word
    const correction = getCorrection(word, entries)
    if (correction) isCorrected = true
    return correction ?? word
  })

  const units: SearchUnit[] = []
  // Where each unit stands in the query, to pair neighbours.
  const places: Array<[number, number]> = []
  let isTopic = false
  const addUnit = (terms: SearchTerm[], from: number, to: number) => {
    units.push({ terms })
    places.push([from, to])
  }
  const addWord = (i: number) => {
    const word = words[i]
    const isLast = i === words.length - 1
    // A Vietnamese syllable is a whole word, except the last one, which may still be being typed.
    const term = toTerm(word, 1, { isExact: isAccented, isWholeWord: word.length === 1 || (hasAccents(word) && !isLast) })
    // Accents that appear nowhere (a word half typed, or a wrong accent) are ignored.
    const main = isAccented && !isKnown(term) ? { ...term, isExact: false, factor: 0.5 } : term
    const stem = getStem(word)
    addUnit([main, ...(stem ? [toTerm(stem, 0.8)] : [])], i, i + 1)
  }

  for (let i = 0; i < words.length; ) {
    const size = getNameSize(words, i)
    const name = words.slice(i, i + size).join(' ')
    const meaning = getMeaning(words, i, size)
    if (meaning) {
      if (meaning.topic.size > 0) isTopic = true
      const isLast = i + size === words.length
      addUnit(
        [
          toTerm(name, meaning.topic.size > 0 ? 0.8 : 1, { isExact: isAccented, isWholeWord: !isLast || hasAccents(name) }),
          ...[...meaning.synonyms].map((s) => toTerm(s, 0.95, { isWholeWord: true })),
          ...[...meaning.topic].map((s, at) => toTerm(s, 1 - at * 0.02, { isWholeWord: true, isTopic: true })),
        ],
        i,
        i + size
      )
      i += size
    } else {
      if (!isFiller(words[i], isAccented)) addWord(i)
      i++
    }
  }
  // Only fillers: search for them.
  if (units.length === 0) words.forEach((_, i) => addWord(i))

  const pairs = places.slice(1).map(([, to], i) => toTerm(words.slice(places[i][0], to).join(' '), 1, { isExact: isAccented }))
  const kept = places.map(([from, to]) => words.slice(from, to).join(' ')).join(' ')
  return {
    units,
    pairs,
    terms: units.flatMap((u) => u.terms),
    key: kept,
    isAccented,
    isTopic,
    corrected: isCorrected ? words.join(' ') : null,
  }
}
