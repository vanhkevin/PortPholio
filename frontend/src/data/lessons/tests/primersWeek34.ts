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

const TTL = 'TTL: why a DNS change takes time'
const STATUS = 'Status codes: the first digit tells you who is at fault'
const METHODS = 'Methods: safe and idempotent'
const CACHING = 'Caching: do not download it again'
const VERSIONS = 'HTTP/1.1 → HTTP/2 → HTTP/3'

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
    ttl: {
      section: TTL,
      read: md(
        'A cache keeps an answer until its TTL runs out, and only then asks again:',
        py(
          'expires = 0 + 300            # stored at t=0 with TTL 300',
          'print(299 < expires, 300 < expires)   # True False',
        ),
      ),
    },
    'status-401-403': {
      section: STATUS,
      read: '401 asks **“who are you?”** (no valid login). 403 says **“I know who you are, but no.”** First decide whether the server knows the user.',
    },
    'status-5xx': {
      section: STATUS,
      read: 'Both come from a proxy in front of your app: **502** means the app gave a broken answer (or crashed), **504** means it gave **no answer in time**.',
    },
    idempotent: {
      section: METHODS,
      read: 'Ask: if this request runs **twice**, is the result the same as once? Replacing a whole profile: yes. Adding 1 or creating an order: no.',
    },
    'cache-headers': {
      section: CACHING,
      read: '`no-cache` = keep it, but **check** with the server before use. `no-store` = **never keep** it. A check with an ETag that finds no change gets a 304 with no body.',
    },
    http2: {
      section: VERSIONS,
      read: 'HTTP/1.1: one request at a time per connection. HTTP/2: many at once on **one** TCP connection. HTTP/3: the same idea over QUIC, so a lost packet blocks only its own stream.',
    },
    'follow-redirects': {
      section: STATUS,
      read: 'Loop: look up the URL, and while the status is 301 or 302 move to `location`. Keep a **set of visited URLs** to catch loops, and count hops against the limit.',
    },
    'safe-retry-explain': {
      section: METHODS,
      read: 'Start with what a timeout really means (the work may be done), why POST is risky, then the fix: an **idempotency key** the server stores with the result.',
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
