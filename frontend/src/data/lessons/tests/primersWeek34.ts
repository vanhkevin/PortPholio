import type { Primer } from '../types'

// "Learn first" for weeks 3 and 4 (stack, binary search, HTTP and DNS, two mock interviews).
// The rules are in primers.ts.

const md = (...lines: string[]) => lines.join('\n')
const py = (...lines: string[]) => ['```python', ...lines, '```'].join('\n')

const LIFO = 'Last in, first out'
const THINK_STACK = 'When to think “stack”'
const PAREN = 'Valid Parentheses: match the most recent opener'
const MIN_STACK = 'Min Stack: remember the minimum at every level'
const RPN = 'Reverse Polish Notation: numbers wait for their operator'
const MONO = 'Monotonic stack: wait for something bigger'
const FLEET = 'Car Fleet: sort first, then stack the arrival times'

const HALVE = 'Halve it, again and again'
const TEMPLATE = 'The basic template'
const LOWER = 'Lower bound: the first position that fits'
const ON_ANSWER = 'Binary search on the answer'
const ROTATED = 'Rotated sorted arrays'

const DNS = 'DNS: from a name to an address'
const TTL = 'TTL: why a DNS change takes time'
const RECORDS = 'The records you will meet'
const MESSAGES = 'HTTP: plain-text messages'
const STATUS = 'Status codes: the first digit tells you who is at fault'
const METHODS = 'Methods: safe and idempotent'
const STATELESS = 'HTTP is stateless'
const CACHING = 'Caching: do not download it again'
const VERSIONS = 'HTTP/1.1 → HTTP/2 → HTTP/3'
const URL_PARTS = 'The parts of a URL'

