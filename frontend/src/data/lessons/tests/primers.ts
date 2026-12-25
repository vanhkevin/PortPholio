import type { Primer } from '../types'
import { WEEK_3_4_PRIMERS } from './primersWeek34'

// "Learn first" for every question: the idea it needs, explained simply with a small example,
// and the lesson part that teaches it. A primer teaches the idea, not the answer — it is shared
// by both questions of a concept, so it must not give either one away.
//
// Keyed by test id (a lesson id or `mock-<date>`), then by concept (multiple choice) or item id
// (coding and interview). `section` is an item of the lesson outline; `check:lessons` checks that
// it exists and that every `print` in the examples prints what its `# comment` says.

const md = (...lines: string[]) => lines.join('\n')
const py = (...lines: string[]) => ['```python', ...lines, '```'].join('\n')

const HASH_CORE = 'The core move: trade memory for time'
const CANONICAL = 'Canonical keys: grouping things that “look the same”'
const PREFIX = 'Prefix and suffix passes'
const BEFORE_FIRST_BYTE = 'What happens before the first byte'
const TCP_COST = 'TCP is reliable — but it has a cost'
const TP_LOOPS = 'Two indexes instead of two loops'
const TP_PROOF = 'Why it is correct'
const THREE_SUM = '3Sum: sort, fix one, two pointers for the rest'
const CONTAINER = 'Container With Most Water: move the shorter side'
const TRAP = 'Trapping Rain Water: the lower wall decides'
const WINDOW = 'A window that moves'
const REPLACE = 'Longest Repeating Character Replacement'
const MINWIN = 'Minimum Window Substring: grow, then shrink'
const DEQUE = 'Sliding Window Maximum: a monotonic queue'
const UDP_SECTION = 'UDP: just send it'
const QUIC_SECTION = 'QUIC: reliability on top of UDP'
const TLS_SECTION = 'TLS: three promises'
const KEYS_SECTION = 'Two kinds of keys'
const BROWSER_SECTION = 'What the browser checks — and what TLS does not hide'

const HASH_TABLE = md(
  'A hash table is like a wall of mailboxes. The **hash** of a key is a number that tells you which box to open, so you go straight there instead of checking every box — that is the O(1).',
  '',
  'Sometimes two keys get the same box: a [[collision]]. Then that box holds several keys, and Python must check them one by one. One collision is cheap. Now imagine **every** key landing in the same box: how many checks would one lookup need?',
)

