// Text forms used by the search. A key keeps the accents; its plain form has none. Both have the same
// length, so a match found in the plain form can be checked against the accents at the same place.

const ACCENTED = /[\u00c0-\u024f\u1ea0-\u1ef9]/g
const plainOf = new Map<string, string>()

function getPlainChar(char: string): string {
  let plain = plainOf.get(char)
  if (plain === undefined) {
    plain = char === 'đ' ? 'd' : char.normalize('NFD')[0]
    plainOf.set(char, plain)
  }
  return plain
}

export const removeAccents = (text: string) => text.replace(ACCENTED, getPlainChar)

export const hasAccents = (text: string) => removeAccents(text) !== text

// Two spellings of the same word: "hoá" and "hóa", "thuỷ" and "thủy". Only at the end of a word ("toán").
const TONE_PAIRS = new Map(
  'oà òa oá óa oả ỏa oã õa oạ ọa oè òe oé óe oẻ ỏe oẽ õe oẹ ọe uỳ ùy uý úy uỷ ủy uỹ ũy uỵ ụy'.split(' ').flatMap((_, i, all) => (i % 2 === 0 ? [[all[i], all[i + 1]] as const] : []))
)
const OLD_TONES = new RegExp(`(${[...TONE_PAIRS.keys()].join('|')})(?!\\p{L})`, 'gu')

// Lower case, one tone spelling, punctuation turned into spaces. Same length as `text` once it is NFC.
export function toMatchText(text: string): string {
  const lower = text.toLowerCase()
  return (lower.length === text.length ? lower : [...text].map((c) => (c.toLowerCase().length === c.length ? c.toLowerCase() : c)).join(''))
    .replace(OLD_TONES, (pair) => TONE_PAIRS.get(pair) ?? pair)
    .replace(/[^\p{L}\p{N}+#.]/gu, ' ')
}

export const toKey = (text: string) => toMatchText(text.normalize('NFC')).replace(/ +/g, ' ').trim()

// Words that only make a query a sentence ("what is", "how does … work", "các … thường gặp là gì"). They
// are dropped so "What is Big O notation?" searches for "big o notation".
const FILLERS = new Set(
  (
    'what whats which who whom whose why when where how is are was were be been am do does did ' +
    'the a an of in on at to for from with by into about and or vs versus between difference differences ' +
    'can could should would will shall may might must i me my we you your it its this that these those there ' +
    'explain explained explanation mean means meaning define definition tell please give show know ' +
    'use used using work works working way ways example examples need want called so s'
  ).split(' ')
)
const VI_FILLERS = new Set(
  (
    'các những thường gặp hay bị được cho trong về khi nào bài học làm cách như thế nào tại sao vì có không và của ' +
    'một nghĩa hiểu giải thích là gì với để ở từ đến này đó cần phải nên bao nhiêu tôi bạn mình hãy muốn dùng ra thì mà'
  ).split(' ')
)
// One letter without its accent is too short to be sure ("ở" and the "o" of "big o").
const PLAIN_VI_FILLERS = new Set([...VI_FILLERS].map(removeAccents).filter((w) => w.length > 1))

export function isFiller(word: string, isAccentedQuery: boolean): boolean {
  return FILLERS.has(word) || (isAccentedQuery ? VI_FILLERS : PLAIN_VI_FILLERS).has(word)
}

// The words of a query, fillers included.
export const getQueryWords = (query: string) =>
  toKey(query)
    .split(' ')
    .map((w) => w.replace(/^\.+|\.+$/g, ''))
    .filter((w) => /[\p{L}\p{N}+#]/u.test(w))
