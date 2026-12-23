import type { Lesson } from './types'

const md = (...lines: string[]) => lines.join('\n')
const HPBN = 'https://hpbn.co'

export const CS_LESSONS: Lesson[] = [
  {
    id: 'net-latency-tcp',
    title: 'Latency, bandwidth and TCP',
    summary:
      'Why the web feels slow even on a fast connection: the number of round trips matters more than bandwidth. See what TCP and TLS do before your first byte arrives, and how slow start holds back every new connection.',
    minutes: 60,
    videos: [
      { label: 'ByteByteGo: What happens when you type a URL into your browser?', url: 'https://www.youtube.com/watch?v=AlkDbnbv7dk' },
      { label: 'Hussein Nasser: TCP vs UDP Crash Course', url: 'https://www.youtube.com/watch?v=qqRYkcta6IE' },
      { label: 'Ben Eater: TCP connection walkthrough', url: 'https://www.youtube.com/watch?v=F27PLin3TV0' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Two different numbers',
          '[[bandwidth|**Bandwidth**]] is how much data the line carries per second. [[latency|**Latency**]] is how long one trip takes; the [[rtt|**round-trip time (RTT)**]] is there and back.',
          '',
          'For small transfers (most API calls and pages) **latency wins**: double the bandwidth and a 20 KB response is barely faster, halve the round trips and it is much faster. The biggest part is often [[propagation delay|propagation]]: light in [[fiber|fibre]] covers only ~200 km per ms, so only moving servers closer ([[region|regions]], [[cdn|CDN]]) helps. Hanoi to Singapore is at least ~22 ms per round trip; Hanoi to California at least ~125 ms.',
        ),
      },
      {
        type: 'visual',
        visual: 'globe',
        caption: 'Pick two cities: the distance alone sets a floor on latency.',
      },
      {
        type: 'text',
        md: md(
          '## What happens before the first byte',
          'A new HTTPS connection pays several round trips before any data moves:',
          '',
          '1. [[dns|**DNS**]] lookup, unless [[cache|cached]].',
          '2. **TCP three-way [[handshake]]** (`SYN`, `SYN-ACK`, `ACK`): **1 RTT**. Both sides send their starting sequence number and get it confirmed.',
          '3. [[tls|**TLS**]] handshake: **1 RTT** with TLS 1.3, 2 with TLS 1.2. The server proves its identity with a **certificate**.',
          '4. The request and the first response bytes: **1 RTT**.',
        ),
      },
      {
        type: 'visual',
        visual: 'handshake',
        caption: 'Switch TLS 1.2 / 1.3 and change the RTT: count the round trips before the first byte.',
      },
      {
        type: 'text',
        md: md(
          '## TCP is reliable — but it has a cost',
          '- **In order**: each ACK says “I have everything up to byte N”. A missing ACK means a lost [[packet]], which is sent again ([[retransmission]]). [[flow control|**Flow control**]] also keeps the sender from overflowing the receiver’s [[buffer]].',
          '- [[slow start|**Slow start**]]: a new connection starts with a ~14 KB [[congestion window|window]] and **doubles it every round trip**, so new connections are slow even on a fast line.',
          '- [[head-of-line blocking|**Head-of-line blocking**]]: one lost packet holds back everything behind it. One reason HTTP/3 uses [[quic|QUIC]] over UDP.',
          '',
          'So **reuse connections** ([[keep-alive]], [[connection pool|connection pools]]; in Python a `requests.Session`) and **cut round trips** (batch calls, [[cache]], servers near users).',
        ),
      },
      {
        type: 'visual',
        visual: 'hol-blocking',
        caption: 'Why one lost packet can stall a whole response.',
      },
      {
        type: 'visual',
        visual: 'slow-start',
        caption: 'Try 50 KB, 200 KB and 1,000 KB.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'For “What happens when you type a URL?” or “Why is this slow?”, **count the round trips** (DNS + TCP + TLS + request) and multiply by the RTT. This one sum makes your answer clear and concrete.',
      },
      {
        type: 'quiz',
        items: [
          { question: 'Round trips before the first byte on a new HTTPS connection with TLS 1.3 (DNS cached)?', answer: 'Three: TCP handshake, TLS 1.3 handshake, then the request itself.' },
          { question: 'Why is a brand-new connection slow even on gigabit Wi-Fi?', answer: 'Slow start: the window begins around 14 KB and only doubles each round trip, so early transfers are limited by round trips, not bandwidth.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'HPBN: Primer on latency and bandwidth', url: `${HPBN}/primer-on-latency-and-bandwidth/` },
      { label: 'HPBN: Building blocks of TCP', url: `${HPBN}/building-blocks-of-tcp/` },
      { label: 'HPBN: Transport Layer Security', url: `${HPBN}/transport-layer-security-tls/` },
    ],
  },
  {
    id: 'net-udp-tls',
    title: 'UDP and TLS',
    summary:
      'UDP sends packets with no promises — no handshake, no order, no resending — and that is exactly why live video, games and DNS like it. TLS is what makes a connection private and proves who the server is.',
    minutes: 60,
    videos: [
      { label: 'Hussein Nasser: TCP vs UDP Crash Course', url: 'https://www.youtube.com/watch?v=qqRYkcta6IE' },
      { label: 'ByteByteGo: SSL, TLS, HTTPS Explained', url: 'https://www.youtube.com/watch?v=j9QmMEWmcfo' },
      { label: 'Sunny Classroom: SSL/TLS handshake', url: 'https://www.youtube.com/watch?v=sEkw8ZcxtFk' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## UDP: just send it',
          'UDP sends separate [[datagram|datagrams]], each with a [[port]] for the right app. There is **no handshake, no ordering, no resending and no congestion control**; if a datagram is lost, only the app can notice.',
          '',
          'That is a choice, not a flaw: when **late data is useless** (a video frame, a game position) or the exchange is tiny (DNS), waiting for a resend only hurts. Files, APIs and databases need every byte in order, so they use TCP.',
        ),
      },
      {
        type: 'visual',
        visual: 'udp-vs-tcp',
        caption: 'The same lost packet: TCP waits and delivers everything late; UDP delivers the rest at once.',
      },
      {
        type: 'text',
        md: md(
          '## QUIC: reliability on top of UDP',
          'HTTP/3 runs on [[quic|QUIC]], built on UDP. It adds resending, order **per stream** (no [[head-of-line blocking]] between requests) and built-in TLS 1.3, so a new connection takes one round trip. It sits on UDP because TCP lives in every OS and network box, and changing it takes years.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## TLS: three promises',
          '[[tls|TLS]] (the S in HTTPS) gives **privacy** ([[encryption]]), **authentication** (a [[certificate]] signed by a trusted [[certificate authority]] proves it is the real `bank.com`) and **integrity** (changes are detected). Encryption without authentication is not enough: a man in the middle could encrypt your traffic **to himself**.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Two kinds of keys',
          '[[symmetric encryption|Symmetric]] keys (AES, ChaCha20) are fast and encrypt all the data. **Asymmetric** keys (a [[public key]] plus a [[private key]] that never leaves the server) are slow, so they only prove identity and help agree on the shared key.',
          '',
          'The agreement is a [[key exchange]] (Diffie–Hellman): each side keeps a secret, sends a public value, and both compute the **same** key that a listener cannot. TLS 1.3 uses fresh secrets per connection, so a key stolen later cannot decrypt old traffic: [[forward secrecy]].',
        ),
      },
      {
        type: 'visual',
        visual: 'handshake',
        caption: 'Switch between TLS 1.3 and 1.2: the certificate and key shares travel in the handshake before any request.',
      },
      {
        type: 'diagram',
        caption: 'A certificate chain: your device trusts a few root authorities; they vouch for intermediates, which vouch for the site.',
        mermaid: `flowchart TD
  R["Root CA<br/>(built into your OS / browser)"] -- signs --> I["Intermediate CA"]
  I -- signs --> L["example.com certificate<br/>(public key of the server)"]
  L -- "the server proves it has the matching private key" --> S["You are talking to example.com"]`,
      },
      {
        type: 'text',
        md: md(
          '## What the browser checks — and what TLS does not hide',
          'The browser checks that the chain leads to a **trusted root**, the **name** matches the site, and the certificate has **not expired**. Never “fix” an error with `verify=False` (or Go’s `InsecureSkipVerify`): that turns authentication off. TLS still leaves the site name visible (DNS, [[sni|SNI]]), and expired certificates are a classic outage, so automate renewal.',
        ),
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“TCP or UDP?” — give the trade-off and one example each: TCP when every byte must arrive in order (APIs, files); UDP when late data is useless (calls, games) or the exchange is tiny (DNS). For “How does HTTPS work?”, walk it in order: certificate check → key exchange → fast symmetric encryption, and mention that TLS 1.3 needs one round trip.',
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why does live video often use UDP?', answer: 'A late frame is useless. Waiting for a TCP resend freezes the picture; skipping the frame keeps it live.' },
          { question: 'Why is symmetric encryption used for the data and not asymmetric?', answer: 'Symmetric is much faster. Asymmetric keys are only used to prove identity and agree on the shared key.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'HPBN: Building blocks of UDP', url: `${HPBN}/building-blocks-of-udp/` },
      { label: 'HPBN: Transport Layer Security', url: `${HPBN}/transport-layer-security-tls/` },
      { label: 'Cloudflare: What happens in a TLS handshake?', url: 'https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/' },
    ],
  },
  {
    id: 'net-http-dns',
    title: 'HTTP and DNS',
    summary:
      'The first and the last step of every web request: DNS turns a name into an address, and HTTP is the message you send once the connection is open. Status codes, methods, caching and HTTP/1.1 → 2 → 3 — the parts every backend interview asks about.',
    minutes: 70,
    videos: [
      { label: 'ByteByteGo: Everything you need to know about DNS', url: 'https://www.youtube.com/watch?v=27r4Bzuj5NQ' },
      { label: 'ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3', url: 'https://www.youtube.com/watch?v=a-sBfyiXysI' },
      { label: 'Traversy Media: HTTP crash course', url: 'https://www.youtube.com/watch?v=iYM2zFP3Zn0' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Where this fits',
          'You know the middle of the story (TCP, then TLS). This lesson adds the two ends: **DNS** finds the IP address first, and **HTTP** is the request and response that travel last.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## DNS: from a name to an address',
          '[[dns|DNS]] turns `shop.example.com` into an IP through a chain of [[cache|caches]]: the browser, the OS, then a [[dns resolver|recursive resolver]] (your ISP’s or `1.1.1.1`). Only if the resolver has no answer does it ask a **root** server, the **.com** server and finally the [[authoritative name server]]. Most lookups stop at a cache.',
        ),
      },
      {
        type: 'diagram',
        mermaid: `sequenceDiagram
    participant B as Browser / OS
    participant R as Recursive resolver
    participant Root as Root server
    participant T as .com server
    participant A as example.com name server
    B->>R: shop.example.com?
    R->>Root: shop.example.com?
    Root-->>R: ask the .com servers
    R->>T: shop.example.com?
    T-->>R: ask example.com's name server
    R->>A: shop.example.com?
    A-->>R: 203.0.113.10 (TTL 300)
    R-->>B: 203.0.113.10`,
        caption: 'An uncached lookup. Next time the resolver answers from its cache until the TTL runs out.',
      },
      {
        type: 'text',
        md: md(
          '## TTL: why a DNS change takes time',
          'Every answer carries a [[ttl|TTL]] in seconds, and caches reuse it that long without asking. So after you move a server, people keep reaching the **old** IP until their copy expires. Lower the TTL a day before a move, and raise it again afterwards.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## The records you will meet',
          '`A` maps a name to an IPv4 address, `AAAA` to IPv6, `CNAME` to **another name** (an alias), `MX` says where email goes and `TXT` holds proof that you own the domain. Questions are tiny, so DNS usually uses **UDP** on [[port]] 53.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## HTTP: plain-text messages',
          '[[http|HTTP]] is request–response. In HTTP/1.1 a request is just text: a [[http method|method]], a path and a version, then [[http header|headers]], an empty line and an optional body. The `Host` header lets one IP serve many sites.',
          '',
          '```',
          'GET /search?q=shoes HTTP/1.1',
          'Host: shop.example.com',
          '```',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Status codes: the first digit tells you who is at fault',
          '**4xx**: the **client** must change something, so retrying will not help. **5xx**: the **server** failed, so a retry later might work.',
          '',
          '| Code | Meaning |',
          '| --- | --- |',
          '| 401 / 403 | **who are you?** (not logged in) / **I know you, but no** |',
          '| 404 / 429 | no such thing / [[rate limiting|rate limit]] hit |',
          '| 502 / 504 | the proxy got a **bad** answer / **no answer in time** from the app |',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Methods: safe and idempotent',
          'GET only reads ([[safe method|safe]]). GET, PUT and DELETE are [[idempotent]]: doing them twice equals doing them once. **POST is not**, and PATCH is not guaranteed. This matters because a network can fail **after** the server did the work: retrying a PUT is harmless, retrying a POST may create two orders.',
        ),
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“How do you make a payment API safe to retry?” Give each request an **idempotency key** (a random id the client creates). The server stores the key with the result; a retry with the same key gets the saved result instead of a second payment. Stripe’s API works exactly like this.',
      },
      {
        type: 'text',
        md: md(
          '## HTTP is stateless',
          'The server does not remember the previous request ([[stateless]]), so every request carries proof of who you are: a [[cookie]] with a session id, or an [[auth token|access token]] in `Authorization: Bearer …`.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Caching: do not download it again',
          '`Cache-Control: max-age=60` means “fresh for 60 s, use it without asking”. `no-cache` means you may store it but must check with the server first; `no-store` means never store it. An [[etag|ETag]] makes that check cheap: if nothing changed, the server answers **304 Not Modified** with no body.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## HTTP/1.1 → HTTP/2 → HTTP/3',
          'HTTP/1.1 sends one request at a time per connection. HTTP/2 sends many at once on **one** TCP connection ([[multiplexing]]), but one lost packet blocks them all ([[head-of-line blocking]]). HTTP/3 moves to [[quic|QUIC]] over UDP to fix that. Methods, status codes and headers mean the same in all three.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## The parts of a URL',
          '`https://shop.example.com:8443/search?q=shoes#top` = scheme, host (what DNS looks up), port (443 by default), path, query, and a fragment that is **never sent** to the server.',
        ),
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why can a DNS change take hours to reach everyone?', answer: 'Resolvers and browsers keep the old answer until its TTL runs out. Lower the TTL before a move.' },
          { question: 'Why is retrying a POST risky?', answer: 'POST is not idempotent: the first request may have worked, so a retry can create a second order. Use an idempotency key.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Cloudflare Learning: What is DNS?', url: 'https://www.cloudflare.com/learning/dns/what-is-dns/' },
      { label: 'MDN: An overview of HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview' },
      { label: 'MDN: HTTP caching', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching' },
      { label: 'HPBN: HTTP/2', url: `${HPBN}/http2/` },
      { label: 'RFC 9110: HTTP Semantics', url: 'https://www.rfc-editor.org/rfc/rfc9110.html' },
    ],
  },
  {
    id: 'os-processes-threads',
    title: 'Processes and threads',
    summary:
      'How one computer runs hundreds of programs at once: each program runs as a process with its own memory, and a process can run several threads that share that memory. Sharing is fast — and is where race conditions and deadlocks come from.',
    minutes: 65,
    videos: [
      { label: 'ByteByteGo: Process vs Thread', url: 'https://www.youtube.com/watch?v=4rLW7zg21gI' },
      { label: 'ByteByteGo: Concurrency vs Parallelism', url: 'https://www.youtube.com/watch?v=RlM9AfWf1WU' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## A program is a file; a process is a program running',
          'When you run `app.py`, the OS creates a [[process]]: the running program with its own [[address space]] (code, heap, stack), a PID, open files and saved CPU registers. No other process can touch that memory, which is why one crashed browser tab does not take down the others.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## One CPU, many processes: time sharing',
          'A core runs one thing at a time. The [[scheduler]] gives each ready process a slice of a few milliseconds, then does a [[context switch]]: save one process’s registers, load the next. A process is always in one of three states:',
        ),
      },
      {
        type: 'diagram',
        mermaid: `stateDiagram-v2
    [*] --> Ready: created
    Ready --> Running: scheduled
    Running --> Ready: time slice used up
    Running --> Blocked: waits for disk / network
    Blocked --> Ready: data arrived
    Running --> [*]: finished`,
        caption: 'Waiting for I/O moves a process to Blocked, so the CPU can run someone else meanwhile.',
      },
      {
        type: 'text',
        md: md(
          '## Round robin: everyone gets a turn',
          'Ready jobs wait in a queue; each runs for one **quantum**, then goes to the back if unfinished. A small quantum feels responsive but wastes time on switches; a big one makes short jobs wait.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Threads: several workers inside one process',
          'A [[thread]] is a line of execution inside a process. Threads **share** the process’s memory (variables, heap, open files) but each has its own stack and registers. So threads are cheap and talk by reading the same variables, while processes are isolated and talk by copying data (pipes, sockets). On Unix a new process starts with `fork()` then `exec()`.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Concurrency is not parallelism',
          '[[concurrency|Concurrency]]: several tasks **in progress**, taking turns (one cook, three dishes). [[parallelism|Parallelism]]: tasks **running at the same moment** on different cores (three cooks). Waiting on I/O only needs concurrency; heavy computing needs parallelism.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Python’s GIL',
          'In CPython the [[gil|GIL]] lets only **one thread run Python code at a time**. **I/O-bound** work (downloads, queries): threads or `asyncio` work well, because a waiting thread releases the GIL. **CPU-bound** work in pure Python: use **processes**, each with its own GIL. (Java, C# and Go threads have no GIL; Node runs your JavaScript on one thread.)',
          '',
          '```python',
          'with ThreadPoolExecutor(max_workers=8) as pool:   # I/O: many downloads',
          '    pages = list(pool.map(download, urls))',
          'with ProcessPoolExecutor() as pool:               # CPU: one process per core',
          '    results = list(pool.map(resize_image, files))',
          '```',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Race conditions: when sharing goes wrong',
          '`counter += 1` is three steps: **read**, **add**, **write**; it is not [[atomic]]. If two threads both read 0 before either writes, both write 1 and an update is lost: a [[race condition]]. The code below replays that unlucky order by hand.',
        ),
      },
      {
        type: 'code',
        id: 'race-replay',
        caption: 'Two threads each add 1. The right answer is 2.',
        code: `counter = 0
local = {}                 # each thread's private copy (its registers)
schedule = [("A", "read"), ("B", "read"), ("A", "write"), ("B", "write")]

for thread, step in schedule:
    if step == "read":
        local[thread] = counter
    else:
        counter = local[thread] + 1
    print(thread, step, "counter =", counter)
print("final:", counter)
# A read counter = 0
# B read counter = 0
# A write counter = 1
# B write counter = 1
# final: 1`,
      },
      {
        type: 'text',
        md: md(
          '## Locks fix it — and can cause deadlocks',
          'A [[mutex]] lets one thread at a time into a **critical section**, so read, add and write happen as one step. With two locks a new danger appears, a [[deadlock]]: A holds lock 1 and waits for 2, B holds 2 and waits for 1. Prevent it by **taking locks in the same order everywhere**.',
          '',
          '```python',
          'with lock:',
          '    counter += 1',
          '```',
        ),
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Process vs thread?” Answer with memory first: processes have **separate** memory (safe, costly to start, talk by copying), threads **share** memory (cheap, fast to communicate, but need locks). Then give a real example (browser tabs as processes; a web server handling requests on threads) and, for Python, the GIL rule: threads for I/O, processes for CPU.',
      },
      {
        type: 'exercise',
        id: 'replay-race',
        title: 'Replay a race',
        prompt: 'Generalize the race example. `schedule` is a list of `(thread, step)` with steps `"read"` (copy the shared counter into the thread’s own copy) and `"write"` (set the shared counter to its own copy + 1). Return the final counter, starting from 0.',
        starter: `def replay(schedule):
    # your code here
    pass`,
        tests: `assert replay([("A", "read"), ("A", "write"), ("B", "read"), ("B", "write")]) == 2
assert replay([("A", "read"), ("B", "read"), ("A", "write"), ("B", "write")]) == 1
assert replay([("A", "read"), ("B", "read"), ("B", "write"), ("C", "read"), ("C", "write"), ("A", "write")]) == 1
assert replay([]) == 0`,
        hint: 'Keep `counter` and a dict `local` from thread name to its copy.',
        solution: `def replay(schedule):
    counter = 0
    local = {}
    for thread, step in schedule:
        if step == "read":
            local[thread] = counter
        else:
            counter = local[thread] + 1
    return counter`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'In Python, threads or processes for resizing 10,000 images in pure Python code?', answer: 'Processes: the work is CPU-bound, and the GIL lets only one thread run Python code at a time.' },
          { question: 'Why is `counter += 1` unsafe with threads?', answer: 'It is read, add, write. A switch between the read and the write lets two threads write the same value, so an update is lost.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OSTEP ch.4: The abstraction: the process (PDF)', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf' },
      { label: 'OSTEP ch.26: Concurrency and threads (PDF)', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf' },
      { label: 'Python docs: concurrent.futures', url: 'https://docs.python.org/3/library/concurrent.futures.html' },
      { label: 'Python glossary: global interpreter lock', url: 'https://docs.python.org/3/glossary.html#term-global-interpreter-lock' },
    ],
  },
  {
    id: 'sd-basics',
    title: 'System design basics',
    summary:
      'Grow a web app from one server to millions of users, one step at a time: scale up, then out behind a load balancer; add read replicas, a cache and a CDN; and learn to estimate the load with simple numbers. These boxes appear in every design interview.',
    minutes: 70,
    videos: [
      { label: 'ByteByteGo: Vertical vs horizontal scaling', url: 'https://www.youtube.com/watch?v=dvRFHG2-uYs' },
      { label: 'ByteByteGo: Cache systems every developer should know', url: 'https://www.youtube.com/watch?v=dGAgxozNWFE' },
      { label: 'ByteByteGo: System design interview, a step-by-step guide', url: 'https://www.youtube.com/watch?v=i7twT3x5yv8' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Step 0: one server',
          'Every product starts with one machine running the app **and** the database. It is cheap and simple, but it is a [[single point of failure]] and can only grow as big as one machine.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Scale up or scale out',
          '[[vertical scaling|Scaling up]] means a bigger machine: no code change, but a hard limit, a high price and still one machine. [[horizontal scaling|Scaling out]] means more machines doing the same job: almost no limit, but it needs a load balancer and **stateless** servers. The usual first step is moving the database to its own machine.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Load balancer + stateless app servers',
          'A [[load balancer]] spreads requests over many app servers and uses **health checks** to skip dead ones. This only works if the servers are [[stateless]]: sessions live in a shared store (Redis, the database) or a token, never in one server’s memory, so any server can answer any request.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## The database: replicas for reads',
          'Most apps read far more than they write. With [[replication]], the **primary** takes all writes and [[read replica|read replicas]] copy the changes and serve reads. Replicas are slightly **behind** (replication lag), and if the primary dies one is promoted ([[failover]]). When even the writes do not fit one machine, split the data by key: [[sharding]].',
        ),
      },
      {
        type: 'diagram',
        mermaid: `flowchart LR
    U[Users] --> CDN[CDN: images, JS, CSS]
    U --> LB[Load balancer]
    LB --> A1[App server 1]
    LB --> A2[App server 2]
    LB --> A3[App server 3]
    A1 & A2 & A3 --> C[(Cache: Redis)]
    A1 & A2 & A3 -->|writes| P[(Primary DB)]
    A1 & A2 & A3 -->|reads| R[(Read replicas)]
    P -. copies changes .-> R`,
        caption: 'The standard picture for “a web app with a few million users”.',
      },
      {
        type: 'text',
        md: md(
          '## Cache: do not ask the database twice',
          'A [[cache]] (Redis, Memcached) answers from memory in well under a millisecond. With [[cache-aside]], the app checks the cache first; on a **miss** it reads the database and stores the result with a [[ttl|TTL]]. The hard part is **stale data**: delete the key on every write and keep the TTL as a safety net.',
        ),
      },
      {
        type: 'code',
        id: 'cache-aside',
        code: `db = {"user:1": "Ana", "user:2": "Binh"}
cache = {}
db_reads = 0

def get_user(key):
    global db_reads
    if key in cache:              # hit
        return cache[key]
    db_reads += 1                 # miss: go to the database
    value = db[key]
    cache[key] = value
    return value

for key in ["user:1", "user:1", "user:2", "user:1", "user:2"]:
    get_user(key)
print("requests:", 5, "db reads:", db_reads, "hit rate:", f"{(5 - db_reads) / 5:.0%}")
# requests: 5 db reads: 2 hit rate: 60%`,
      },
      {
        type: 'text',
        md: md(
          '## CDN for static files, queues for slow work',
          'A [[cdn|CDN]] serves images, JS and CSS from servers near the users, so they never touch your app. A [[message queue]] takes slow work (resize a photo, send an email) out of the request: the app answers at once and [[worker process|workers]] do the job in the background.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Back-of-the-envelope numbers',
          'Interviewers want a rough size, not exact maths. Useful facts: a day has **86,400 ≈ 100,000** seconds; peak traffic is often **2–3×** the average; 1 million × 1 MB = 1 TB.',
          '',
          'Example: 10 million daily users × 20 requests = 200 million requests a day ≈ **2,300 per second** on average, about **7,000** at peak. If 10% upload one 2 MB photo a day, that is 2 TB a day, about **730 TB a year**.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## How to run a design interview',
          '**Requirements** → **estimates** ([[qps|QPS]], storage) → **API and data** → **high-level boxes** → **deep dive** on the hardest part and the [[single point of failure|single points of failure]] → **trade-offs**: what you chose and what you gave up.',
        ),
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Do not start by drawing. Ask questions first, write the numbers down, then grow the design step by step like this lesson: one server → load balancer + stateless servers → replicas → cache → CDN → queue. For every box, say **why** it is there and what breaks without it.',
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why must app servers be stateless behind a load balancer?', answer: 'Any server may get the next request of a user. If the session lived in one server’s memory, the user would be logged out on another server.' },
          { question: 'What do read replicas fix, and what problem do they bring?', answer: 'They add read capacity. The data on them can be slightly behind the primary (replication lag).' },
        ],
      },
    ],
    furtherReading: [
      { label: 'ByteByteGo: Scale from zero to millions of users (free chapter)', url: 'https://bytebytego.com/courses/system-design-interview/scale-from-zero-to-millions-of-users' },
      { label: 'Hello Interview: Caching', url: 'https://www.hellointerview.com/learn/system-design/core-concepts/caching' },
      { label: 'Cloudflare Learning: What is load balancing?', url: 'https://www.cloudflare.com/learning/performance/what-is-load-balancing/' },
      { label: 'System Design Primer (GitHub)', url: 'https://github.com/donnemartin/system-design-primer' },
    ],
  },
]