export const TEST_PRIMERS: Record<string, Record<string, Primer>> = {
  ...WEEK_3_4_PRIMERS,
  'dsa-graphs': {
    'gr-model': {
      section: 'Dots and lines: find the graph first',
      read: 'An adjacency list stores only the connections that **exist**. Compare it with what you would store otherwise: multiply the numbers. Then take one edge and walk it from each side: does the list of **each** end know about the other?',
    },
    'gr-visited': {
      section: 'Visit everything once',
      read: '`seen` has two jobs: it stops circles, and it keeps the same work from being done twice. Take three friends who all know each other and follow the queue step by step: who is added, by whom, and how often? One walk reaches everything that is connected to its start.',
    },
    'gr-bfs': {
      section: 'Fewest steps: BFS goes in rings',
      read: 'Drop a stone into water: the rings grow in all directions at the same speed, so the ring reaches near things first. With two stones, each point is reached by the ring of the nearer stone. Write the numbers of the rings on paper.',
    },
    'gr-topo': {
      section: 'What must come first: topological order',
      read: 'Getting dressed: socks come before shoes, but a hat can come at any time. Something can start when it waits for **nothing** that is not done yet. Now think of two tasks that each wait for the other: when can they start?',
    },
    'gr-union': {
      section: 'Union-find: are these two connected?',
      read: 'Think of clubs with one leader each. At first every person is a club of one. A connection between two clubs makes one club out of them. What changes when both people are members of the same club already? Keep a count of the clubs.',
    },
    'gr-tool': {
      section: 'Which tool?',
      read: 'Read what the question asks for: the number of steps, a sum of costs, an order, or only yes or no. Then ask where a search could **start** so that one walk answers everything, not one walk for each cell.',
    },
    'two-tables': {
      section: 'Visit everything once',
      read: 'Guests are nodes, and a dislike is an edge. Remember more than “seen”: remember the **table** of each guest in a dict. A line of people is easy: 0, 1, 0, 1. What happens when the line closes to a circle of 3, or of 4?\n\n```python\nprint([1 - t for t in (0, 1)])  # [1, 0]\n```\n\nAlso remember that the graph can have several separate parts.',
    },
    'gr-explain': {
      section: 'Fewest steps: BFS goes in rings',
      read: 'Answer in this order: 1. nodes and edges, 2. which search and why, 3. when you may stop, 4. the numbers: how many people are on each level if everybody knows 200 others? Then look for a way to make the biggest number disappear. Two people who walk towards each other meet in the middle.',
    },
  },
  'dsa-backtracking': {
    'bt-copy': {
      section: 'Choose, explore, undo',
      read: 'A list has one body, and several names can point to it. `a[:]` makes a second body with the same items:\n\n```python\na = [1]\nb = a\nc = a[:]\na.append(2)\nprint(b, c)  # [1, 2] [1]\n```\n\nThere is only one `path` in a backtracking solution. Follow what happens to it after a result was saved.',
    },
    'bt-start': {
      section: 'Where may the next choice start?',
      read: '`start` says which items the next step may use. Write the first two levels of the tree for `a, b, c` by hand. Then ask: may the item I just used come again? May an **earlier** item come again?',
    },
    'bt-size': {
      section: 'Where may the next choice start?',
      read: 'Count the choices of one step, then multiply over all steps. Three coins, each heads or tails: 2 · 2 · 2 = 8. Three people in a row: 3 for the first place, 2 for the second, 1 for the last: 3 · 2 · 1 = 6. Which of the two does your question look like?',
    },
    'bt-prune': {
      section: 'Stop early: pruning',
      read: 'A pruning rule is a promise: “below this point there is no answer”. Try to break the promise with a small example. What can still be added later, and what do you know about the items that come after this one?',
    },
    'bt-duplicates': {
      section: 'The same answer twice',
      read: 'There are two different situations: two equal values **next to each other in one path**, and two equal values as **alternatives in the same loop**. Draw the tree for `[5, 5]` and write the subset in each box. Which box is there twice?',
    },
    'bt-undo': {
      section: 'Walk on a grid, and clean up behind you',
      read: 'Ask who the mark is for. If it says “**this path** is using the cell”, it ends together with the path. If it says “the cell is **finished** for the whole task”, it can stay. Read the task and decide which sentence fits.',
    },
    'ip-addresses': {
      section: 'Cut a string into pieces',
      read: "The choice is where the next piece ends:\n\n```python\ns = \"1921\"\nprint([s[0:end] for end in (1, 2, 3)])  # ['1', '19', '192']\n```\n\nCheck a piece before you follow it. Think about which pieces can never become right by adding one more digit, and about what `int(\"01\")` would hide from you.",
    },
    'bt-explain': {
      section: 'N-Queens: check before you place',
      read: 'Use the four questions of every backtracking problem: 1. What is **one choice**? 2. When is the path a finished answer? 3. How do I see quickly that a choice is not allowed? 4. How big is the tree? Then add one idea: does it matter **which** empty cell you fill first?',
    },
  },
  'dsa-heap': {
    'heap-order': {
      section: 'A tree inside a list',
      read: 'The heap rule speaks only about a parent and its children. Two items next to each other in the list can be in any order. To follow a push, use the index of the parent:\n\n```python\nprint([(i - 1) // 2 for i in range(1, 8)])  # [0, 0, 1, 1, 2, 2, 3]\n```\n\nSo index 5 and index 6 have the same parent, index 2.',
    },
    'heap-cost': {
      section: 'The best item, while new items keep coming',
      read: 'Look at the table row by row: a heap is fast for one kind of question only. For a plan with several steps, write the cost of each step and keep the biggest. Remember that making a heap from a finished list and pushing the items one by one do not cost the same.',
    },
    'heap-ties': {
      section: 'heapq in practice',
      read: 'Python compares tuples from left to right and stops at the first difference:\n\n```python\nprint((1, 9) < (2, 0), (2, 5) < (2, 7))  # True True\n```\n\nAsk yourself what is compared when the first values are equal, and whether Python can compare those values at all.',
    },
    'top-k': {
      section: 'Top k: keep only k items',
      read: 'Think of a team with k places. A new player gets in only by beating the **weakest** player of the team. A min-heap shows you exactly that player. After each step, write down who is in the team.',
    },
    'two-heaps': {
      section: 'Two heaps: the running median',
      read: 'Take `1, 3, 5, 15` and cut it in the middle: `1, 3` and `5, 15`. Which number of each half is next to the cut? With an odd number of items one half has one more, and the middle belongs to that half.',
    },
    'heap-or-not': {
      section: 'The best item, while new items keep coming',
      read: 'Ask two questions: do I always want the **best** item, or a certain one? And do items arrive while I am taking others out? A heap needs a yes to the first question, and it is most useful with a yes to the second.',
    },
    'spread-letters': {
      section: 'Always take the best one that is ready',
      read: 'The heap holds only what you may use **now**. Something you have just used can wait outside for a moment and go back later. To make the largest count come out first, store it as a negative number:\n\n```python\nimport heapq\nh = [(-1, "x"), (-4, "y")]\nheapq.heapify(h)\nprint(h[0])  # (-4, \'y\')\n```',
    },
    'heap-explain': {
      section: 'Two heaps: the running median',
      read: 'Treat it as two problems and answer the same questions for each: 1. What does the structure hold? 2. What is on its top? 3. What happens when a new score arrives, and what does it cost? 4. How much memory does it need after a year?',
    },
  },
  'dsa-tries': {
    'end-flag': {
      section: 'Word or only a prefix?',
      read: 'A trie is made of paths. After inserting `"tea"`, the letters t, e and a each have a node, so the path t → e exists too. Ask yourself: what in the node could tell you that somebody really inserted a word that stops here?',
    },
    'trie-cost': {
      section: 'What it costs, and when a set is enough',
      read: 'Follow the code of `find`: how many times does its loop run? Look at what the loop goes over, and at what it never touches.',
    },
    'trie-or-set': {
      section: 'What it costs, and when a set is enough',
      read: 'A set uses the hash of the **whole** value, and similar strings get completely different hashes. So a set knows only complete strings:\n\n```python\nwords = {"card", "care"}\nprint("card" in words, "car" in words)  # True False\n```\n\nFor each feature ask: is the question about a complete string or about a part of it?',
    },
    'autocomplete': {
      section: 'Autocomplete: walk down, then collect',
      read: 'Everything below a node starts with the letters on the path to that node. DFS visits the children in the order they are stored and finishes one child before it goes to the next. Remember: a node can be the end of a word and still have children.',
    },
    'wildcard': {
      section: 'A wildcard: try every child',
      read: 'With a normal letter you know where to go. With a wildcard you do not know, so think of the number of paths that are still possible. If each node has 3 children, how many nodes are there after one unknown letter? After two?',
    },
    'prune': {
      section: 'Word Search II: many words, one walk',
      read: 'Words with the same beginning share nodes, so the shared part exists only once. Draw `"in"` and `"inn"` on paper: how many nodes are new for the second word? Now think of a walk that reaches a letter with no node.',
    },
    'short-ids': {
      section: 'How many words start with…',
      read: 'A node can store more than the flag: for example how many words passed through it. Insert `"car"` and `"cat"`: the nodes c and a were passed twice, r and t once. What does a small count tell you about the prefix that ends there?',
    },
    'trie-explain': {
      section: 'What it costs, and when a set is enough',
      read: 'Structure your answer: 1. What exactly is the question the data structure must answer? 2. For each option: the cost of a prefix lookup, of adding a name, and the memory. 3. Your choice and what could change it. 4. What happens when the user has typed only one letter?',
    },
  },
  'dsa-arrays-hashing': {
    'tuple-key': {
      section: CANONICAL,
      read: md(
        'A dict key must never change, so Python only accepts **hashable** (unchangeable) values as keys. A list can change; a tuple cannot:',
        '',
        py('print(hash((1, 2)) == hash((1, 2)))  # True'),
      ),
    },
    'one-zero': {
      section: PREFIX,
      read: md(
        'The answer at index i multiplies **every other** number. Any product that includes a `0` is `0`. So for each index, ask: does the product of the others still contain a zero?',
      ),
    },
    'consecutive-start': {
      section: 'Longest Consecutive Sequence',
      read: md(
        'A run like `1, 2, 3, 4` should be counted only **once**, from its first number. How can you tell from a set, in O(1), that `x` is the first number of its run?',
      ),
    },
    'bucket-size': {
      section: 'Bucket sort: top-k in O(n)',
      read: md(
        'Bucket `c` holds the values seen exactly `c` times. What is the largest count possible in a list of n items, and what index does that bucket need?',
        '',
        py('print(len([0] * 4), list(range(4))[-1])  # 4 3'),
      ),
    },
    'two-sum-sort': {
      section: 'Two Sum with a hash map',
      read: md(
        'Two Sum returns **indexes**. A dict lets you ask “have I seen `target - x`, and where?” in O(1). Sorting moves every number away from its original index. What does the lookup key need to be, and what should it give back?',
      ),
    },
    'hash-worst': {
      section: HASH_CORE,
      read: md(
        'A hash map turns a key into a bucket number. Usually each bucket holds one or two items, so a lookup is O(1) on **average**. What happens to a lookup if many keys land in the same bucket?',
      ),
    },
    'subarray-sum-k': {
      section: PREFIX,
      read: md(
        'A [[prefix sum]] is the running total. The sum of a [[subarray]] is the **difference of two prefix sums**:',
        '',
        py(
          'prefix = [3, 7, 14, 16]       # running totals of [3, 4, 7, 2]',
          'print(prefix[2] - prefix[0])  # 11',
        ),
        '',
        'So “a subarray ending here sums to k” means “I have seen the prefix sum `running - k` before”: a dict lookup, counted.',
      ),
    },
    'two-sum-ladder': {
      section: HASH_CORE,
      read: md(
        'Give three steps, each with time and memory: brute force over every pair, one pass with a dict of value → index, and sort + two pointers (when memory matters). Say what each one trades.',
      ),
    },
  },

  'net-latency-tcp': {
    ttfb: {
      section: BEFORE_FIRST_BYTE,
      read: '**Count the round trips and multiply by the RTT**, then add DNS and server time. Example: 5 round trips at 40 ms = 200 ms plus server time.',
    },
    'bandwidth-small': {
      section: 'Two different numbers',
      read: md(
        'Sending time is **size ÷ bandwidth** (1 byte = 8 bits). Compare it with the round-trip cost:',
        py(
          'size_kbit = 50 * 8          # 50 KB, sent at 10 Mbit/s',
          'print(size_kbit / 10_000 * 1000, "ms")  # 40.0 ms',
        ),
      ),
    },
    'three-way': {
      section: BEFORE_FIRST_BYTE,
      read: 'Each side picks a starting **sequence number**, and a number is only safe once the other side ACKs it. Count the messages needed so that **both** numbers are sent and confirmed.',
    },
    'slow-start-count': {
      section: 'Slow start',
      read: md(
        'Add one window per round trip, doubling each time, until the total is big enough. With a first window of 10 KB:',
        py(
          'window, sent, trips = 10, 0, 0',
          'while sent < 60:',
          '    sent += window; window *= 2; trips += 1',
          'print(trips, sent)          # 3 70',
        ),
      ),
    },
    hol: {
      section: 'Head-of-line blocking',
      read: 'TCP delivers bytes **in order**, so one lost packet makes everything behind it wait, like a queue behind someone who lost their ticket. QUIC keeps order **per stream** instead.',
    },
    'keep-alive': {
      section: TCP_COST,
      read: 'A new connection pays the TCP and TLS handshakes and then slow start. [[keep-alive|Keep-alive]] and [[connection pool|pools]] keep connections open and “warm”, so that cost is paid once.',
    },
    'type-url': {
      section: BEFORE_FIRST_BYTE,
      read: 'Answer as a **timeline**: DNS, TCP, TLS, request, each with its round trips. Then add slow start for a big response, and pick one RTT (say 50 ms) to total it up.',
    },
  },

  'dsa-two-pointers': {
    'tp-why-left': {
      section: TP_PROOF,
      read: md(
        'A pointer may move only when its number is **proven useless**. Test it against its **best possible partner** among the numbers still between `l` and `r`. If even that partner fails, every partner fails, and the number can go for good.',
        '',
        'That promise, “if an answer exists, it is still between `l` and `r`”, is the loop’s [[invariant]].',
      ),
    },
    'tp-sorted': {
      section: TP_PROOF,
      read: md(
        'The proof relies on one fact: every number between `l` and `r` is at least `nums[l]` and at most `nums[r]`. Only sorted data makes that true.',
        '',
        'For pairs in **unsorted** data, Week 1 has a tool that needs no order at all.',
      ),
    },
    'three-dupes': {
      section: THREE_SUM,
      read: md(
        'Sorting puts **equal values next to each other**:',
        '',
        py(
          'nums = sorted([3, 1, 3, 2, 1])',
          'print(nums)                # [1, 1, 2, 3, 3]',
        ),
        '',
        'If two first numbers are equal, would the search after them find anything new?',
      ),
    },
    'container-move': {
      section: CONTAINER,
      read: md(
        'Area = width × the height of the **shorter** line. Every move makes the width one smaller, so a move can only win if the height can grow. Which line limits the height now?',
      ),
    },
    'trap-side': {
      section: TRAP,
      read: md(
        'The water at a bar is set by the **lower** of its two walls. If you already know the other side has a wall at least as high, this side’s water level is settled. On which side can you be sure of that?',
      ),
    },
    'tp-signals': {
      section: TP_LOOPS,
      read: md(
        'Two pointers work when one comparison lets you **drop an item for good**: sorted data, a question about both ends, or work that must happen in place.',
        '',
        'Other jobs have other tools: counting and grouping use a [[hash map]], “the k largest” uses a heap.',
      ),
    },
    'sorted-squares': {
      section: TP_LOOPS,
      read: md(
        'Negative numbers turn big when squared, so the squares are big at **both ends** and small in the middle:',
        '',
        py(
          'nums = [-5, -2, 1, 4]',
          'print([x * x for x in nums])  # [25, 4, 1, 16]',
        ),
        '',
        'The biggest square left is always at an end. Where in the answer does it go?',
      ),
    },
    'two-pointer-proof': {
      section: TP_PROOF,
      read: md(
        'A proof for a pointer loop has three parts: the fact you rely on (sorted order), why each move is safe (use the best possible partner), and the [[invariant]] that holds before every step. End with the cost: steps and memory.',
      ),
    },
  },
  'dsa-sliding-window': {
    'sw-cost': {
      section: WINDOW,
      read: md(
        'Brute force checks every start and end: about n²/2 substrings, and checking one costs more again. For the window, do not multiply the two loops blindly: count how many times **each pointer** can move in total. Both only move forward and neither can pass the end.',
      ),
    },
    'sw-not': {
      section: WINDOW,
      read: md(
        'A window has a **fixed** size when the question names the length (“every k days”); otherwise it grows and shrinks. Shrinking is only safe when removing an item always moves you **towards** the rule: with positive numbers, removing one lowers the sum. What does removing a **negative** number do?',
      ),
    },
    'replace-valid': {
      section: REPLACE,
      read: md(
        'Keep the most common letter and change the others. So the changes a window needs are:',
        '',
        py(
          'window = "ABBB"',
          'print(len(window) - max(window.count(c) for c in window))  # 1',
        ),
        '',
        'The window is valid when that number is at most `k`.',
      ),
    },
    'minwin-shrink': {
      section: MINWIN,
      read: md(
        'For the **shortest** window the order is the reverse of “longest”: first grow until the window has everything, then shrink as long as it still has everything. Which state must the window be in before `l` may move?',
      ),
    },
    'deque-pop': {
      section: DEQUE,
      read: md(
        'The deque keeps values **decreasing** from front to back. A value that is smaller than a newer one, and leaves the window earlier, can never be the maximum again. Which values does the new one make useless?',
      ),
    },
    'sw-rule': {
      section: WINDOW,
      read: md(
        'Every variable window is built around one **rule** that says when the window is valid, for example “no letter twice” or “sum at most k”. The rule decides when `l` moves and what the answer is.',
      ),
    },
    'two-distinct': {
      section: WINDOW,
      read: md(
        'Count the letters in the window with a dict. The number of **different** letters is the number of keys, as long as you delete a key when its count reaches 0:',
        '',
        py(
          'counts = {"a": 1, "b": 2}',
          'counts["a"] -= 1',
          'if counts["a"] == 0:',
          '    del counts["a"]',
          'print(len(counts))         # 1',
        ),
      ),
    },
    'window-template': {
      section: WINDOW,
      read: md(
        'Explain the template in three steps: what you add on the right, the rule that makes `l` move, and when you update the answer. Finish with the cost: how many times can each pointer move?',
      ),
    },
  },

  'net-udp-tls': {
    'udp-use': {
      section: UDP_SECTION,
      read: 'Ask: **must every byte arrive, in order** (a file, a database write)? Or is **late data useless** (a call, a game)? TCP is perfect for the first and painful for the second.',
    },
    'dns-udp': {
      section: UDP_SECTION,
      read: 'Count round trips × RTT: the question and answer cost one, and each setup step before them (TCP handshake, TLS handshake) costs one more.',
    },
    'quic-why': {
      section: QUIC_SECTION,
      read: 'TCP is built into every OS and inspected by routers and firewalls, so changing it takes years. UDP passes almost everywhere, so a protocol **inside the app** on top of UDP can ship with a browser update.',
    },
    'tls-three': {
      section: TLS_SECTION,
      read: 'Picture three attackers on the Wi-Fi: one **reads** your data, one **pretends** to be the bank, one **changes** your messages. TLS has one answer for each.',
    },
    'sym-asym': {
      section: KEYS_SECTION,
      read: 'Symmetric ciphers are fast; public-key maths is slow. So TLS uses public keys only in the handshake, then fast symmetric keys for every byte.',
    },
    'verify-false': {
      section: BROWSER_SECTION,
      read: 'A certificate error means one of the checks failed: chain, name or expiry. `verify=False` silences **all** of them, so you may be talking to an attacker. Fix the cause instead.',
    },
    'tcp-or-udp': {
      section: UDP_SECTION,
      read: 'Give the trade-off (reliable and ordered vs no setup and no waiting), one real example each, then say what QUIC adds on top of UDP.',
    },
  },

  'mock-2026-11-22': {
    'first-unique': {
      lessonId: 'dsa-arrays-hashing',
      section: HASH_CORE,
      read: md(
        '“The first item that appears exactly once” needs two facts per item: **how often** it appears (you only know that after seeing the whole input) and **where** it is (order). One pass cannot know a count before it has seen everything, so use two passes: count first, then walk again in order.',
        '',
        '`Counter` counts in one line, and a missing key counts as 0:',
        '',
        py(
          'from collections import Counter',
          'c = Counter("banana")',
          'print(c["a"], c["b"], c["z"])   # 3 1 0',
        ),
      ),
    },
    'hash-o1': {
      lessonId: 'dsa-arrays-hashing',
      section: HASH_CORE,
      read: md(
        HASH_TABLE,
        '',
        'A full answer covers: how a key becomes a slot, why it is O(1) on average and not always, what many collisions do, what happens when the table grows, and which keys are allowed.',
      ),
    },
    'far-api': {
      lessonId: 'net-latency-tcp',
      section: BEFORE_FIRST_BYTE,
      read: md(
        'Start by splitting the 600 ms: how much is server time, and how much is waiting on the network? Then count the round trips of a new HTTPS connection and multiply by a trans-Pacific RTT (about 150–200 ms).',
        '',
        'Fixes come in three groups: reuse connections, make fewer calls, and move closer to the users.',
      ),
    },
  },
  'mock-2026-11-29': {
    'is-subsequence': {
      lessonId: 'dsa-two-pointers',
      section: TP_LOOPS,
      read: md(
        'This is the **same-direction** shape, but over two strings: one pointer in `s`, one in `t`. The pointer in `t` moves every step; the pointer in `s` only moves when it finds what it is looking for.',
        '',
        'Why is it safe to take the **first** match you see? Matching a character of `s` as early as possible leaves the most of `t` for the characters still to come — a later match could never leave more.',
        '',
        'Before coding, try the edge cases by hand: an empty `s`, an empty `t`, and a repeated letter like `"aa"`.',
      ),
    },
    'tp-vs-sw': {
      lessonId: 'dsa-sliding-window',
      section: WINDOW,
      read: md(
        'Start with what the two patterns share: both replace nested loops with indexes that only move forward, so both are usually O(n). Then give the **signals** that tell them apart: what the input looks like (sorted? contiguous?), which way the pointers move, and what the answer is (a pair, or a part).',
        '',
        'Use one known problem for each. A great answer also says when a window **fails** — think about what negative numbers do to a sum.',
      ),
    },
    'wifi-https': {
      lessonId: 'net-udp-tls',
      section: BROWSER_SECTION,
      read: md(
        'Answer in three parts:',
        '',
        '1. **Visible**: what the network needs to deliver the traffic (the “address on the envelope”), plus sizes and timing.',
        '2. **Hidden**: everything inside the HTTP messages, encrypted with the session key, with changes detected.',
        '3. **Not fooled**: how the [[certificate]] checks stop a fake bank, and what [[forward secrecy]] adds.',
      ),
    },
  },
  'mock-2027-01-10': {
    'buildable-word': {
      lessonId: 'dsa-tries',
      section: 'Word or only a prefix?',
      read: md(
        'In a [[trie]], the path from the root to a node spells a prefix, and the flag of the node says if that prefix is also a word. Words with the same beginning share their path.',
        '',
        'Draw `a`, `ap`, `appl` and mark where the words end. How far can you walk from the root if **every** node on the way must be marked?',
        '',
        'Comparing two strings with `<` uses alphabetical order:',
        '',
        py('print("apple" < "apply")   # True'),
      ),
    },
    'kth-in-bst': {
      lessonId: 'dsa-trees',
      section: 'Binary search trees',
      read: md(
        'The three DFS orders visit the same nodes in a different order. For a [[binary search tree|BST]], one of them gives the values in a very useful order. Try it on a tree with root 5 and the children 3 and 8.',
        '',
        'For the second part, think about one node: which number about its **left subtree** would it need, to decide between left and right without counting?',
      ),
    },
    'memory-slow': {
      lessonId: 'os-processes-threads',
      section: 'A program is a file; a process is a program running',
      read: md(
        'Every process sees its own memory, cut into **pages** (usually 4 KB). The OS remembers where each page really is: in RAM, or on disk. Touching a page that is not in RAM is a [[page fault]].',
        '',
        'Imagine a desk with space for 4 books while your work needs 6, and the others are in the library across the street. How much do you read, and how much do you walk?',
        '',
        'Use the symptoms in the question as evidence: who is busy, who is waiting? Then answer in the order cause → check → fix.',
      ),
    },
  },
  'mock-2027-01-17': {
    'furthest-building': {
      lessonId: 'dsa-heap',
      section: 'Top k: keep only k items',
      read: md(
        'A min-heap with the k largest numbers shows you the **weakest** of them at the top. When a new number arrives and the heap is too full, the weakest one leaves:',
        '',
        py(
          'import heapq',
          'h = [5, 8]',
          'heapq.heapify(h)',
          'print(heapq.heappushpop(h, 6), sorted(h))   # 5 [6, 8]',
        ),
        '',
        'Now read the task again: what do you have only a limited number of, and who has to give up their place when it runs out?',
      ),
    },
    'job-starvation': {
      lessonId: 'dsa-heap',
      section: 'heapq in practice',
      read: md(
        'Start with what you would push into the [[heap]]. Two jobs can have the same priority: what decides then, and can Python compare the jobs themselves?',
        '',
        'Then play a day where a new urgent job arrives every minute and each job takes one minute. When does the low-priority job from the morning run?',
        '',
        'For the fix, think about what should **change while a job waits**.',
      ),
    },
    'last-ticket': {
      lessonId: 'os-processes-threads',
      section: 'Race conditions: when sharing goes wrong',
      read: md(
        '`if tickets > 0: tickets -= 1` looks like one action, but the computer does several: read, compare, read, subtract, write. Write the steps of two threads in two columns and look for an order that gives a wrong result. That is a [[race condition]].',
        '',
        'Then decide which steps belong together, and who is protected by a [[mutex|lock]] that lives in the memory of one process.',
      ),
    },
  },
  'mock-2027-01-24': {
    'unique-letters': {
      lessonId: 'dsa-backtracking',
      section: 'Choose, explore, undo',
      read: md(
        'Every word is one decision: take it or leave it. When you try a word, you must see at once if it shares a letter with the letters used so far. Sets answer that with `&`:',
        '',
        py(
          'used = set("dog")',
          'print(used & set("cat"), used & set("go") == {"g", "o"})   # set() True',
        ),
        '',
        'Remember the third step of [[backtracking]]: what must `used` look like again after a word was tried?',
      ),
    },
    vans: {
      lessonId: 'dsa-backtracking',
      section: 'Stop early: pruning',
      read: md(
        'Count before you fix: how many choices does one parcel have, and how does that number multiply with more parcels?',
        '',
        'Then look for places to cut ([[pruning]]). Which branches are certainly bad? Which two branches are exactly the same? Which order shows mistakes as early as possible?',
        '',
        'For 200 parcels ask another question: do you need the **best** answer, or is a **good** one enough?',
      ),
    },
    'frozen-transfer': {
      lessonId: 'os-processes-threads',
      section: 'Locks fix it — and can cause deadlocks',
      read: md(
        'Two people meet at a narrow door. Each holds one half of the key and waits for the other half. Nobody does anything wrong, but nobody can go on: a [[deadlock]].',
        '',
        'Write two transfers in opposite directions in two columns and let them run line by line in turns. Who holds what, and who waits for what?',
        '',
        'For the fix, look for a rule: if **every** thread follows it, a circle of waiting cannot appear.',
      ),
    },
  },
}
