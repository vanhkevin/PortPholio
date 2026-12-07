import type { LessonTest } from '../types'
import { PRINT, choice } from './helpers'

export const CS_TESTS: Record<string, LessonTest> = {
  'net-latency-tcp': {
    choice: [
      choice('ttfb', 'RTT is 100 ms. A **new** HTTPS connection with TLS 1.3, DNS already cached, server time 0. When does the first response byte arrive?',
        ['300 ms', '100 ms', '200 ms', '400 ms'],
        'Three round trips: TCP handshake (1) + TLS 1.3 handshake (1) + the request itself (1) = 3 × 100 ms. With TLS 1.2 it would be 400 ms.'),
      choice('bandwidth-small', 'A 20 KB API response, RTT 150 ms. You upgrade from 50 Mbit/s to 100 Mbit/s. What happens to the response time?',
        ['Almost nothing: sending 20 KB takes ~3 ms vs ~1.6 ms, while the round trips cost hundreds of ms', 'It becomes about 2× faster', 'It becomes about 4× faster', 'It becomes slower because of congestion'],
        '20 KB = 160 kbit. At 50 Mbit/s that is 3.2 ms; at 100 Mbit/s 1.6 ms. Each round trip costs 150 ms. For small responses, [[latency]] matters much more than [[bandwidth]].'),
      choice('three-way', 'Why does TCP need **three** messages (SYN, SYN-ACK, ACK) to open a connection, and not two?',
        ['Both sides must send their starting sequence number and get it confirmed, so each direction is checked', 'The third message carries the HTTP request', 'Two messages would be too fast for the network', 'The third message is the TLS certificate'],
        'SYN: “my numbers start at x”. SYN-ACK: “got x; my numbers start at y”. ACK: “got y”. After this both sides know that both directions work. This also stops old, delayed SYN packets from opening fake connections.'),
      choice('slow-start-count', 'Slow start: the first window is 14 KB and it doubles every round trip. How many round trips does it take to send 100 KB on a new connection?',
        ['4', '3', '7', '1'],
        'After 1 RTT: 14 KB. After 2: 14 + 28 = 42 KB. After 3: 42 + 56 = 98 KB — still less than 100. After 4: done. So even a 100 KB page needs 4 round trips just for the data.'),
      choice('hol', 'With TCP, one packet in the middle of a stream is lost. What happens to the packets that arrive after it?',
        ['They wait in the receiver’s buffer; the app gets nothing until the lost packet is sent again', 'The app gets them right away, and the lost one later', 'They are thrown away and must all be sent again', 'TCP skips the lost packet'],
        'TCP promises **in-order** bytes, so later data cannot be given to the app before the missing part. This is [[head-of-line blocking]]. HTTP/2 runs many streams on one TCP connection, so one lost packet blocks all of them — one reason for HTTP/3 over QUIC.'),
      choice('keep-alive', 'Why do [[keep-alive]] and [[connection pool|connection pools]] make APIs faster?',
        ['They reuse an open connection, so you skip the TCP and TLS handshakes and slow start begins only once', 'They compress the data', 'They make packets travel faster', 'They remove the need for DNS'],
        'A new connection costs 2 RTTs of handshakes (TCP + TLS 1.3) and starts with a small window. A reused connection is already “warm”. Every database driver and HTTP client uses pools for this reason.'),
    ],
    code: [
      {
        id: 'slow-start-cap',
        title: 'Slow start with a maximum window',
        prompt: 'Return how many round trips it takes to send `size_kb` on a new connection. The window starts at `initial_kb`, doubles every round trip, but **never grows above `max_kb`** (the receiver’s limit).',
        starter: `def round_trips(size_kb, initial_kb=14, max_kb=64):
    # your code here
    pass`,
        tests: `assert round_trips(10) == 1
assert round_trips(100) == 4
assert round_trips(200) == 5
assert round_trips(1000) == 18
assert round_trips(1000, max_kb=10_000) == 7`,
        hint: 'Loop while `sent < size_kb`: add the window, then `window = min(window * 2, max_kb)`, and count the round trip.',
        solution: `def round_trips(size_kb, initial_kb=14, max_kb=64):
    window, sent, trips = initial_kb, 0, 0
    while sent < size_kb:
        sent += window
        window = min(window * 2, max_kb)
        trips += 1
    return trips`,
      },
    ],
    explain: [
      {
        id: 'type-url',
        question: '“What happens when you type `https://example.com` and press Enter?” Answer for the network part: list each step in order and how many round trips it costs.',
        points: [
          'DNS: the browser/OS cache, then a resolver turns the name into an IP (0 RTT if cached, often 1+)',
          'TCP three-way handshake: 1 RTT',
          'TLS handshake: 1 RTT with TLS 1.3 (2 with 1.2); the server proves who it is with a certificate',
          'HTTP request and the first response bytes: 1 RTT (plus server time)',
          'Slow start: a big response needs more round trips; the page then loads more files (keep-alive/HTTP/2 reuse the connection)',
        ],
        answer: 'First the browser needs an IP address: it checks its own cache and the OS cache, and if the name is not there it asks a DNS resolver — that can be one or more round trips. Next, TCP opens a connection with the three-way handshake, SYN, SYN-ACK, ACK: one round trip. Then the TLS handshake agrees on keys and the server shows its certificate so the browser can check it is really example.com: one round trip with TLS 1.3, two with TLS 1.2. Only then does the browser send `GET /`, and the first bytes come back after one more round trip plus the server’s time. So a new HTTPS page costs about 3 round trips plus DNS before the first byte. Because of slow start, a big HTML file needs a few more round trips, and the page then asks for CSS, JS and images, usually on the same connection with keep-alive or HTTP/2.',
      },
    ],
  },
  'net-udp-tls': {
    choice: [
      choice('udp-use', 'Which is the best fit for UDP?',
        ['A live voice call', 'Downloading a PDF bank statement', 'Saving an order to a database', 'Loading a web page’s JavaScript'],
        'In a call, a late packet is useless — better to skip it than to wait. The other three need every byte, in order.'),
      choice('dns-udp', 'A DNS lookup over UDP with an RTT of 40 ms takes about…',
        ['40 ms — one question, one answer, no setup', '80 ms', '120 ms', '0 ms'],
        'No handshake is needed, so a small question and answer fit in one round trip. Over TCP it would be 80 ms; over a new HTTPS connection 120 ms.'),
      choice('quic-why', 'Why was QUIC built on top of UDP instead of changing TCP?',
        ['TCP is inside every operating system and many network boxes, so changing it takes years; UDP passes almost everywhere, so QUIC can ship inside apps', 'UDP is encrypted by default', 'TCP cannot be used on phones', 'UDP is always faster than TCP'],
        'QUIC adds its own resending, per-stream ordering and TLS 1.3 — in the app, not in the operating system.'),
      choice('tls-three', 'What three things does TLS give a connection?',
        ['Privacy (encryption), authentication (who the server is) and integrity (changes are detected)', 'Speed, compression and caching', 'Privacy only', 'Ordering, resending and flow control'],
        'Ordering and resending come from TCP. TLS adds the three security promises on top.'),
      choice('sym-asym', 'Why is the actual data encrypted with a **symmetric** key?',
        ['Symmetric encryption is much faster; asymmetric keys are only used to prove identity and agree on the key', 'Symmetric keys are more secure in every way', 'Asymmetric encryption cannot encrypt data', 'Browsers do not support asymmetric keys'],
        'Public-key operations are slow, so TLS uses them only during the handshake. After that, fast AES or ChaCha20 protects every byte.'),
      choice('verify-false', 'A developer gets a certificate error and adds `verify=False`. What is the real effect?',
        ['Authentication is switched off: anyone in the middle can pretend to be the server', 'Nothing important — the data is still safe', 'The connection becomes faster but just as safe', 'The certificate gets renewed'],
        'The data is still encrypted, but maybe encrypted to the attacker. Fix the real problem: the chain, the name, or the expiry.'),
    ],
    code: [
      {
        id: 'missing-packets',
        title: 'Find the lost datagrams',
        prompt: 'An app numbers its UDP datagrams 1..`total`. `arrivals` lists the numbers that arrived (any order, maybe duplicates). Return the **sorted** list of numbers that never arrived — the app could ask for these again.',
        starter: `def missing_packets(arrivals, total):
    # your code here
    pass`,
        tests: `assert missing_packets([1, 2, 4, 5], 5) == [3]
assert missing_packets([5, 3, 1], 5) == [2, 4]
assert missing_packets([2, 2, 1], 2) == []
assert missing_packets([], 3) == [1, 2, 3]`,
        hint: 'Put the arrivals in a set, then check every number from 1 to `total`.',
        solution: `def missing_packets(arrivals, total):
    got = set(arrivals)
    return [n for n in range(1, total + 1) if n not in got]`,
      },
    ],
    explain: [
      {
        id: 'tcp-or-udp',
        question: '“TCP or UDP?” Explain the trade-off with one real example for each, and say what QUIC changes.',
        points: [
          'TCP: handshake, ordered and reliable, congestion control — every byte arrives, maybe late',
          'UDP: no setup, no order, no resending — the app decides what to do with loss',
          'TCP example: APIs, files, database connections; UDP example: calls, games, live video, DNS',
          'Late data is useless in real time, so waiting for a resend hurts',
          'QUIC adds reliability, per-stream order and TLS 1.3 on top of UDP (HTTP/3)',
        ],
        answer: 'TCP gives a reliable, ordered byte stream: a handshake first, lost packets are resent, and congestion control adapts the speed. The cost is extra round trips and waiting: a lost packet holds back the data behind it. UDP gives none of that — no setup, no order, no resending — so it is ideal when late data is useless, like a voice call or a game, or when the exchange is tiny, like DNS. An API, a file download or a database connection must use TCP because every byte matters. QUIC is the modern middle way: it runs on UDP but adds resending, ordering per stream and TLS 1.3 in the app, so HTTP/3 gets faster setup and no head-of-line blocking between requests.',
      },
    ],
  },
  'net-http-dns': {
    choice: [
      choice('ttl', 'You moved your site to a new server and updated the A record. Its TTL was 86,400 (one day). Six hours later some users still reach the old server. Why?',
        ['Their resolvers cached the old answer and may keep it for up to 24 hours', 'DNS changes are sent out only once a day', 'The browser blocks new IPs for safety', 'The certificate still points to the old server'],
        'Caches are allowed to use an answer until its [[ttl|TTL]] runs out. That is why you lower the TTL a day or two **before** a move.'),
      choice('status-401-403', 'A logged-in normal user opens `/admin`. The server knows who they are, but they are not an admin. Which status?',
        ['403 Forbidden', '401 Unauthorized', '404 Not Found', '400 Bad Request'],
        '401 means “I do not know who you are” (no login or a bad token). 403 means “I know you, and the answer is no”. (Some APIs answer 404 on purpose to hide that the page exists.)'),
      choice('status-5xx', 'Nginx sits in front of your app. A slow database query makes the app take 90 seconds, but Nginx gives up after 60. What does the user get?',
        ['504 Gateway Timeout', '502 Bad Gateway', '500 Internal Server Error', '408 Request Timeout'],
        'The proxy got **no answer in time**: 504. If the app had crashed or sent back garbage, the proxy would say 502. A 500 comes from the app itself.'),
      choice('idempotent', 'After a timeout you do not know if the server did the work. Which request is safe to send again automatically?',
        ['`PUT /users/7` with the full new profile', '`POST /orders`', '`POST /payments`', '`PATCH /counter` with `{"add": 1}`'],
        'PUT replaces the resource with the same data, so doing it twice is the same as once: [[idempotent]]. Each POST may create something new, and “add 1” adds again.'),
      choice('cache-headers', 'What is the difference between `Cache-Control: no-cache` and `no-store`?',
        ['`no-cache`: you may keep a copy but must check with the server before using it; `no-store`: never keep a copy', 'They mean the same', '`no-cache` forbids storing; `no-store` allows it for 60 s', '`no-store` is only for images'],
        'The names are confusing for historical reasons. `no-cache` = “revalidate every time” (often with an [[etag|ETag]] → 304). `no-store` is for private data like bank pages.'),
      choice('http2', 'What is the main change in HTTP/2 compared with HTTP/1.1?',
        ['Many requests and responses travel at the same time over one connection (multiplexing)', 'It uses UDP instead of TCP', 'It removes headers', 'It adds status codes'],
        'HTTP/1.1 sends one request at a time per connection, so browsers open about 6. HTTP/2 splits messages into frames and mixes them on one TCP connection — [[multiplexing]]. HTTP/3 then moves to QUIC on UDP.'),
    ],
    code: [
      {
        id: 'follow-redirects',
        title: 'Follow redirects',
        prompt: '`site` maps a URL to `(status, location)`. A 301 or 302 means “go to `location`”; any other status is the final answer. Starting at `url`, return `(final_url, hops)`. If you would need **more than** `max_hops` redirects, or you visit a URL twice (a loop), return `None`.',
        starter: `def follow(site, url, max_hops=5):
    # your code here
    pass`,
        tests: `site = {
    "http://a.com": (301, "https://a.com"),
    "https://a.com": (302, "https://a.com/home"),
    "https://a.com/home": (200, None),
    "https://x.com": (302, "https://y.com"),
    "https://y.com": (302, "https://x.com"),
}
assert follow(site, "https://a.com/home") == ("https://a.com/home", 0)
assert follow(site, "http://a.com") == ("https://a.com/home", 2)
assert follow(site, "http://a.com", max_hops=1) is None
assert follow(site, "https://x.com") is None`,
        hint: 'Keep a set of visited URLs and a hop counter. Loop while the status is 301/302: check the loop and the limit before you move to `location`.',
        solution: `def follow(site, url, max_hops=5):
    seen = {url}
    hops = 0
    status, location = site[url]
    while status in (301, 302):
        if hops == max_hops or location in seen:
            return None
        url = location
        seen.add(url)
        hops += 1
        status, location = site[url]
    return url, hops`,
      },
    ],
    explain: [
      {
        id: 'safe-retry-explain',
        question: 'A mobile app calls `POST /orders` and the request times out. What could have happened on the server, and how do you design the API so the user can safely try again?',
        points: [
          'A timeout does not mean failure: the order may have been created and only the response was lost',
          'POST is not idempotent, so a blind retry can create a second order or a second charge',
          'Client creates an idempotency key per order attempt and sends it on every retry',
          'Server stores key → result (with a unique constraint) and returns the saved result for repeats',
          'Retry only on timeouts, 502/503/504 — with backoff; never on 4xx',
        ],
        answer: 'A timeout only tells me that I did not get an answer. Three things could have happened: the request never arrived, the server is still working on it, or the order was created and the response was lost on the way back. POST is not idempotent, so if the app simply sends it again it may create a second order and charge the card twice. The fix is an idempotency key: when the user taps “Place order”, the app creates a random id and sends it in a header with the request and with every retry of that same order. The server saves the key together with the result, protected by a unique constraint in the database. If a request comes with a key it has already seen, it returns the saved result instead of doing the work again. The client then retries only on timeouts and on 502, 503 or 504, waiting a bit longer each time, and never retries a 4xx, because the same wrong request will fail again.',
      },
    ],
  },
  'os-processes-threads': {
    choice: [
      choice('thread-share', 'What do the threads of one process share?',
        ['The memory — global variables, the heap, open files; each thread has its own stack and registers', 'Nothing; each has its own memory', 'Only the stack', 'Only the CPU registers'],
        'Sharing memory makes threads cheap and fast to communicate — and is the source of race conditions.'),
      choice('states', 'A running process asks to read a file from disk. Which state does it go to?',
        ['Blocked (waiting), so the CPU can run another process', 'Ready', 'Running — it keeps the CPU while it waits', 'Finished'],
        'Disk and network are millions of CPU cycles slow. Waiting while holding the CPU would waste it.'),
      choice('conc-par', 'What is the difference between concurrency and parallelism?',
        ['Concurrency: tasks are in progress at the same time, taking turns; parallelism: tasks run at the same instant on different cores', 'They are the same', 'Parallelism is only for networks', 'Concurrency needs many cores'],
        'One core can give you [[concurrency]] (switching). Only several cores give you [[parallelism]].'),
      choice('gil-io', 'Your Python script downloads 200 web pages. Threads, or processes?',
        ['Threads (or asyncio): the work is waiting on the network, and a waiting thread releases the GIL', 'Processes: threads never help in Python', 'Neither: one loop is always fastest', 'Processes, because downloads use the CPU'],
        'The [[gil|GIL]] only matters while running Python code. I/O-bound work spends its time waiting, so threads overlap the waits.'),
      choice('race', 'Why can two threads running `counter += 1` lose an update?',
        ['It is three steps — read, add, write — and a switch between the read and the write lets both write the same value', 'Python ints cannot be shared', 'The GIL makes it impossible', 'Because `+=` creates a new thread'],
        'The operation is not [[atomic]]. The result depends on timing: a [[race condition]].'),
      choice('deadlock', 'Thread A holds lock 1 and waits for lock 2. Thread B holds lock 2 and waits for lock 1. What is this, and the simple fix?',
        ['A deadlock; make every thread take the locks in the same order', 'A race condition; add another lock', 'A context switch; use a bigger quantum', 'Normal waiting; it ends by itself'],
        'With one global order (always lock 1 before lock 2), a circle of waiting threads cannot form.'),
    ],
    code: [
      {
        id: 'detect-deadlock',
        title: 'Detect a deadlock',
        prompt: '`waits_for` maps each blocked thread to the thread it is waiting for (a thread waits for at most one other). Return `True` if some threads wait for each other in a circle — a deadlock.',
        starter: `def has_deadlock(waits_for):
    # your code here
    pass`,
        tests: `assert has_deadlock({"A": "B", "B": "A"}) is True
assert has_deadlock({"A": "B", "B": "C"}) is False
assert has_deadlock({"A": "B", "B": "C", "C": "A"}) is True
assert has_deadlock({"D": "A", "A": "B", "B": "C", "C": "B"}) is True
assert has_deadlock({}) is False`,
        hint: 'From each thread, follow the arrows while you can, keeping a set of threads on this walk. Meeting one again means a circle.',
        solution: `def has_deadlock(waits_for):
    for start in waits_for:
        seen = set()
        t = start
        while t in waits_for:
            if t in seen:
                return True
            seen.add(t)
            t = waits_for[t]
    return False`,
      },
    ],
    explain: [
      {
        id: 'proc-thread-explain',
        question: '“What is the difference between a process and a thread?” Give a real example of each and say what Python changes.',
        points: [
          'Process: a running program with its own address space; isolated, more costly to start, talks by copying (pipes, sockets)',
          'Thread: runs inside a process and shares its memory; cheap, fast to share data, but needs locks',
          'A crash in a thread kills the whole process; a crashed process does not hurt others',
          'Examples: browser tabs / Gunicorn workers as processes; a server handling requests on threads',
          'Python: the GIL lets one thread run Python code at a time → threads for I/O, processes for CPU',
        ],
        answer: 'A process is a running program with its own address space — its own code, heap, stack and open files — and the operating system keeps processes apart, so one cannot read or break another’s memory. A thread is a line of execution inside a process; all threads of a process share its memory, and each one only has its own stack and registers. That makes threads cheaper to create and very fast to share data, but shared data needs locks, and a crash in one thread brings down the whole process. Processes are safer but cost more to start and must copy data to talk, through pipes or sockets. Chrome runs tabs as separate processes so one bad page cannot crash the others; a web server handles many requests on threads inside one process. In CPython the GIL lets only one thread run Python code at a time, so I use threads or asyncio for I/O-bound work, and separate processes — `multiprocessing` or `ProcessPoolExecutor` — for CPU-bound work.',
      },
    ],
  },
  'sd-basics': {
    choice: [
      choice('stateless-lb', 'Users get logged out at random after you add a second app server behind a load balancer. Why?',
        ['Sessions are kept in each server’s memory; the next request may go to the other server', 'The load balancer deletes cookies', 'The database is too slow', 'Two servers cannot share a domain'],
        'App servers must be [[stateless]]: keep sessions in Redis or the database, or in a signed token.'),
      choice('replicas', 'Your app does 100 reads for every write and the database is at 90% CPU. What helps most?',
        ['Read replicas: send the reads to copies, keep the writes on the primary', 'A bigger CDN', 'Sharding the writes', 'More app servers'],
        'The bottleneck is reads. [[read replica|Replicas]] add read capacity; app servers were not the problem.'),
      choice('cache-aside', 'In the cache-aside pattern, what happens on a cache **miss**?',
        ['The app reads the database, stores the result in the cache with a TTL, and returns it', 'The cache reads the database by itself and the app waits', 'The request fails', 'The app writes to the database'],
        'The app manages the cache: check cache → on a miss read the DB → fill the cache. Next time it is a hit.'),
      choice('stale-cache', 'A user changes their profile name, but the old name keeps showing for minutes. What is the usual fix?',
        ['Delete (invalidate) the cache key when the data is written, and keep a TTL as a safety net', 'Make the cache bigger', 'Turn off the database', 'Add a read replica'],
        'After the write, the next read misses and refills the cache with the new value.'),
      choice('queue', 'Uploading a video must also create 5 sizes of it, which takes a minute. How do you keep the upload request fast?',
        ['Put a “process this video” job on a message queue and let worker processes do it in the background', 'Make the user wait 60 seconds', 'Do it on the load balancer', 'Cache the video'],
        'A [[message queue]] moves slow work out of the request. If workers fall behind, the queue grows instead of the site slowing down.'),
      choice('estimate', PRINT, ['116', '1157', '12', '86400'],
        '1 million users × 10 requests = 10 million a day, divided by 86,400 seconds ≈ 116 requests per second on average.',
        'dau = 1_000_000\nprint(round(dau * 10 / 86_400))'),
    ],
    code: [
      {
        id: 'route-query',
        title: 'Route queries to the primary or a replica',
        prompt: 'Return `"primary"` for SQL that **changes** data (it starts with `INSERT`, `UPDATE` or `DELETE`, in any case, maybe after spaces) and `"replica"` for everything else.',
        starter: `def route(sql):
    # your code here
    pass`,
        tests: `assert route("SELECT * FROM users") == "replica"
assert route("insert into posts values (1)") == "primary"
assert route("   UPDATE users SET name = 'A'") == "primary"
assert route("Delete from posts") == "primary"
assert route("select count(*) from orders") == "replica"`,
        hint: '`first = sql.strip().split()[0].upper()`, then check it against a set of words.',
        solution: `def route(sql):
    first = sql.strip().split()[0].upper()
    return "primary" if first in {"INSERT", "UPDATE", "DELETE"} else "replica"`,
      },
    ],
    explain: [
      {
        id: 'scale-story',
        question: '“Your app runs on one server and is growing towards a million users.” Walk through how you would scale it, step by step, and why each step.',
        points: [
          'Start: app + database on one machine; a single point of failure',
          'Move the database to its own machine; scale up first (simple)',
          'Several stateless app servers behind a load balancer with health checks; sessions in Redis or tokens',
          'Read replicas for read-heavy load; failover for the primary; sharding later if writes do not fit',
          'Cache (cache-aside + TTL) for hot data, CDN for static files, a queue + workers for slow jobs; measure before each step',
        ],
        answer: 'At the start the web app and the database share one machine, which is simple but a single point of failure. The first steps are to move the database to its own server and to scale up, because a bigger machine needs no code change. When one app server is not enough, I run several behind a load balancer that checks their health; for that the app servers must be stateless, so sessions move to Redis or into tokens. Most apps read far more than they write, so next I add read replicas for the reads and keep writes on the primary, with failover so a replica can take over if the primary dies. Hot data goes into a cache with the cache-aside pattern and a TTL, which takes most reads off the database, and images, CSS and JavaScript go to a CDN near the users. Slow work like sending emails or resizing images goes onto a message queue handled by background workers. Only if the writes outgrow one primary would I shard the data by user id. At each step I would measure first, so I fix the real bottleneck.',
      },
    ],
  },
}