export const WEEK_3_4_PRIMERS: Record<string, Record<string, Primer>> = {
  'dsa-stack': {
    'paren-end': {
      section: PAREN,
      read: md(
        'A closing bracket checks the opener on top. But some openers may never meet a closer at all. When the loop ends, what does an opener still on the stack mean?',
      ),
    },
    'minstack-idea': {
      section: MIN_STACK,
      read: md(
        'Scanning the stack for the minimum is O(n). Instead, save the answer **in advance**: next to each value, store the smallest value at that moment.',
        '',
        py('items = [(5, 5), (3, 3), (7, 3)]', 'print(items[-1][1])        # 3'),
      ),
    },
    'rpn-order': {
      section: RPN,
      read: md(
        'A stack gives back the **last** item first. If `a` was pushed before `b`, which one comes out of the first `pop()`?',
        '',
        py('stack = [10, 4]', 'print(stack.pop(), stack.pop())  # 4 10'),
      ),
    },
    'mono-cost': {
      section: MONO,
      read: md(
        'Do not multiply the two loops. Count across the **whole run**: how many times can one index be pushed, and how many times popped?',
      ),
    },
    'fleet': {
      section: FLEET,
      read: md(
        'A car can only be slowed down by a car **ahead** of it. Compare arrival times, not speeds: `(target - position) / speed`. Which car do you need to know about before you can decide for the car behind it?',
      ),
    },
    'stack-signal': {
      section: THINK_STACK,
      read: md(
        'A stack fits when the **most recent** open thing is handled first: nested brackets, function calls, undo. Recursion uses the call stack in the same way, so a loop with your own list can replace it.',
      ),
    },
    'next-greater': {
      section: MONO,
      read: md(
        'Every value waits on the stack for the first bigger value to its right. A new value answers **all** smaller values waiting on top. Store each answer in a dict under the value:',
        '',
        py('found = {3: 8}', 'print(found.get(3, -1), found.get(5, -1))   # 8 -1'),
      ),
    },
    'mono-explain': {
      section: MONO,
      read: md(
        'Answer three things: what the stack holds (indexes still waiting, temperatures going down), what makes you pop (a warmer day), and why the total is O(n) (each index in once, out once).',
      ),
    },
  },

  'dsa-binary-search': {
    'bs-plusone': {
      section: TEMPLATE,
      read: md(
        'Every step must make the range **smaller**, or the loop can run forever. `mid` was just checked. With `lo = 3` and `hi = 4`, what is `mid`, and does `lo = mid` change anything?',
        '',
        py('lo, hi = 3, 4', 'print((lo + hi) // 2)       # 3'),
      ),
    },
    'lower-hi': {
      section: LOWER,
      read: md(
        'A lower bound answers “where would it go?”. If the target is bigger than every item, the answer is the position **after** the last item:',
        '',
        py('from bisect import bisect_left', 'print(bisect_left([1, 3, 5], 9))  # 3'),
        '',
        'And if `nums[mid]` fits, could `mid` itself be the first one that fits?',
      ),
    },
    'answer-monotonic': {
      section: ON_ANSWER,
      read: md(
        'Write the answers for every candidate in a row: `no, no, no, yes, yes`. Binary search needs this shape: once one candidate works, all bigger ones work too. The range is from the smallest answer that could work to one that surely works.',
      ),
    },
    'koko-cost': {
      section: ON_ANSWER,
      read: md(
        'Two costs multiply: how many guesses the search makes over the range of speeds, and what one check `works(k)` costs. Hours for one pile at speed `k` round **up**:',
        '',
        py('p, k = 7, 3', 'print((p + k - 1) // k)     # 3'),
      ),
    },
    'rotated-min': {
      section: ROTATED,
      read: md(
        'In a sorted part, the left end is smaller than the right end. If `nums[mid]` is **bigger** than `nums[hi]`, the order breaks somewhere between them. Where is the minimum, then?',
      ),
    },
    'bs-signal': {
      section: HALVE,
      read: md(
        'Binary search fits when one look in the middle lets you throw away half: sorted data (sorted timestamps too), “the first / last that …”, or the smallest value that is big enough.',
      ),
    },
    'first-bad-version': {
      section: LOWER,
      read: md(
        'Versions look like `good, good, bad, bad`. You want the **first** bad one, which is a lower bound: if `mid` is bad, it might be the answer, so keep it.',
      ),
    },
    'bs-answer-explain': {
      section: ON_ANSWER,
      read: md(
        'Cover four things: why the answers are monotonic (faster always works if slower works), the search range, the `works(k)` check, and the cost O(n log m).',
      ),
    },
  },

  'net-http-dns': {
    'dns-chain': {
      section: DNS,
      read: md(
        'You need the number of a small shop in another town. You ask an **information service**. It may remember the answer; if not, it calls the national office, which names the office of the region, which names the office of the town, and **that** one keeps the book.',
        '',
        'Keep two roles apart: the helper who **asks around for you**, and the one who **owns the answer**.',
      ),
    },
    ttl: {
      section: TTL,
      read: md(
        'Every DNS answer carries a “best before” time, the [[ttl|TTL]]. Until then, anyone who has the answer may use it again without asking.',
        '',
        py('expires_at = 50', 'print(49 < expires_at, 51 < expires_at)   # True False'),
        '',
        'Think about who still has a copy when the original changes, and how long they may trust it. In code, check carefully what happens at **exactly** the end time.',
      ),
    },
    records: {
      section: RECORDS,
      read: md(
        'DNS keeps different kinds of notes for one name:',
        '',
        '- a name → an **address** (A, AAAA)',
        '- a name → **another name** (an alias that follows the other one)',
        '- who receives the **mail**',
        '- free **text**, for example to prove that you own the domain',
        '- which name servers are **responsible**',
        '',
        'For each question, decide which of these jobs is needed, then find the record type for that job.',
      ),
    },
    'dns-transport': {
      section: DNS,
      read: md(
        'A DNS question is as small as a postcard, and so is the usual answer. Remember the two kinds of delivery from last week: one needs a [[handshake]] first and keeps everything in order; the other just sends.',
        '',
        'Which one suits a postcard? And what do you do when the answer does **not** fit on one postcard?',
      ),
    },
    'status-401-403': {
      section: STATUS,
      read: md(
        'Two different reasons to be stopped at a door:',
        '',
        '1. “**Who are you?**” You showed nothing, or your pass is not valid.',
        '2. “**I know who you are**, but this room is not for you.”',
        '',
        'One status code exists for each. In every question, find out whether the server already knows the person.',
      ),
    },
    'status-5xx': {
      section: STATUS,
      read: md(
        'A waiter (the proxy) stands between you and the kitchen (the app). Two things can go wrong in the kitchen:',
        '',
        '- The waiter gets **nothing usable**: the kitchen is closed, or something broken comes back.',
        '- The waiter **waits and waits**, and at some point stops waiting.',
        '',
        'Both are the server’s side (5xx), but they have different numbers. One of the two names contains the word for “waited too long”.',
      ),
    },
    'retry-4xx': {
      section: STATUS,
      read: md(
        'The first digit says **whose problem** it is: 2 = fine, 4 = the request, 5 = the server.',
        '',
        py('for code in (204, 418, 500):', '    print(code // 100, end=" ")', 'print()   # 2 4 5'),
        '',
        'Would sending exactly the same thing again change the result? For a letter with a wrong address, and for a shop that is closed for an hour, the answers differ. In chained conditions, the first true one wins.',
      ),
    },
    idempotent: {
      section: METHODS,
      read: md(
        '“Set the lamp to **on**” can be said ten times; the lamp is on. “**Press** the switch” said twice gives something else. The first kind is called [[idempotent]]: doing it again leaves the same **state**.',
        '',
        'For every request ask: does it say what the result should **be**, or does it say **add / create / change by**? Note that the state counts, not whether the second answer looks the same.',
      ),
    },
    'idempotency-key': {
      section: METHODS,
      read: md(
        'You order by phone and the line breaks. You call again: “order **number 4417**, did you get it?” The shop looks up the number and either says “yes, already done” or takes the order.',
        '',
        'For this to work, both calls must use the **same** number. So who should invent it, and when: before the first call, or anew for each one?',
      ),
    },
    stateless: {
      section: STATELESS,
      read: md(
        'Imagine a counter where the clerk forgets you after every sentence. To be recognised you must **show something each time**.',
        '',
        'That sounds annoying, but it has an advantage: think of ten counters with forgetful clerks. Does it matter which one you go to next?',
      ),
    },
    'cache-headers': {
      section: CACHING,
      read: md(
        'You have a photocopy of a price list. Three different rules are possible: use it freely until a date; use it **only after asking** whether it is still valid; **never keep** a copy at all.',
        '',
        'When you ask, you name the version you hold. If it is still the current one, does the shop have to hand you the whole list again?',
      ),
    },
    http2: {
      section: VERSIONS,
      read: md(
        'Version by version, ask **what was waiting for what**:',
        '',
        '- one road, one truck at a time',
        '- many trucks on one road at the same time, but if one parcel is lost, the whole road stops until it is sent again',
        '- many trucks, and a lost parcel stops only **its own** truck',
        '',
        'Match these pictures with HTTP/1.1, HTTP/2 and HTTP/3, and remember [[head-of-line blocking]].',
      ),
    },
    'query-parse': {
      section: URL_PARTS,
      read: md(
        'Cut the text in two steps: first into parts, then each part into name and value. `partition` always gives three pieces, also when the sign is missing:',
        '',
        py('print("color=red".partition("="))   # (\'color\', \'=\', \'red\')', 'print("sale".partition("="))        # (\'sale\', \'\', \'\')'),
        '',
        'One name can appear several times, so each name needs a **list**. `setdefault` creates it the first time:',
        '',
        py('d = {}', 'd.setdefault("x", []).append(1)', 'd.setdefault("x", []).append(2)', 'print(d)   # {\'x\': [1, 2]}'),
        '',
        'Try `"".split("&")` yourself before you decide how to handle the empty string.',
      ),
    },
    'follow-redirects': {
      section: STATUS,
      read: md(
        'Walk like a person following signs: look at the current place, and while it says “go on to …”, go there. Keep two notes: **how many** signs you followed, and **which places** you have seen.',
        '',
        'Decide the order of the checks with small cases by hand: no redirect at all; exactly the allowed number; one more than allowed; two pages that point to each other.',
      ),
    },
    'dns-http-explain': {
      section: MESSAGES,
      read: md(
        'Tell it as a journey with stations, and say at each station **who talks to whom** and **what may already be cached**: name → address, connection, request, response.',
        '',
        'Describe a message by its parts: first line, headers, body. Mention two or three headers that really do something, and what happens on the **second** visit.',
      ),
    },
    'safe-retry-explain': {
      section: METHODS,
      read: md(
        'A timeout means “I did not hear an answer”. List everything that could have happened on the other side, from “never arrived” to “all done, only the answer was lost”.',
        '',
        'Then design backwards: what must the server be able to **recognise** so that a repeat is harmless, what must it **remember**, and for which errors should the app try again at all?',
      ),
    },
  },

  'mock-2026-12-06': {
    'backspace-compare': {
      lessonId: 'dsa-stack',
      section: LIFO,
      read: md(
        'Type the text in your head: each normal key adds to the end, Backspace removes **the most recent** one. Which structure gives you exactly that?',
        '',
        'Pressing Backspace in an empty field does nothing, so check before you remove. Write the typing as one helper and use it for both texts.',
      ),
    },
    'stack-when': {
      lessonId: 'dsa-stack',
      section: THINK_STACK,
      read: md(
        'A signal is something you can **see in the problem text**, not the name of a solution. Collect words: “nested”, “undo”, “next bigger”, “evaluate”.',
        '',
        'For the real-life example, think of what your editor, your browser and an error message do every day.',
      ),
    },
    'status-retry': {
      lessonId: 'net-http-dns',
      section: STATUS,
      read: md(
        'Answer in pairs: the two codes in a pair look alike, so give **the one question that separates them** (does the server know me? did an answer come at all?).',
        '',
        'For retrying, ask for each: would the same request succeed a little later? And is it safe to send it twice?',
      ),
    },
  },

  'mock-2026-12-13': {
    'sorted-squares': {
      lessonId: 'dsa-two-pointers',
      section: 'Two indexes instead of two loops',
      read: md(
        'Look at where big squares can be. In a sorted list such as `[-5, -1, 2, 3]` the numbers far from zero stand at the **ends**, and the small ones somewhere in the middle.',
        '',
        'So you can decide the **biggest** square by looking at only two candidates. In which direction would you then fill the result?',
        '',
        py('print(list(range(3, -1, -1)))   # [3, 2, 1, 0]'),
      ),
    },
    'asteroid-collision': {
      lessonId: 'dsa-stack',
      section: MONO,
      read: md(
        'Find out **who can meet whom**: draw arrows. `→ →`, `← ←` and `← →` never meet. Only one combination does.',
        '',
        'The asteroids that survived so far stand on a stack. A new one may have to fight several of them, one after another, starting with the nearest. Write down the three results of one fight, and for each: who is gone, and does the fight go on?',
      ),
    },
    'm1-patterns': {
      lessonId: 'dsa-stack',
      section: THINK_STACK,
      read: md(
        'For each pattern prepare one line: **signal → what it remembers → cost**. A good signal is a word in the problem: “seen before”, “sorted”, “contiguous”, “nested”.',
        '',
        'Begin with how you would work on any new problem: what do you say first, and what are you trying to get rid of?',
      ),
    },
    'm1-url': {
      lessonId: 'net-http-dns',
      section: 'Where this fits',
      read: md(
        'Keep a **counter of round trips** while you tell the story, and raise it at every station: finding the address, opening the connection, agreeing on keys, asking for the page.',
        '',
        'Say where a cache can save a trip, and what changes for the second request on the same connection.',
      ),
    },
    'm1-tcp-udp': {
      lessonId: 'net-udp-tls',
      section: 'UDP: just send it',
      read: md(
        'For each feature ask the same two questions: **must every byte arrive?** and **is late data still worth anything?**',
        '',
        'Then name the choice, its price, and what the app has to do itself. Add where [[quic|QUIC]] sits between the two.',
      ),
    },
    'm1-faster-api': {
      lessonId: 'net-latency-tcp',
      section: 'What happens before the first byte',
      read: md(
        'Start with measuring: split the time into **network** and **server**. Distance cannot be removed, so there are only a few levers: fewer trips, cheaper trips, no trip at all, or a shorter distance.',
        '',
        'Put each of your ideas under one of these levers, and begin with the one that costs least to try.',
      ),
    },
  },
}
