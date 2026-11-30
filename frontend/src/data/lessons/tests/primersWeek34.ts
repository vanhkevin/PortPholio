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
const STACK_WORK = 'Where you meet stacks at work'

const HALVE = 'Halve it, again and again'
const TEMPLATE = 'The basic template'
const LOWER = 'Lower bound: the first position that fits'
const ON_ANSWER = 'Binary search on the answer'
const ROTATED = 'Rotated sorted arrays'
const MATRIX = 'A 2-D matrix is a 1-D array in disguise'
const KV_STORE = 'Time Based Key-Value Store'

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
    'lifo-print': {
      section: LIFO,
      read: md(
        'A stack is a pile of plates: you add on top and take from the top. In a Python list, the **end** is the top.',
        '',
        py('pile = ["red"]', 'pile.append("blue")', 'print(pile[-1])      # blue', 'print(len(pile))     # 2', 'print(pile.pop())    # blue', 'print(pile)          # [\'red\']'),
        '',
        'Looking (`[-1]`) leaves the plate there; `pop()` takes it away. Draw the pile after every line, and remember that `print(a, b, c)` works out its values from left to right.',
      ),
    },
    'pop-front': {
      section: LIFO,
      read: md(
        'A list keeps its items side by side, like people on numbered seats. If the person on the **last** seat leaves, nobody else moves. If the person on the **first** seat leaves, what must everyone else do to keep the seats without a gap?',
        '',
        'A line at a shop works the other way round: first come, first served. Python has a special structure for that, because both of its ends are cheap.',
      ),
    },
    'paren-end': {
      section: PAREN,
      read: md(
        'Two different things can be wrong with brackets:',
        '',
        '1. A closing bracket arrives and there is **nothing to match** it. You notice this in the middle of the text.',
        '2. Something was opened and **nobody came back** to close it. When can you notice that?',
        '',
        'For each input, walk through it and say what is still waiting on the stack when the text ends.',
      ),
    },
    'paren-trace': {
      section: PAREN,
      read: md(
        'Make a small table with two columns, the character and the stack after it. An opener is pushed; a closer removes the most recent opener.',
        '',
        py('stack = []', 'for ch in "[[]":', '    if ch == "[":', '        stack.append(ch)', '    else:', '        stack.pop()', 'print(stack)          # [\'[\']', 'print(not [], not [1])  # True False'),
        '',
        '`not` on a list asks “is it empty?”.',
      ),
    },
    'minstack-idea': {
      section: MIN_STACK,
      read: md(
        'You climb a tower and write on **every floor** the lowest temperature measured so far. When you go one floor down, the note on that floor is still right, and you measure nothing again.',
        '',
        'Compare two plans: one note for the whole tower, or one note per floor. Which one still works after you leave the floor with the lowest value? To trace such a stack, write each entry as a pair: the value, and the smallest value up to here.',
      ),
    },
    'rpn-div': {
      section: RPN,
      read: md(
        'There are two ways to cut a decimal: **down** (towards minus infinity) or **towards zero**. For positive numbers they agree; below zero they do not.',
        '',
        py('print(5 // 2, int(5 / 2))     # 2 2', 'print(-5 // 2, int(-5 / 2))   # -3 -2'),
        '',
        'Read the last line slowly: -2.5 lies between -3 and -2. Then ask which of the two directions a problem statement wants.',
      ),
    },
    'rpn-order': {
      section: RPN,
      read: md(
        'In Reverse Polish Notation the numbers come first and the operator last. The stack gives numbers back in the **opposite** order to the one they came in.',
        '',
        py('stack = ["first", "second"]', 'print(stack.pop())   # second', 'print(stack.pop())   # first'),
        '',
        'For `+` and `*` this does not matter. For `-` and `/` decide which number belongs on the left of the sign.',
      ),
    },
    'mono-cost': {
      section: MONO,
      read: md(
        'A loop inside a loop is not always n × n. Do not multiply the loops: **count the work per item**.',
        '',
        'Think of a club: every guest enters once and leaves at most once. Even if ten guests leave together at one moment, how many door movements can there be for n guests in total? To count on a concrete list, mark each item when it enters and when it leaves, and look who is still inside at the end.',
      ),
    },
    'mono-order': {
      section: MONO,
      read: md(
        'On the stack are the days that still **wait** for something warmer. A new day first sends home every waiting day that is colder than it. Only then it joins the waiting line.',
        '',
        'So ask: after that cleaning, how does the new day compare with the one just below it? And for the second question: look at what the **answer** for a day is made of. A value alone does not tell you where it stood.',
      ),
    },
    'mono-trace': {
      section: MONO,
      read: md(
        'Trace with a table: the index, the value, what is popped, the stack afterwards. The stack holds **indexes**, so translate each back to its value before comparing.',
        '',
        py('vals = [3, 1, 2]', 'stack = []', 'for i, v in enumerate(vals):', '    while stack and vals[stack[-1]] < v:', '        stack.pop()', '    stack.append(i)', 'print(stack)   # [0, 2]'),
        '',
        'Index 1 left when the 2 came, because 1 < 2. Index 0 stayed, because 3 is not smaller than 2. When code also writes an answer, it is the distance between the two indexes.',
      ),
    },
    fleet: {
      section: FLEET,
      read: md(
        'On a road with one lane nobody can overtake. Compute for each car the time it would need **alone**: distance left ÷ speed.',
        '',
        'Example with other numbers: a car 6 km from the target at speed 2 needs 3 hours; a car 12 km away at speed 6 needs 2 hours. The second would arrive earlier, but there is somebody in front of it. What happens when it catches up?',
        '',
        'Who can influence whom: does a car depend on those ahead or those behind? That tells you where to start.',
      ),
    },
    'stack-signal': {
      section: THINK_STACK,
      read: md(
        'Ask one question: **which waiting item do I need next?**',
        '',
        '- the **most recent** one → stack (undo, nested things that close in reverse order)',
        '- the **oldest** one → queue',
        '- any one, by its name → dict or set',
        '',
        'A function that calls itself also uses a stack, the one the language keeps for you, and that one has a limited size.',
      ),
    },
    'remove-adjacent': {
      section: PAREN,
      read: md(
        'After you remove a pair, two letters that were far apart can become neighbours. Instead of starting again from the left, keep what you have so far on a stack: its top is always the **current left neighbour**.',
        '',
        'For each new letter there are only two cases. Say them in words before you code. At the end, letters become text again with `join`:',
        '',
        py('print("".join(["h", "i"]))   # hi'),
      ),
    },
    'next-greater': {
      section: MONO,
      read: md(
        'Every value waits on the stack for the first bigger value to its right. When a new value arrives, it answers **all** smaller values waiting on top, one after another.',
        '',
        'Because the values are all different, you can store each answer in a dict under the value itself. Those who never got an answer are simply missing:',
        '',
        py('found = {3: 8}', 'print(found.get(3, -1), found.get(5, -1))   # 8 -1'),
      ),
    },
    'mono-explain': {
      section: MONO,
      read: md(
        'A clear explanation has five sentences: the brute force and its cost; **what the stack holds** and in which order; what happens when a new day arrives; why the total work is small (count per item, not per loop); and what is true for the days that are still waiting at the end.',
        '',
        'Say one tiny example with three temperatures while you explain. It helps you and the listener.',
      ),
    },
    'min-stack-design': {
      section: MIN_STACK,
      read: md(
        'In a design question, first show why the **obvious idea fails**. Try it: one variable for the minimum, push 5, push 2, pop. What do you know now?',
        '',
        'Then give your structure, go through every operation, and say its time and the extra memory. For the follow-up, ask whether your idea needs to change at all, or only be used once more.',
      ),
    },
  },

  'dsa-binary-search': {
    'bs-steps': {
      section: HALVE,
      read: md(
        'Each step throws away **half**. So the question is: how often can you halve n until one item is left?',
        '',
        'Useful numbers: 2¹⁰ is about a thousand. So a thousand items need about ten halvings. Now ask what happens to the count when the list becomes a thousand times bigger: is that a thousand times more halvings, or just a few more?',
      ),
    },
    'bs-trace': {
      section: TEMPLATE,
      read: md(
        'Write one row per round: `lo`, `hi`, `mid`, the value at `mid`. `//` rounds down.',
        '',
        py('nums = [1, 3, 5, 7, 9]', 'lo, hi = 0, 4', 'mid = (lo + hi) // 2', 'print(mid, nums[mid])   # 2 5', 'lo = mid + 1', 'print((lo + hi) // 2)   # 3'),
        '',
        'The loop runs while the range is not empty (`lo <= hi`). If the value does not exist, keep going until the range **is** empty and note where `lo` ended up.',
      ),
    },
    'bs-sorted': {
      section: HALVE,
      read: md(
        'You look up a word in a paper dictionary: open it in the middle and throw away one half **without looking at it**. What must be true about the pages so that this is allowed?',
        '',
        'Now shuffle the pages. Follow the algorithm by hand: it does not know that the pages are shuffled, so it does exactly the same.',
      ),
    },
    'bs-plusone': {
      section: TEMPLATE,
      read: md(
        'A loop only ends if **every round makes the range smaller**. Check the smallest dangerous case: two neighbours, such as `lo = 7`, `hi = 8`.',
        '',
        py('print((7 + 8) // 2)   # 7'),
        '',
        'The middle rounds down to the left one. Now apply each possible update of `lo` and see whether the range is really smaller than before.',
      ),
    },
    'lower-bound': {
      section: LOWER,
      read: md(
        '`bisect_left(a, x)` answers: at which index would `x` have to go so that everything before it is **smaller**? `bisect_right` goes **after** all equal values.',
        '',
        py('from bisect import bisect_left, bisect_right', 'b = [10, 20, 20, 40]', 'print(bisect_left(b, 20), bisect_right(b, 20))   # 1 3', 'print(bisect_left(b, 30))                        # 3'),
        '',
        'The second line of output shows that the value does not have to exist. What do the two positions of the same value tell you about the items between them?',
      ),
    },
    'lower-hi': {
      section: LOWER,
      read: md(
        'In this template the range `[lo, hi]` always contains **every possible answer**. Two checks follow from that:',
        '',
        '1. List all possible answers for a list of 4 items. Include the case that nothing in the list fits.',
        '2. When the check at `mid` succeeds, is `mid` still a possible answer? Never throw away something that could be the result.',
      ),
    },
    'answer-monotonic': {
      section: ON_ANSWER,
      read: md(
        'Sometimes you do not search in a list but among **possible answers**. Write for each candidate “does it work?”:',
        '',
        '`no no no no yes yes yes`',
        '',
        'If the answers change only once, you can search for the border by halving. Think about why that is true for the problem. For the range, ask two questions: what is the smallest candidate that makes any sense, and from which candidate on does more **not help any more**?',
      ),
    },
    'koko-cost': {
      section: ON_ANSWER,
      read: md(
        'Cost = number of candidates you try × cost of one check. Halving a range of size R tries about log R candidates. What does one check have to look at?',
        '',
        'Hours for one pile are rounded **up**. This trick rounds up with whole numbers:',
        '',
        py('print((7 + 3 - 1) // 3)   # 3', 'print((6 + 3 - 1) // 3)   # 2'),
        '',
        '7 bananas at speed 3 need 3 hours, 6 bananas need exactly 2.',
      ),
    },
    'rotated-min': {
      section: ROTATED,
      read: md(
        'A rotated sorted array goes up, **drops once**, and goes up again: `[6, 8, 1, 3]`. The smallest value stands right after the drop.',
        '',
        'In a normal sorted piece, the value further right is bigger. So compare the middle with the **right end**: if that rule is broken, where must the drop be? If it is not broken, can the middle itself be the smallest?',
      ),
    },
    'matrix-index': {
      section: MATRIX,
      read: md(
        'Read the matrix like a book: row after row. With a fixed number of columns, `divmod` turns a position into row and column, both counted from 0:',
        '',
        py('print(divmod(5, 3))   # (1, 2)', 'print(divmod(6, 3))   # (2, 0)'),
        '',
        'With 3 columns, position 5 is row 1, column 2. Remember to divide by the number of **columns**, not rows.',
      ),
    },
    'bs-overflow': {
      section: TEMPLATE,
      read: md(
        'In many languages a whole number has a fixed size, like a car’s mileage counter with a fixed number of digits. A 32-bit number ends a little above 2.1 billion. Two numbers may each fit while their **sum** does not.',
        '',
        'Other languages simply use more memory when a number grows. Which kind is Python?',
        '',
        py('print(2 ** 40)   # 1099511627776'),
      ),
    },
    'bs-signal': {
      section: KV_STORE,
      read: md(
        'Two signals for binary search:',
        '',
        '- the data is **already sorted** (often by time, because new entries arrive later)',
        '- you want the **smallest (or biggest) value that works**, and “works” changes only once',
        '',
        'For “the latest entry not after t”, think of a diary: find the place where t would be written, then look at the entry just before it.',
      ),
    },
    'first-bad-version': {
      section: LOWER,
      read: md(
        'Write the versions as a row: `good good good bad bad`. You search the **first** place where the answer becomes “bad”. It is the lower bound, with a question instead of a comparison.',
        '',
        'Decide for each result which versions are still possible: a bad version could itself be the first; a good one certainly is not. When only one candidate is left, you are done.',
      ),
    },
    'int-sqrt': {
      section: ON_ANSWER,
      read: md(
        'You look for the **biggest** whole number whose square is not too big. “m · m ≤ x” is true for small m and false from some point on, so it changes once.',
        '',
        'When a candidate works, remember it and try bigger ones; when it does not, go smaller. Test by hand with 0, 1 and 8 (the result for 8 is 2, because 3 · 3 is already 9).',
      ),
    },
    'bs-answer-explain': {
      section: ON_ANSWER,
      read: md(
        'Structure your answer as four questions: **What am I searching for?** **Between which two values, and why exactly those?** **How do I check one candidate?** **Why may I throw away half?**',
        '',
        'Finish with the cost: how many candidates, times the cost of one check. Say the word that describes “once it works, it keeps working”.',
      ),
    },
    'bs-bugs-explain': {
      section: TEMPLATE,
      read: md(
        'Group the bugs by the line they live in: the **start** of the range, the **loop condition**, the **middle**, the **updates**. And one that is not in the code at all: what you assume about the data.',
        '',
        'Then show how you protect yourself: one template you know well, and a short list of small inputs you always try.',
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
      section: STACK_WORK,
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
