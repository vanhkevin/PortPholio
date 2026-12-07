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
      read: md(
        'To estimate when the first byte arrives, **count the round trips and multiply by the RTT**, then add DNS time and server time.',
        '',
        'On a new HTTPS connection the steps are: DNS (skip it if cached) → TCP handshake → TLS handshake → the request. The lesson lists how many round trips each step costs, and the TLS version changes one of them.',
        '',
        'Example of the sum: RTT 40 ms and 5 round trips → 5 × 40 = 200 ms, plus the server’s time.',
      ),
    },
    'bandwidth-small': {
      section: 'Two different numbers',
      read: md(
        'Two different numbers set the speed: [[bandwidth]] (bits per second) and [[latency]] (how long one trip takes). The time to push the data onto the line is **size ÷ bandwidth** — and 1 byte = 8 bits:',
        '',
        py(
          'size_kbit = 50 * 8          # 50 KB',
          'mbit_per_s = 10',
          'print(size_kbit / (mbit_per_s * 1000) * 1000, "ms")  # 40.0 ms',
        ),
        '',
        'Compare that with what the round trips cost. Whichever is bigger decides which change helps.',
      ),
    },
    'light-floor': {
      section: 'Distance and the speed of light',
      read: md(
        'Light in fibre travels about 200,000 km per second — that is **200 km per millisecond**. A round trip goes there **and back**, so double the distance:',
        '',
        py(
          'km = 3_000',
          'print(2 * km / 200, "ms")   # 30.0 ms',
        ),
        '',
        'This is a floor, not a typical value: real routes are longer than a straight line, and every router and queue on the way adds time.',
      ),
    },
    'three-way': {
      section: BEFORE_FIRST_BYTE,
      read: md(
        'TCP gives every byte a **sequence number**, so the other side can put bytes in order and say what is missing. Each side picks its own starting number, and a number is only safe to use after the other side has confirmed it.',
        '',
        'The receiver confirms with an **ACK** that names the next byte it expects — like saying “I have pages 1–40, send page 41”.',
        '',
        'Think about how many messages are needed so that **both** sides’ numbers are sent and confirmed.',
      ),
    },
    'slow-start-count': {
      section: 'Slow start',
      read: md(
        'A new TCP connection does not know how fast the network is, so it starts with a small [[congestion window]] and **doubles** it after every round trip. To count the round trips for a size, keep adding windows until the total is big enough. (Here the first window is 10 KB to keep the numbers easy.)',
        '',
        py(
          'window, sent, trips = 10, 0, 0',
          'while sent < 60:',
          '    sent += window',
          '    window *= 2',
          '    trips += 1',
          'print(trips, sent)          # 3 70',
        ),
        '',
        '10 + 20 + 40 = 70 KB after 3 round trips. Do the same sum with a first window of 14 KB.',
      ),
    },
    hol: {
      section: 'Head-of-line blocking',
      read: md(
        'TCP promises the app gets the bytes **in order**. Picture a queue at a ticket desk where the first person has lost their ticket: everyone behind them waits, even though their tickets are fine. That is [[head-of-line blocking]].',
        '',
        'HTTP/2 puts many requests on one TCP connection, so they all share one queue. [[quic|QUIC]] (used by HTTP/3) runs over UDP and keeps the order **per stream**, so each stream has its own queue.',
      ),
    },
    'flow-vs-congestion': {
      section: TCP_COST,
      read: md(
        'A TCP sender has two different limits:',
        '',
        '- [[flow control|Flow control]]: the **receiver** says how much free [[buffer]] space it has, so the sender does not fill it faster than the app reads it.',
        '- [[congestion control|Congestion control]]: the sender guesses how much the **network** between them can carry, from packet loss.',
        '',
        'Picture water poured through a pipe into a bucket: the bucket size is one limit, the pipe width is the other. The sender must respect both at the same time.',
      ),
    },
    'keep-alive': {
      section: TCP_COST,
      read: md(
        'Opening a connection costs time **before** any useful data moves: the TCP handshake, the TLS handshake (and for a database, logging in), and then slow start begins from a small window. A connection that stays open is “warm”: it has paid all of that already.',
        '',
        '[[keep-alive|Keep-alive]] keeps one connection open between requests; a [[connection pool]] keeps several open and lends them out. In Python, `requests.Session()` reuses connections, while each plain `requests.get()` opens a new one.',
      ),
    },
    chatty: {
      section: 'Chatty API vs one batched call',
      read: md(
        'When calls run **one after another**, each one waits for the previous answer, so every call pays a full round trip:',
        '',
        '**total ≈ number of calls × (RTT + server time)**',
        '',
        'When the work is combined into **one** call, you pay the round trip once. For small requests, bandwidth barely matters — the waiting does.',
      ),
    },
    cdn: {
      section: 'Two different numbers',
      read: md(
        'Latency has four parts, and each has its own fix:',
        '',
        '| Part | Comes from | Fix |',
        '| --- | --- | --- |',
        '| Propagation | distance | move closer |',
        '| Transmission | size ÷ bandwidth | more bandwidth, smaller data |',
        '| Processing | routers, your code | faster code, caching |',
        '| Queuing | busy links | less congestion |',
        '',
        'A [[cdn|CDN]] keeps copies of files on servers near users, and connections end at that nearby server. It can only serve what it is allowed to copy; a response that must be computed fresh for one user still comes from the origin server.',
      ),
    },
    'tls-versions': {
      section: 'New HTTPS connection',
      read: md(
        'TLS does two jobs before data flows:',
        '',
        '1. The client and the server **agree on keys** for encryption.',
        '2. The server **proves who it is** with a certificate, signed by an authority the browser trusts — like a passport stamped by a government.',
        '',
        'Newer TLS versions save time by sending more in the first message. Open the handshake animation, switch between 1.2 and 1.3, and count the trips there and back.',
      ),
    },
    'loss-detect': {
      section: TCP_COST,
      read: md(
        'TCP has no message that says “this packet was lost”. The sender has to **notice**: either the ACK it waits for never comes (a timer runs out), or the receiver keeps sending the **same** ACK (“still waiting for byte N”) because later packets arrive but N is missing.',
        '',
        'Then the sender sends the packet again ([[retransmission]]) and reads the loss as a sign of [[congestion]]: it slows down, then speeds up again carefully.',
      ),
    },
    'slow-start-cap': {
      section: 'Slow start',
      read: md(
        'Start from the slow-start loop in the lesson: each round trip sends one window, then the window doubles. A **cap** means the window grows up to a limit and then stays there. `min(a, b)` returns the smaller value, so it caps a number in one step:',
        '',
        py(
          'print(min(40 * 2, 64))    # 64',
          'print(min(16 * 2, 64))    # 32',
        ),
      ),
    },
    'reuse-connection': {
      section: 'Time to first byte',
      read: md(
        'Write down the cost of each request first, then add them up. A **new** connection pays the handshakes and the request; a **reused** one pays only the request.',
        '',
        'Draw a small table for n = 3 — requests 1, 2 and 3 — and mark which ones pay the handshakes in each mode. Then check the edge case n = 0: no requests means no time.',
      ),
    },
    'type-url': {
      section: BEFORE_FIRST_BYTE,
      read: md(
        'Answer this as a **timeline**: one step per line, in order, each with its cost in round trips. The network part has four steps: DNS, TCP, TLS, then the request and response.',
        '',
        'Then say what happens when the response is big (slow start) and when the page needs more files. Picking one RTT number, for example 50 ms, and adding it up at the end makes the answer concrete.',
      ),
    },
    'slow-for-vietnam': {
      section: 'Distance and the speed of light',
      read: md(
        'Use numbers: distance → minimum RTT (200 km per ms in fibre, there and back), then **× the number of round trips** a page needs. The same code is fast or slow only because of how far away the user is.',
        '',
        'Then group the fixes: **move closer** (CDN, a region near the users) and **fewer round trips** (reuse connections, newer protocols, batch calls, caching). Also say why more bandwidth would not help.',
      ),
    },
    'slow-start-why': {
      section: 'Slow start',
      read: md(
        'A clear structure:',
        '',
        '1. **What** it does: start with a small window, double it every round trip, shrink it after a loss.',
        '2. **Why** it exists: the sender cannot see the network; sending too much at once fills router queues and causes loss for everyone.',
        '3. **What it costs**: count the round trips for a size, like the slow-start code in the lesson.',
        '',
        'End with what engineers do about it: reuse warm connections and keep responses small.',
      ),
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
    'udp-features': {
      section: UDP_SECTION,
      read: md(
        'Think of TCP as a **phone call**: you dial first (handshake), words arrive in order, and if a word is lost the other side asks “sorry?”.',
        '',
        '[[udp|UDP]] is like **postcards**: you just drop each one in the box. Each card travels on its own — it may arrive late, out of order, or not at all, and the post office never tells you. UDP adds very little on top of IP: [[port|ports]], a length and a checksum.',
        '',
        'For each feature in the question, ask: does a postcard do that?',
      ),
    },
    'udp-use': {
      section: UDP_SECTION,
      read: md(
        'Ask two questions about the data:',
        '',
        '1. **Must every byte arrive, in order?** A file, a database write, a piece of JavaScript — one missing byte breaks the whole thing.',
        '2. **Is late data still useful?** In a voice call or a game, a sound or position from half a second ago is worth nothing; the next one matters more.',
        '',
        'TCP waits and resends until everything is there. That is perfect for the first kind and painful for the second.',
      ),
    },
    'udp-loss': {
      section: UDP_SECTION,
      read: md(
        'TCP notices loss because the receiver sends ACKs and the sender counts them. UDP has **no ACKs and no numbering** — the [[datagram]] is gone and no layer keeps track.',
        '',
        'So someone else must keep count. An app that cares can put its own number in every message, notice a gap, and choose what to do: skip it, ask again, or hide it (a video call can repeat the last frame).',
      ),
    },
    'dns-udp': {
      section: UDP_SECTION,
      read: md(
        'Count **round trips**, then multiply by the [[rtt|RTT]]:',
        '',
        '- The question and its answer always cost one round trip.',
        '- Every setup step before the question costs one more: a TCP [[handshake]], and on top of that a TLS handshake (one round trip for TLS 1.3).',
        '',
        'Which setup steps does each transport need **before** the question can leave? A DNS question is tiny, so with UDP it fits in a single message.',
      ),
    },
    'quic-why': {
      section: QUIC_SECTION,
      read: md(
        'Where does each protocol live?',
        '',
        '- **TCP** is built into every operating system (Windows, Linux, phones) and is inspected by many boxes on the way: routers, firewalls, NAT. Changing how TCP works means updating all of them — that takes many years.',
        '- **UDP** is so simple that almost every network lets it through, and an app can put whatever it likes inside.',
        '',
        'So a new protocol that runs **inside the app** on top of UDP can ship with a browser update. [[quic|QUIC]] rebuilds what it needs — resending, ordering, encryption — itself. Ordering per stream also removes [[head-of-line blocking]] between requests.',
      ),
    },
    'tls-three': {
      section: TLS_SECTION,
      read: md(
        'Imagine three different attackers on the Wi-Fi:',
        '',
        '1. One **reads** everything you send.',
        '2. One **pretends to be** the bank and answers you.',
        '3. One **changes** your messages on the way (“send $10” → “send $1,000”).',
        '',
        'A safe connection needs one protection against each. Notice that hiding the data (1) does not help against (2): if you are talking to the wrong server, you encrypt your secrets **for the attacker**. Ordering and resending lost data are not security — another layer already does that.',
      ),
    },
    'sym-asym': {
      section: KEYS_SECTION,
      read: md(
        '[[symmetric encryption|Symmetric]] encryption uses **one shared key** on both sides. It is very fast (AES, ChaCha20), so it can protect gigabytes. Its problem: how do two strangers get the same key without anyone seeing it?',
        '',
        'Asymmetric keys come as a **pair**: a public key everyone may see and a private key that never leaves its owner. They are much slower, but they can do what shared keys cannot: prove who you are (a signature) and help two sides agree on a secret.',
        '',
        'TLS uses each kind for the job it is good at. Which kind should protect every byte of a page?',
      ),
    },
    'dh-print': {
      section: 'Diffie–Hellman by hand',
      read: md(
        '`pow(g, a, p)` means g to the power a, then the remainder after dividing by p — the same as `g ** a % p`, but fast even for huge numbers:',
        '',
        py(
          'print(pow(2, 5, 7), 2 ** 5 % 7)  # 4 4',
        ),
        '',
        'The idea of Diffie–Hellman is like mixing paint: each side keeps a secret colour, mixes it with a shared public colour and sends the mix. Then each adds its own secret to the **other** side’s mix — both end with the same final colour, but nobody watching can unmix it. Work out each `pow` step by step, then compare the two final values.',
      ),
    },
    'forward-secrecy': {
      section: KEYS_SECTION,
      read: md(
        'In TLS 1.3 the server’s long-term private key only **signs** — it proves the server is real. The session key comes from a key exchange with **temporary secrets** that are created for one connection and then thrown away.',
        '',
        'To answer questions like this, follow the key: was the stolen key ever used to make the session key? Does anything that was recorded let someone rebuild the temporary secrets? That property has a name: [[forward secrecy]].',
      ),
    },
    'cert-checks': {
      section: BROWSER_SECTION,
      read: md(
        'A [[certificate]] works like a passport. A border officer does not trust a passport just because it looks official. They check:',
        '',
        '- **Who issued it**: a country they trust? For a certificate, the chain must lead up to a root [[certificate authority]] that the browser trusts.',
        '- **Whose it is**: the name must be the person in front of them. For a site, the name in the certificate must match the host you visit (`*.example.com` covers one level of subdomains).',
        '- **Is it still valid**: not expired.',
      ),
    },
    'verify-false': {
      section: BROWSER_SECTION,
      read: md(
        'TLS makes three promises, and each depends on something: encryption on the session key, integrity on checks of every message, and **knowing who the server is** on the certificate check.',
        '',
        'So ask: if you switch the certificate check off, which promise is gone? Is the data still encrypted — and if yes, encrypted for whom?',
        '',
        'A certificate error always has a real cause: an incomplete chain, the wrong name, or an expired date. Fix the cause, and stop it from coming back (automatic renewal and an alert before expiry).',
      ),
    },
    'what-visible': {
      section: BROWSER_SECTION,
      read: md(
        'Think of a sealed envelope. The postman must read the **address** to deliver it, but cannot read the **letter** inside.',
        '',
        'With HTTPS, the “address” part is what the network needs to deliver your traffic: the server’s IP, the site name you looked up in DNS, and the name in the [[sni|SNI]] field of the handshake. Everything inside the HTTP message is the letter. Also, anyone can see **how big** the envelopes are and **when** they are sent.',
        '',
        'For each part of a visit — the site name, the path, a cookie, a password — decide: address or letter?',
      ),
    },
    'missing-packets': {
      section: UDP_SECTION,
      read: md(
        'Two tools make this short. `range(1, total + 1)` gives every number that **should** arrive (the end of a range is not included), and a set answers “did this one arrive?” in O(1) and ignores duplicates:',
        '',
        py(
          'print(list(range(1, 4)))   # [1, 2, 3]',
          'got = set([2, 2, 1])',
          'print(got, 3 in got)       # {1, 2} False',
        ),
        '',
        'Walk the numbers in order, and the result comes out sorted for free.',
      ),
    },
    'first-byte-transport': {
      section: QUIC_SECTION,
      read: md(
        'The time is **round trips × RTT**, and each transport needs a fixed number of round trips. A dict maps a name to its number, so the function becomes one lookup and one multiplication:',
        '',
        py(
          'price = {"tea": 2, "cake": 5}',
          'print(price["cake"] * 3)   # 15',
        ),
        '',
        'The prompt lists the round trips for every transport — copy them carefully into the dict.',
      ),
    },
    'tcp-or-udp': {
      section: UDP_SECTION,
      read: md(
        'A strong trade-off answer has four parts:',
        '',
        '1. **What each one gives** and what it costs: setup round trips, waiting for resends, or no guarantees at all.',
        '2. **The deciding question**: must every byte arrive, and is late data still useful?',
        '3. **One real example for each** side, with the reason.',
        '4. **What QUIC changes**: what it keeps from each side, and what HTTP/3 gains.',
      ),
    },
    'https-walkthrough': {
      section: TLS_SECTION,
      read: md(
        'Tell it as a story in time order, and link each step to the promise it gives:',
        '',
        '1. TCP connects first.',
        '2. The server shows its [[certificate]]; the browser checks it → **who** you are talking to.',
        '3. Both sides agree on a session key without ever sending it (Diffie–Hellman) → nobody else has the key.',
        '4. Every byte, including the password, is encrypted with fast [[symmetric encryption]], and changes are detected → **privacy** and **integrity**.',
        '',
        'End with the limits: what stays safe later ([[forward secrecy]]) and what is still visible on the network.',
      ),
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
}
