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
]
