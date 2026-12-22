import type { ChoiceQuestion, LessonTest } from '../types'
import { PRINT, choice } from './helpers'

// Tests of the Cybersecurity lessons; the second question of each concept is in CYBER_VARIANTS.
function alt(concept: string, question: string, options: string[], explain: string, code?: string): ChoiceQuestion {
  return { id: `${concept}-b`, concept, question, options, answer: 0, explain, code }
}

export const CYBER_TESTS: Record<string, LessonTest> = {
  'cyber-cia-threats': {
    choice: [
      choice('cia-triad', 'An attacker changes the delivery address of other people’s orders, but reads nothing else. Which part of the CIA triad is broken?',
        ['Integrity', 'Confidentiality', 'Availability', 'None, nothing was stolen'],
        'Data was changed without permission: that breaks [[integrity]].'),
      choice('threat-vulnerability', 'Your server runs an old library with a known bug. A bot scans the internet for that bug. Which is the vulnerability?',
        ['The old library with the known bug', 'The bot that scans the internet', 'The server’s owner', 'The internet itself'],
        'The [[vulnerability]] is the weakness. The bot is the [[threat]] that can use it.'),
      choice('risk-score', 'Which risk do you fix first?',
        ['Likely and very harmful: likelihood 4, impact 5', 'Very likely but harmless: likelihood 5, impact 1', 'Very rare and harmless: likelihood 1, impact 1', 'Rare but harmful: likelihood 1, impact 5'],
        '[[risk|Risk]] is likelihood × impact: 4 × 5 = 20 is the biggest score.'),
      choice('attack-surface', 'Which change makes the attack surface smaller?',
        ['Turning off an old API endpoint that nobody uses', 'Adding a new file upload page', 'Opening a database port to the internet', 'Installing three more libraries'],
        'Fewer places to send input means fewer doors. The other changes add to the [[attack surface]].'),
      choice('defense-in-depth', 'Why check permissions in the API when the web page already hides the admin button?',
        ['Defense in depth: if one layer fails or is skipped, the next one still stops the attacker', 'Because the web page is slow', 'To make the code shorter', 'It is not needed when the button is hidden'],
        'Anyone can call the API without your web page. [[defense in depth|Several layers]] mean one mistake is not the end.'),
      choice('least-privilege', 'A service only sends weekly report emails. What database access should it get?',
        ['Read-only access to the tables the report needs', 'Full admin access, to be safe', 'The same access as the main app', 'Write access to every table'],
        '[[least privilege|Least privilege]]: only what the job needs, so a stolen service can do little harm.'),
    ],
    code: [
      {
        id: 'can-access',
        title: 'Deny by default',
        prompt: '`roles` maps a user to a list of roles, and `grants` maps a role to a set of actions. Return `True` when **any** of the user’s roles grants `action`. Unknown users and unknown roles get nothing.',
        starter: `def can_access(user, action, roles, grants):
    # your code here
    pass`,
        tests: `ROLES = {"an": ["viewer"], "binh": ["viewer", "editor"], "chi": ["ghost"]}
GRANTS = {"viewer": {"read"}, "editor": {"read", "write"}, "admin": {"read", "write", "delete"}}
assert can_access("an", "read", ROLES, GRANTS) is True
assert can_access("an", "write", ROLES, GRANTS) is False
assert can_access("binh", "write", ROLES, GRANTS) is True
assert can_access("binh", "delete", ROLES, GRANTS) is False
assert can_access("chi", "read", ROLES, GRANTS) is False
assert can_access("dung", "read", ROLES, GRANTS) is False`,
        hint: 'Use `roles.get(user, [])` and `grants.get(role, set())`, so anything unknown becomes empty.',
        solution: `def can_access(user, action, roles, grants):
    return any(action in grants.get(role, set()) for role in roles.get(user, []))`,
      },
    ],
    explain: [
      {
        id: 'first-security-review',
        question: 'A small startup asks you to look at the security of their new web app. You have one day. Where do you start?',
        points: [
          'Find what matters most to protect: which data and services, and what C, I or A would cost the business',
          'List the attack surface: public endpoints, logins, uploads, admin pages, libraries',
          'Rank risks by likelihood × impact and fix the top few first',
          'Check least privilege: accounts, API keys and services with more access than they need',
          'Add layers (defense in depth): permission checks in the API, not only in the page',
        ],
        answer: 'I would start with what they must protect: customer data, payments, the service being up, and what a leak, a change or an outage would cost them. Then I would list the attack surface, every public endpoint, login, upload and admin page, and the libraries they depend on, because that is where an attacker gets in. With that list I would rank the risks by likelihood times impact, so the day goes to the few problems that matter most, like an admin page without a login. I would also check least privilege: accounts, API keys and services with more access than their job needs. Finally I would look for missing layers, for example permission checks that only live in the web page and not in the API.',
      },
    ],
  },
  'cyber-threat-modeling': {
    choice: [
      choice('four-questions', 'When is the best time to threat model a new feature?',
        ['While it is still a design, before most of the code is written', 'After it has been hacked', 'Only once a year', 'Right before the company is sold'],
        'Changing a design is cheap. Changing code in production is expensive. A [[threat model]] is most useful early.'),
      choice('trust-boundary', 'In a data flow diagram, where do you look for threats first?',
        ['Where arrows cross a trust boundary, like from the internet into the API', 'Inside the database', 'At the colors of the diagram', 'Only at the arrows inside the company network'],
        'Data that crosses a [[trust boundary]] comes from a less trusted place, so it needs checks.'),
      choice('stride-s-t', 'An attacker steals a user’s session cookie and uses the app as that user. Which STRIDE threat is it?',
        ['Spoofing', 'Tampering', 'Repudiation', 'Denial of service'],
        'Pretending to be someone else is spoofing. It breaks authentication.'),
      choice('stride-r-i', 'An error page shows the full database connection string to any visitor. Which STRIDE threat is it?',
        ['Information disclosure', 'Elevation of privilege', 'Spoofing', 'Repudiation'],
        'Secret data reaches people who should not see it: information disclosure breaks confidentiality.'),
      choice('stride-d-e', 'A normal user sends `"role": "admin"` in their profile update and becomes an admin. Which STRIDE threat is it?',
        ['Elevation of privilege', 'Denial of service', 'Information disclosure', 'Repudiation'],
        'The user gained rights they should not have: elevation of privilege breaks authorization.'),
      choice('threat-response', 'Your team decides to remove an old “export all users” button because almost nobody uses it. Which response is that?',
        ['Eliminate', 'Mitigate', 'Transfer', 'Accept'],
        'Removing the feature that causes the threat eliminates it. Mitigate would add a control and keep the feature.'),
    ],
    code: [
      {
        id: 'open-threats',
        title: 'The threat list for the next sprint',
        prompt: 'Each threat is a dict with `name`, `likelihood`, `impact` (1 to 5) and `status` (`"open"` or `"done"`). Return the names of the **open** threats, biggest `likelihood * impact` first. Equal scores are sorted by name.',
        starter: `def open_threats(threats):
    # your code here
    pass`,
        tests: `T = [
    {"name": "huge uploads", "likelihood": 4, "impact": 4, "status": "open"},
    {"name": "no owner check", "likelihood": 3, "impact": 4, "status": "done"},
    {"name": "gps in photos", "likelihood": 3, "impact": 3, "status": "open"},
    {"name": "brute force login", "likelihood": 4, "impact": 4, "status": "open"},
]
assert open_threats(T) == ["brute force login", "huge uploads", "gps in photos"]
assert open_threats([{"name": "x", "likelihood": 1, "impact": 1, "status": "done"}]) == []
assert open_threats([]) == []`,
        hint: 'Filter on `status == "open"`, then sort with the key `(-score, name)`.',
        solution: `def open_threats(threats):
    open_ones = [t for t in threats if t["status"] == "open"]
    open_ones.sort(key=lambda t: (-t["likelihood"] * t["impact"], t["name"]))
    return [t["name"] for t in open_ones]`,
      },
    ],
    explain: [
      {
        id: 'threat-model-reset',
        question: 'Threat model a “forgot password” feature: the user types an email, gets a link, and sets a new password.',
        points: [
          'Draw it: browser, API, user database, email service, and the trust boundaries between them',
          'Spoofing: someone resets another user’s password, so the link must be random, single use and expire soon',
          'Information disclosure: the page must not say whether an email has an account',
          'Denial of service: limit how many reset emails one address or one IP can ask for',
          'Repudiation: log every reset; rank the threats and name a response for the top ones',
        ],
        answer: 'I would first draw the flow: the browser sends an email to the API, the API looks up the user in the database and asks the email service to send a link, and later the browser sends the token and the new password. The trust boundaries are the browser to API arrow and the API to email service arrow. Going through STRIDE, the biggest threat is spoofing: an attacker resetting someone else’s password, so the token must be long and random, used only once and expire within minutes. Information disclosure: the page should give the same message whether the email exists or not, so attackers cannot list accounts. Denial of service and spam: limit how many reset emails one address or one IP can ask for in an hour. Repudiation: log every reset and tell the user by email that the password changed. Then I would rank these by likelihood times impact and turn the top ones into tickets.',
      },
    ],
  },
  'cyber-hashing': {
    choice: [
      choice('hash-properties', 'You change one letter in a 10 MB file and hash it again with SHA-256. What happens to the fingerprint?',
        ['It is completely different, and still 64 hex characters long', 'Only one character of it changes', 'It gets one character longer', 'It stays the same, because the file is almost the same'],
        'A [[cryptographic hash]] gives a totally different fingerprint for a tiny change, and its length never changes.'),
      choice('hash-integrity', 'A download page shows the SHA-256 of the installer. What does checking it tell you?',
        ['Whether your copy is byte for byte the file the page describes', 'Whether the program has no bugs', 'Who wrote the program', 'Whether the download was fast'],
        'Same fingerprint means same bytes: the hash protects [[integrity]]. It says nothing about bugs.'),
      choice('weak-hashes', 'Which hash should you choose to check files against attackers today?',
        ['SHA-256', 'MD5', 'SHA-1', 'Python’s built-in hash()'],
        'MD5 and SHA-1 have known collisions, and hash() is only for dictionaries. Use SHA-256 or SHA-3.'),
      choice('hmac-proof', 'Why does Stripe send an HMAC of each webhook instead of a plain SHA-256 of the body?',
        ['Only someone who knows the shared secret can make a valid HMAC; anyone can compute a SHA-256', 'An HMAC is shorter', 'SHA-256 does not work on JSON', 'An HMAC also encrypts the body'],
        'An attacker who changes the body can compute a new SHA-256, but not a new [[hmac|HMAC]] without the secret.'),
      choice('constant-time', 'Why compare webhook signatures with hmac.compare_digest and not with ==?',
        ['== can stop at the first different character, so timing can leak the signature step by step', '== does not work on strings', 'compare_digest is faster', 'compare_digest also checks the timestamp'],
        'compare_digest takes the same time however many characters match, so response times reveal nothing.'),
      choice('webhook-check', 'Your server gets a webhook whose signature does not match. What should it do?',
        ['Reject it and do nothing with the body', 'Process it but write a warning in the log', 'Process it if the JSON looks valid', 'Ask the sender to send it again with a new secret'],
        'A wrong signature means the request did not come from the provider, or was changed. Never act on it.'),
    ],
    code: [
      {
        id: 'tampered-records',
        title: 'Find the tampered records',
        prompt: 'Each record is `(data, saved)`: `data` is bytes and `saved` is the SHA-256 hex digest saved when the record was written. Return the **indexes** of the records whose data no longer matches its saved digest.',
        starter: `import hashlib

def tampered(records):
    # your code here
    pass`,
        tests: `import hashlib
h = lambda b: hashlib.sha256(b).hexdigest()
R = [(b"an:100", h(b"an:100")), (b"binh:900", h(b"binh:90")), (b"chi:50", h(b"chi:50")), (b"dung:1", "0" * 64)]
assert tampered(R) == [1, 3]
assert tampered([]) == []
assert tampered(R[:1]) == []`,
        hint: 'Loop with `enumerate(records)` and keep `i` when `hashlib.sha256(data).hexdigest() != saved`.',
        solution: `import hashlib

def tampered(records):
    return [i for i, (data, saved) in enumerate(records) if hashlib.sha256(data).hexdigest() != saved]`,
      },
    ],
    explain: [
      {
        id: 'webhook-design',
        question: 'You build the endpoint that receives payment webhooks from a provider. How do you make sure nobody can fake a “payment succeeded” event?',
        points: [
          'Share a secret with the provider and keep it out of the code (environment or secret store)',
          'Compute HMAC-SHA256 of the raw body with that secret',
          'Compare it with the signature header using a constant-time compare',
          'Reject requests with a wrong signature or an old timestamp, so recorded requests cannot be sent again',
          'Explain why a plain hash is not enough: anyone can compute it',
        ],
        answer: 'The provider and I share a secret, which I keep in an environment variable or a secret store, never in the code. For each request, I compute HMAC-SHA256 of the raw body, exactly as received, with that secret, and compare it with the signature header using a constant-time compare like hmac.compare_digest, so timing does not leak anything. If it does not match, I reject the request and ignore the body. I also check the timestamp the provider signs and reject old requests, so an attacker cannot record a real event and send it again. A plain SHA-256 would not help, because anyone who changes the body can compute a new one; only the secret makes the signature hard to fake.',
      },
    ],
  },
  'cyber-encryption': {
    choice: [
      choice('sym-asym', 'What is the main difference between symmetric and asymmetric encryption?',
        ['Symmetric uses one shared key; asymmetric uses a public key to lock and a private key to unlock', 'Symmetric is for text, asymmetric is for images', 'Asymmetric is faster', 'Symmetric needs no key'],
        '[[symmetric encryption|Symmetric]]: one key for both. [[asymmetric encryption|Asymmetric]]: a key pair.'),
      choice('hybrid', 'Why does TLS not encrypt all the data with asymmetric keys?',
        ['Asymmetric encryption is slow; it is used to agree on a key, then fast symmetric encryption carries the data', 'Asymmetric keys are not secure', 'Browsers do not support asymmetric keys', 'It does, for every byte'],
        'Real systems use both: asymmetric to set up a secret, symmetric for speed.'),
      choice('aead', 'Why is AES-GCM better than encryption without a MAC?',
        ['It also detects changes: decryption fails if the ciphertext was modified', 'It makes the ciphertext smaller', 'It needs no key', 'It hides how long the message is'],
        '[[authenticated encryption|Authenticated encryption]] protects confidentiality and integrity.'),
      choice('nonce', 'You encrypt every record in a table with AES-GCM and the same key. What about the nonce?',
        ['Create a new random nonce for every record', 'Use one fixed nonce for the whole table', 'Use the key as the nonce', 'Leave it empty'],
        'A [[nonce]] must never repeat with the same key; reusing one can reveal the data.'),
      choice('use-library', 'A teammate wrote their own cipher because “nobody knows how it works, so nobody can break it”. What do you say?',
        ['Use a well-known library like cryptography; secret designs are usually easy to break', 'Great, secret algorithms are the safest', 'Fine, if the code has unit tests', 'Fine, if the key is long'],
        'Strong ciphers stay strong even when everybody knows how they work. Home-made ones rarely do.'),
      choice('encrypt-where', 'A thief steals a hard disk from your data center. Which protection keeps the data unreadable?',
        ['Encryption at rest', 'Encryption in transit (TLS)', 'A strong login password on the website', 'A firewall'],
        'TLS protects data on the network. Data on the disk needs encryption at rest.'),
    ],
    code: [
      {
        id: 'recover-key',
        title: 'One known message is enough',
        prompt: 'With a toy XOR cipher, `ciphertext[i] = plain[i] ^ key[i]`. Given one `plain` message and its `ciphertext` (same length), return the key bytes. This is why a one-time key must never be used twice.',
        starter: `def recover_key(plain, ciphertext):
    # your code here
    pass`,
        tests: `import secrets
key = secrets.token_bytes(11)
msg = b"PAY 100 USD"
ct = bytes(m ^ k for m, k in zip(msg, key))
assert recover_key(msg, ct) == key
assert recover_key(b"", b"") == b""
assert recover_key(b"A", b"@") == b"\\x01"`,
        hint: 'XOR is its own inverse: `plain ^ key ^ plain == key`.',
        solution: `def recover_key(plain, ciphertext):
    return bytes(p ^ c for p, c in zip(plain, ciphertext))`,
      },
    ],
    explain: [
      {
        id: 'protect-backups',
        question: 'Your company copies the database to cloud storage every night. How would you protect those backups?',
        points: [
          'Encrypt the backups at rest with authenticated encryption (for example AES-GCM) from a well-known library',
          'Keep the key outside the backup and the code, in a key manager, with access only for the backup job',
          'Use TLS when the backup travels to the storage',
          'Restrict who can read the bucket (least privilege) and log access',
          'Test restoring a backup, so encryption does not lock you out',
        ],
        answer: 'I would encrypt each backup before it leaves the server, with authenticated encryption like AES-GCM from a well-known library, so a leaked file is only noise and any change is detected. The key would live in a key manager, not next to the backup and not in the code, and only the backup and restore jobs could use it. The upload itself goes over TLS, so the data is also protected in transit. The bucket would be private, with access for as few accounts as possible and every read logged. Finally I would test a restore regularly, because a backup you cannot decrypt is as bad as no backup.',
      },
    ],
  },
  'cyber-signatures': {
    choice: [
      choice('signature-proof', 'A software update has a valid digital signature from the vendor. What does that prove?',
        ['It came from the owner of the vendor’s private key and was not changed', 'It has no bugs', 'It was downloaded over TLS', 'Nobody else has read it'],
        'A [[digital signature]] proves who and what: authenticity and integrity, not quality or secrecy.'),
      choice('sign-verify-keys', 'Which key creates a signature and which key checks it?',
        ['The private key signs; the public key checks', 'The public key signs; the private key checks', 'The same shared key does both', 'The certificate authority’s key does both'],
        'Only the owner can sign, and anyone with the [[public key]] can check.'),
      choice('sig-vs-hmac', 'Thousands of phones must check that an update is real. Why use a signature instead of an HMAC?',
        ['With an HMAC every phone would hold the secret and could create fake updates; a signature needs only the public key to check', 'HMAC is too slow on phones', 'Signatures are shorter', 'HMAC cannot be used with files'],
        'An [[hmac|HMAC]] key both creates and checks, so it must stay secret. A signature splits those powers.'),
      choice('certificate-ca', 'What does a certificate for shop.example contain at its core?',
        ['The public key for shop.example, signed by a certificate authority', 'The private key of shop.example', 'The password of the site admin', 'A list of every user of the shop'],
        'A [[certificate]] is a signed statement: this public key belongs to this name. The [[certificate authority]] signs it.'),
      choice('cert-expiry', 'Let’s Encrypt certificates last 90 days. What is the safe way to handle that?',
        ['Renew automatically and alert before the expiry date', 'Write the date in a calendar and renew by hand', 'Buy a certificate that never expires', 'Turn off the date check in the browser'],
        'Short lifetimes are only safe with automatic renewal. Manual renewal is how expired certificates take sites down.'),
      choice('signatures-daily', 'Which of these relies on digital signatures?',
        ['Your phone refusing to install an app update that was changed', 'A password field hiding the characters you type', 'A database index making a query faster', 'A load balancer spreading requests'],
        'App stores and operating systems check signatures before installing anything.'),
    ],
    code: [
      {
        id: 'cert-status',
        title: 'Certificate status',
        prompt: 'Each certificate is `(name, not_before, not_after)` with `date` values. Return a dict mapping each name to `"valid"`, `"expired"` (today is after `not_after`) or `"not yet valid"` (today is before `not_before`). Both end dates count as valid.',
        starter: `from datetime import date

def cert_status(certs, today):
    # your code here
    pass`,
        tests: `from datetime import date
C = [("a", date(2027, 11, 1), date(2028, 1, 30)), ("b", date(2027, 9, 1), date(2027, 11, 30)), ("c", date(2027, 12, 2), date(2028, 3, 1))]
assert cert_status(C, date(2027, 12, 1)) == {"a": "valid", "b": "expired", "c": "not yet valid"}
assert cert_status(C, date(2027, 11, 30)) == {"a": "valid", "b": "valid", "c": "not yet valid"}
assert cert_status([], date(2027, 12, 1)) == {}`,
        hint: 'Check `today > not_after` first, then `today < not_before`, otherwise it is valid.',
        solution: `from datetime import date

def cert_status(certs, today):
    result = {}
    for name, not_before, not_after in certs:
        if today > not_after:
            result[name] = "expired"
        elif today < not_before:
            result[name] = "not yet valid"
        else:
            result[name] = "valid"
    return result`,
      },
    ],
    explain: [
      {
        id: 'cert-outage',
        question: 'On Saturday the shop’s certificate expired and every customer saw a browser warning for six hours. How do you stop this from happening again?',
        points: [
          'Say what happened: the certificate passed its not_after date and browsers block expired certificates',
          'Automate renewal (for example with Let’s Encrypt and an ACME client) well before expiry',
          'Monitor the expiry date of every certificate and alert days before, to a team, not one person',
          'Keep a list of all certificates and domains, including APIs and internal services',
          'Mention that lifetimes are getting shorter (90 days, 45 by 2028), so manual renewal does not scale',
        ],
        answer: 'The certificate passed its not_after date, and browsers refuse expired certificates, so the shop was effectively down even though the code was fine. First I would automate renewal, for example with Let’s Encrypt and an ACME client that renews a month before expiry, so no human has to remember. Second, monitoring: a check that reads the expiry date of every certificate and alerts the team channel a few weeks and a few days before, not one person’s email. Third, an inventory of every domain and certificate, including APIs and internal services, because the forgotten one is usually the one that expires. Lifetimes keep getting shorter, 90 days today and 45 days by 2028 at Let’s Encrypt, so anything manual will fail again.',
      },
    ],
  },
  'cyber-passwords': {
    choice: [
      choice('never-plain', 'Why is encrypting passwords in the database not good enough?',
        ['Whoever gets the key can decrypt every password', 'Encryption makes login too slow', 'Encrypted passwords cannot be compared at all', 'Encryption is not allowed by law'],
        'Encryption can be undone. Store a [[password hashing|password hash]], which cannot.'),
      choice('fast-hash', 'Why is plain SHA-256 a bad way to store passwords?',
        ['It is fast, so attackers can try a huge number of guesses and use precomputed tables', 'It produces hashes that are too long', 'It cannot hash Unicode text', 'It is not one-way'],
        'Speed helps attackers. Unsalted fast hashes fall to a [[rainbow table|lookup table]] of common passwords.'),
      choice('salt', 'Two users both choose “qwerty123”. With a proper salt, what do their stored hashes look like?',
        ['Different, because each user has their own random salt', 'The same, because the passwords are the same', 'Empty, because the salt replaces the hash', 'The same, but encrypted'],
        'A [[salt]] per user makes equal passwords give different hashes.'),
      choice('slow-hash', 'Which choice does OWASP recommend first for new systems?',
        ['Argon2id', 'MD5 with a salt', 'SHA-256 run once', 'AES encryption'],
        'Argon2id is slow and needs memory, which makes guessing expensive. Then scrypt, bcrypt or PBKDF2.'),
      choice('nist-rules', 'Which rule matches NIST SP 800-63B for a password that is the only factor?',
        ['At least 15 characters, checked against a list of common or leaked passwords', 'At least 8 characters with one digit, one symbol and one capital', 'Forced change every 90 days', 'A password hint the user can see'],
        'NIST drops composition rules and forced changes, and asks for length plus a blocklist.'),
      choice('password-check', 'Why store the algorithm and iteration count next to each password hash?',
        ['So you can check old hashes and upgrade them to stronger settings at the next login', 'So the user can see them', 'Because the hash cannot be checked without being decrypted', 'To make the database smaller'],
        'With the settings saved, old records still verify and can be re-hashed with a higher cost.'),
    ],
    code: [
      {
        id: 'crack-unsalted',
        title: 'Why a salt matters',
        prompt: '`leak` maps a user to the **unsalted** SHA-256 hex hash of their password. `wordlist` is a list of common passwords. Return a dict of the users you can crack, mapped to their password.',
        starter: `import hashlib

def crack(leak, wordlist):
    # your code here
    pass`,
        tests: `import hashlib
h = lambda s: hashlib.sha256(s.encode()).hexdigest()
LEAK = {"an": h("qwerty"), "binh": h("tea-kettle-on-mars"), "chi": h("123456"), "dung": h("qwerty")}
assert crack(LEAK, ["123456", "password", "qwerty"]) == {"an": "qwerty", "chi": "123456", "dung": "qwerty"}
assert crack(LEAK, []) == {}
assert crack({}, ["qwerty"]) == {}`,
        hint: 'Build one dict `{hash: word}` from the wordlist first, then look up each user’s hash in it.',
        solution: `import hashlib

def crack(leak, wordlist):
    table = {hashlib.sha256(w.encode()).hexdigest(): w for w in wordlist}
    return {user: table[h] for user, h in leak.items() if h in table}`,
      },
    ],
    explain: [
      {
        id: 'password-leak',
        question: 'You join a startup and find passwords stored as plain SHA-256. How do you move to safe storage with as few forced resets as possible?',
        points: [
          'Explain the risk: fast, unsalted hashes are easy to crack with lookup tables and many guesses',
          'Pick a slow, salted hash: Argon2id (or scrypt, bcrypt, PBKDF2 with OWASP settings)',
          'At each user’s next successful login, re-hash the password they typed with the new algorithm',
          'Accounts that never log in again: force a reset after a deadline, so no old hash stays',
          'Store algorithm and cost with each hash so you can raise them later; consider resets if a leak is suspected',
        ],
        answer: 'Plain SHA-256 is fast and unsalted, so if the table leaks, common passwords are cracked at once with a lookup table and the rest with a fast guessing run. I would move to Argon2id with a random salt per user, or scrypt, bcrypt or PBKDF2 with OWASP settings if Argon2id is not available. At login I still know the password the user just typed, so after a successful check against the old SHA-256 hash, I re-hash it with Argon2id and replace the record. Accounts that do not log in within a few months get a forced reset, so no old hash stays in the table. Each record stores its algorithm and cost, so we can raise the cost later. If there is any sign the old table already leaked, I would also force resets for those users.',
      },
    ],
  },
  'cyber-sessions-jwt': {
    choice: [
      choice('session-id', 'What makes a session id safe to use?',
        ['It is long and random, so nobody can guess another user’s id', 'It contains the user’s name, so it is easy to debug', 'It counts up, like 1, 2, 3', 'It is the user’s password hashed'],
        'A [[session]] id must be unguessable: OWASP asks for at least 64 bits of randomness.'),
      choice('cookie-flags', 'What does the HttpOnly flag on a session cookie do?',
        ['JavaScript on the page cannot read the cookie', 'The cookie is only sent over HTTPS', 'The cookie is deleted after one hour', 'The cookie is encrypted'],
        'HttpOnly keeps an injected script from stealing the id. Secure is the HTTPS-only flag.'),
      choice('session-fixation', 'Why give the user a new session id right after login?',
        ['An attacker may have planted the old id before login and would then share the logged-in session', 'To make the cookie smaller', 'Because ids expire after every request', 'So the user can log in twice'],
        'Renewing the id after login stops [[session fixation]].'),
      choice('jwt-readable', 'A JWT payload contains the user’s email. Who can read it?',
        ['Anyone who has the token, because the payload is only base64url', 'Only the server that has the secret', 'Nobody, it is encrypted', 'Only the user, with their password'],
        'A [[jwt|JWT]] is signed, not encrypted. Never put secrets in it.'),
      choice('jwt-verify', 'A token arrives with "alg": "none" in its header. What should the server do?',
        ['Reject it: accept only the algorithm the server expects', 'Accept it, there is no signature to check', 'Accept it if the payload looks normal', 'Switch to the algorithm in the header'],
        'Attackers set alg to none to skip the signature check. Always fix the allowed algorithms.'),
      choice('session-vs-jwt', 'Which is easier to cancel at once when a user clicks “log out of all devices”?',
        ['Server sessions: delete them on the server', 'Long-lived JWTs: they expire by themselves', 'Both are equally easy', 'Neither can be cancelled'],
        'A JWT stays valid until exp unless you add extra machinery. A session is gone once deleted.'),
    ],
    code: [
      {
        id: 'active-sessions',
        title: 'End idle sessions',
        prompt: '`sessions` maps a session id to `(user, last_seen)` in seconds. Return a **new** dict without the sessions that have been idle for more than `idle_limit` seconds at time `now`. A session idle for exactly `idle_limit` stays.',
        starter: `def active_sessions(sessions, now, idle_limit):
    # your code here
    pass`,
        tests: `S = {"a1": ("an", 1000), "b2": ("binh", 1500), "c3": ("chi", 1900)}
assert active_sessions(S, 2000, 600) == {"b2": ("binh", 1500), "c3": ("chi", 1900)}
assert active_sessions(S, 2000, 500) == {"b2": ("binh", 1500), "c3": ("chi", 1900)}
assert active_sessions(S, 2000, 99) == {}
assert active_sessions(S, 2000, 100) == {"c3": ("chi", 1900)}
assert S["a1"] == ("an", 1000)`,
        hint: 'Use a dict comprehension and keep entries where `now - last_seen <= idle_limit`.',
        solution: `def active_sessions(sessions, now, idle_limit):
    return {sid: (user, seen) for sid, (user, seen) in sessions.items() if now - seen <= idle_limit}`,
      },
    ],
    explain: [
      {
        id: 'logout-everywhere',
        question: 'A user reports that their phone was stolen while logged in to your app. How do you cut off that device, and how does your choice of sessions or JWT change the answer?',
        points: [
          'With server sessions: delete the user’s sessions on the server, and every device is logged out at once',
          'With JWTs: they stay valid until exp, so keep access tokens short-lived and cancel the refresh token',
          'For instant cut-off with JWTs, add a deny list of cancelled tokens checked on each request',
          'Ask the user to change their password and check MFA, and log the event',
          'Default for a web app: server sessions in HttpOnly, Secure, SameSite cookies',
        ],
        answer: 'With server sessions it is simple: I delete every session of that user, or just the one for the phone, and the next request from it is rejected. With JWTs the token stays valid until its exp, so the design matters. Access tokens should live only a few minutes, and the refresh token, which the server stores, gets cancelled, so the phone is cut off at the next refresh. If we need it to stop instantly, we add a small deny list of cancelled tokens that every service checks. I would also ask the user to change their password and log the event. This is one reason I prefer server sessions in HttpOnly, Secure, SameSite cookies for a normal web app.',
      },
    ],
  },
  'cyber-oauth': {
    choice: [
      choice('oauth-roles', 'In “Log in with Google” on a shopping site, which party checks the user’s password?',
        ['Google’s authorization server', 'The shopping site', 'The shopping site’s database', 'The browser'],
        'The app never sees the password. That is a key point of [[oauth|OAuth]].'),
      choice('oauth-vs-oidc', 'Which part gives the app the user’s identity, like a stable user id?',
        ['The ID token from OpenID Connect', 'The access token from OAuth 2.0', 'The scope list', 'The redirect URI'],
        '[[openid connect|OpenID Connect]] adds the ID token. An access token is for calling an API.'),
      choice('auth-code-flow', 'In the authorization code flow, what comes back to the browser after login?',
        ['A short-lived code, which the app’s server exchanges for tokens', 'The user’s password', 'The access token in the URL', 'The client secret'],
        'Only a code passes through the browser; the tokens go to the app’s server.'),
      choice('state-pkce', 'What does PKCE protect against?',
        ['Someone who steals the authorization code using it, because they lack the code verifier', 'Slow login pages', 'Users forgetting their password', 'Expired certificates'],
        'With [[pkce|PKCE]] the code is useless without the secret verifier that only the app has.'),
      choice('mfa-factors', 'Which pair is real multi-factor authentication?',
        ['A password and a code from an authenticator app', 'A password and a security question', 'Two different passwords', 'A username and a password'],
        '[[mfa|MFA]] needs different kinds of proof: something you know plus something you have.'),
      choice('phishing-resistant', 'Which second factor does a fake login page not defeat?',
        ['A passkey or security key (WebAuthn)', 'An SMS code', 'A TOTP code from an app', 'An email code'],
        'A [[passkey]] is tied to the real domain, so it does not work on the fake one.'),
    ],
    code: [
      {
        id: 'pkce-challenge',
        title: 'Make a PKCE challenge',
        prompt: 'Return the S256 code challenge for a `verifier` string: the SHA-256 of its ASCII bytes, encoded as base64url **without** `=` padding.',
        starter: `import base64
import hashlib

def pkce_challenge(verifier):
    # your code here
    pass`,
        tests: `assert pkce_challenge("dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk") == "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM"
assert len(pkce_challenge("a" * 43)) == 43
assert "=" not in pkce_challenge("x" * 50)`,
        hint: '`hashlib.sha256(verifier.encode()).digest()`, then `base64.urlsafe_b64encode(...)`, `.rstrip(b"=")` and `.decode()`.',
        solution: `import base64
import hashlib

def pkce_challenge(verifier):
    digest = hashlib.sha256(verifier.encode()).digest()
    return base64.urlsafe_b64encode(digest).rstrip(b"=").decode()`,
      },
    ],
    explain: [
      {
        id: 'login-with-google',
        question: 'Your team adds “Log in with Google” to a web app. Walk through the flow and the checks you would insist on.',
        points: [
          'Authorization code flow with PKCE and a random state; never the implicit flow',
          'Exact redirect URIs and the smallest scopes the app needs',
          'Exchange the code on the server and keep tokens out of the URL and localStorage',
          'Verify the ID token: signature, iss, aud equals our client id, exp',
          'Identify the user by iss + sub, not by email; then create our own session',
        ],
        answer: 'The app sends the browser to Google with our client id, the smallest scopes we need, a random state and a PKCE code challenge. The user logs in at Google only, and Google sends back a short-lived code to an exact redirect URI we registered. Our server checks that state matches, then exchanges the code plus the code verifier for tokens, so the tokens never sit in the URL or in localStorage. We verify the ID token like any JWT: the signature with Google’s public keys, iss, aud equal to our client id, and exp. Then we find or create the user by issuer and sub, which are stable, rather than by email, and start our own session in an HttpOnly cookie. We never use the old implicit flow.',
      },
    ],
  },
  'cyber-injection': {
    choice: [
      choice('injection-idea', 'What is the root cause of every injection bug?',
        ['User data is glued into code, so the data can change what the code does', 'The server is too slow', 'The password is too short', 'The database has no index'],
        '[[injection|Injection]] = data treated as code: SQL, shell commands, HTML.'),
      choice('parameterized', 'Which line is safe against SQL injection?',
        ['db.execute("SELECT * FROM users WHERE name = ?", (name,))', 'db.execute(f"SELECT * FROM users WHERE name = \'{name}\'")', 'db.execute("SELECT * FROM users WHERE name = \'" + name + "\'")', 'db.execute("SELECT * FROM users WHERE name = \'%s\'" % name)'],
        'Only the [[parameterized query]] sends the value separately from the SQL.'),
      choice('allow-list-names', 'A user chooses the sort column. How do you put it into the SQL safely?',
        ['Check it against a fixed allow list of column names', 'Pass it as a ? parameter', 'Remove all quotes from it', 'Put it in uppercase'],
        'Placeholders only work for values, so names need an [[allow list]].'),
      choice('validate-input', 'What is input validation good for?',
        ['Rejecting bad input early, as an extra layer next to parameterized queries', 'Replacing parameterized queries completely', 'Encrypting the input', 'Making the database faster'],
        'Validation reduces surprises, but it is not the main defense against injection.'),
      choice('command-injection', 'Which call is safe when name comes from the user?',
        ['subprocess.run(["convert", name, "out.png"])', 'subprocess.run(f"convert {name} out.png", shell=True)', 'os.system("convert " + name + " out.png")', 'subprocess.run("convert " + name, shell=True)'],
        'A list of arguments never goes through a shell, so ; or && in the name is just text.'),
      choice('db-privilege', 'Why give the app’s database account only SELECT, INSERT and UPDATE on its own tables?',
        ['If an injection bug is found, the attacker cannot drop tables or read other databases', 'It makes queries faster', 'Parameterized queries need it', 'Databases require it'],
        'Least privilege limits the damage of a bug you have not found yet.'),
    ],
    code: [
      {
        id: 'search-products',
        title: 'Search without injection',
        prompt: '`db` has a table `products(name, price)`. Return the sorted names of products whose name contains `term`. Use `LIKE` with a `?` placeholder and put the `%` signs in the **value**, not in the SQL text.',
        starter: `def search(db, term):
    # your code here
    pass`,
        tests: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE products (name TEXT, price INT)")
db.executemany("INSERT INTO products VALUES (?, ?)", [("red mug", 5), ("blue mug", 6), ("tea", 3)])
assert search(db, "mug") == ["blue mug", "red mug"]
assert search(db, "tea") == ["tea"]
assert search(db, "x' OR '1'='1") == []`,
        hint: '`db.execute("SELECT name FROM products WHERE name LIKE ?", ("%" + term + "%",))`.',
        solution: `def search(db, term):
    rows = db.execute("SELECT name FROM products WHERE name LIKE ?", ("%" + term + "%",)).fetchall()
    return sorted(name for (name,) in rows)`,
      },
    ],
    explain: [
      {
        id: 'injection-review',
        question: 'You review an old codebase that builds SQL with string formatting in many places. How do you fix it and keep it fixed?',
        points: [
          'Find every place that builds SQL from strings (f-strings, +, .format, % inside queries)',
          'Replace values with parameterized queries; use an allow list for names like sort columns',
          'Validate input at the edge as an extra layer',
          'Give the database account least privilege',
          'Keep it fixed: code review rules, a linter or static analysis check, and tests with attack strings',
        ],
        answer: 'First I would search the code for SQL built from strings: f-strings, plus signs, .format or percent formatting near SELECT, INSERT, UPDATE and DELETE, and raw SQL helpers inside the ORM. Each value becomes a parameter; for names that cannot be parameters, like a sort column, I add an allow list. I would add validation at the edge, for example types and lengths, as an extra layer, and reduce the database account to the rights the app needs, so a missed bug cannot drop tables. To keep it fixed, I would add a static analysis rule that flags string-built SQL in code review and a few tests that send quotes and OR 1=1 style inputs to the main endpoints.',
      },
    ],
  },
  'cyber-xss-csrf': {
    choice: [
      choice('xss-idea', 'What can an attacker do when their script runs in your page through XSS?',
        ['Anything the user can do on the page, like reading data and sending requests as them', 'Only change the page color', 'Nothing, scripts cannot run in other sites', 'Only read the server’s database directly'],
        '[[xss|XSS]] code runs as your site, with the user’s rights.'),
      choice('output-encoding', 'Which is the main defense against XSS?',
        ['Encoding output for the context where it is placed', 'Hashing all comments', 'Using POST instead of GET', 'A longer session id'],
        '[[output encoding|Output encoding]] turns special characters into harmless text.'),
      choice('csp', 'What does a Content Security Policy add?',
        ['The browser runs only scripts from sources you allow, which limits damage if XSS slips through', 'It encrypts the page', 'It replaces output encoding', 'It blocks all JavaScript'],
        'A [[content security policy]] is a second layer, not the first one.'),
      choice('csrf-idea', 'Why does a CSRF attack work at all?',
        ['The browser adds the user’s cookies to requests to your site even when another site starts them', 'The attacker knows the user’s password', 'The attacker can read your pages', 'The server has XSS'],
        '[[csrf|CSRF]] uses the cookies the browser sends automatically.'),
      choice('csrf-defense', 'Which set of defenses fits CSRF?',
        ['SameSite cookies, CSRF tokens and no changes on GET', 'HTML escaping and CSP', 'Parameterized queries', 'A stronger password hash'],
        'Escaping and CSP are for XSS. CSRF needs proof that the request came from your own page.'),
      choice('xss-vs-csrf', 'Which attack can read the answer from your server?',
        ['XSS, because its code runs inside your site', 'CSRF, because it uses the user’s cookies', 'Both equally', 'Neither'],
        'CSRF only sends; XSS runs inside, so it can read and send.'),
    ],
    code: [
      {
        id: 'safe-link',
        title: 'A safe link',
        prompt: 'Return `<a href="URL">TEXT</a>` with both parts escaped by `html.escape`. If the URL does not start with `"https://"` or `"http://"`, use `"#"` instead, so `javascript:` links cannot run code.',
        starter: `import html

def make_link(url, text):
    # your code here
    pass`,
        tests: `assert make_link("https://shop.example/a?b=1&c=2", "Shop") == '<a href="https://shop.example/a?b=1&amp;c=2">Shop</a>'
assert make_link("javascript:alert(1)", "Click") == '<a href="#">Click</a>'
assert make_link("https://x.example", "<b>hi</b>") == '<a href="https://x.example">&lt;b&gt;hi&lt;/b&gt;</a>'
assert make_link('https://x.example/" onclick="evil()', "x").count('"') == 2`,
        hint: 'Pick the URL first, then escape both with `html.escape` (it also escapes quotes).',
        solution: `import html

def make_link(url, text):
    if not url.startswith(("https://", "http://")):
        url = "#"
    return f'<a href="{html.escape(url)}">{html.escape(text)}</a>'`,
      },
    ],
    explain: [
      {
        id: 'comments-feature',
        question: 'Your team adds comments under blog posts, with a “delete comment” button. Which browser attacks do you design against, and how?',
        points: [
          'XSS: escape the comment text on output (or let the framework do it), no raw HTML',
          'If some formatting is needed, sanitize with a trusted library instead of allowing raw HTML',
          'Add a Content Security Policy and keep session cookies HttpOnly',
          'CSRF on delete: use POST/DELETE, never GET, with a CSRF token and SameSite cookies',
          'Check on the server that the user may delete that comment',
        ],
        answer: 'The main risk is stored XSS, because every reader sees every comment. I would store the text as is and escape it when showing it, which React or Django templates do by default, and never insert it as raw HTML; if we want bold or links, a trusted sanitizer library cleans the HTML first. A Content Security Policy that only allows our own scripts and HttpOnly session cookies limit the damage if something slips through. For the delete button, CSRF matters: it must be a POST or DELETE request, never a GET link, with a CSRF token from the session and SameSite cookies. And the server checks that the user is the comment’s author or a moderator before deleting.',
      },
    ],
  },
  'cyber-access-control': {
    choice: [
      choice('idor', 'A user changes /invoices/2001 to /invoices/2002 and sees another company’s invoice. What is the bug called?',
        ['IDOR, a missing ownership check', 'SQL injection', 'XSS', 'CSRF'],
        'An [[idor|IDOR]] is an object reference without a check that the user may use it.'),
      choice('server-side-check', 'Where must access control be enforced?',
        ['On the server, for every request', 'By hiding buttons in the page', 'In the mobile app only', 'In the database backup'],
        'Anyone can call the API directly, so only server checks count.'),
      choice('deny-default', 'A new admin endpoint is added but nobody wrote a permission rule for it. What should happen?',
        ['It is closed, because the default is deny', 'It is open until someone adds a rule', 'It is open to logged-in users', 'It is open on weekends'],
        'Deny by default turns forgotten rules into closed doors, not open ones.'),
      choice('mass-assignment', 'A profile update saves every field from the request into the user row. What can go wrong?',
        ['A user can send "role": "admin" and give themselves admin rights', 'The update becomes slow', 'Passwords get shorter', 'Nothing, the user owns their profile'],
        '[[mass assignment|Mass assignment]]: only copy the fields a user may change.'),
      choice('path-traversal', 'A download URL is /files?name=../../etc/passwd. What is the attack?',
        ['Path traversal: climbing out of the allowed folder', 'SSRF', 'CSRF', 'DNS spoofing'],
        'Resolve the path and check it stays inside the base folder.'),
      choice('ssrf', 'An “import from URL” feature fetches http://169.254.169.254/latest/meta-data/. What is happening?',
        ['SSRF: the attacker uses your server to reach an internal address', 'XSS in the import page', 'A brute-force attack', 'A normal import'],
        '[[ssrf|SSRF]] reaches places only your server can reach, like cloud metadata.'),
    ],
    code: [
      {
        id: 'owned-orders',
        title: 'Only my orders',
        prompt: '`orders` is a list of dicts with `id`, `owner` and `total`. Return the ids of the orders that belong to `user`, sorted. Ignore any `owner` value that came from the request: only `user` decides.',
        starter: `def my_order_ids(orders, user):
    # your code here
    pass`,
        tests: `O = [{"id": 3, "owner": "an", "total": 5}, {"id": 1, "owner": "binh", "total": 9}, {"id": 2, "owner": "an", "total": 7}]
assert my_order_ids(O, "an") == [2, 3]
assert my_order_ids(O, "binh") == [1]
assert my_order_ids(O, "chi") == []`,
        hint: 'A sorted list comprehension filtered by `o["owner"] == user`.',
        solution: `def my_order_ids(orders, user):
    return sorted(o["id"] for o in orders if o["owner"] == user)`,
      },
    ],
    explain: [
      {
        id: 'access-control-design',
        question: 'You build a multi-tenant invoicing app: each company sees only its own invoices, and some users are admins of their company. How do you make access control hard to get wrong?',
        points: [
          'Take the user and company from the session, never from ids or fields in the request',
          'Query through the company: every lookup filters by company_id, so other rows are never loaded',
          'Deny by default, with central checks (middleware or one policy function) instead of ad hoc ifs',
          'Allow-list the fields each role may change, to avoid mass assignment',
          'Return 404 for other companies’ objects, log denied attempts and add tests for cross-tenant access',
        ],
        answer: 'The user and company come only from the session. Every query goes through the company, for example invoices where company_id equals the session’s company, so another company’s rows are never even loaded and changing an id in the URL finds nothing. I would put the rules in one place, a policy function or middleware that denies by default, instead of scattered if statements, and admin rights would be checked there too. Updates copy only the fields each role is allowed to change, so nobody can set their own role. Objects from another company return 404, denied attempts are logged, and we keep tests that try to read and edit another tenant’s invoices.',
      },
    ],
  },
  'cyber-tls-mitm': {
    choice: [
      choice('mitm-where', 'Which situation lets a man in the middle see your traffic most easily?',
        ['A fake Wi-Fi hotspot with the café’s name', 'Using a long password', 'A server with a lot of memory', 'Reading a PDF offline'],
        'A [[man in the middle]] needs a spot on the path: Wi-Fi, a router or DNS.'),
      choice('verify-false', 'What does requests.get(url, verify=False) do?',
        ['It accepts any certificate, so a man in the middle is accepted too', 'It makes the request faster and still safe', 'It only skips the expiry date check', 'It turns off encryption but keeps the certificate check'],
        'Without verification there is no proof you are talking to the real server.'),
      choice('name-check', 'Why does the client check that the certificate name matches the host?',
        ['Otherwise an attacker could present a valid certificate for their own domain', 'To make the handshake shorter', 'Because DNS needs it', 'To pick the cipher'],
        'The chain proves the certificate is real; the name proves it is for this site.'),
      choice('hsts', 'What does Strict-Transport-Security tell the browser?',
        ['Use only HTTPS for this site for max-age seconds', 'Use HTTP for this site', 'Delete all cookies', 'Trust any certificate'],
        '[[hsts|HSTS]] stops SSL stripping by refusing plain HTTP.'),
      choice('mtls', 'In mutual TLS, what is different from normal TLS?',
        ['The client also shows a certificate, so the server knows which service is calling', 'There is no encryption', 'Only the client has a certificate', 'It works without certificates'],
        '[[mutual tls|Mutual TLS]] authenticates both sides.'),
      choice('pinning', 'What do OWASP, Android and Apple advise most apps about certificate pinning?',
        ['Rely on normal TLS checks and avoid pinning unless there is a specific need', 'Always pin every certificate', 'Pin and never update the app', 'Pinning replaces TLS'],
        'Pinning adds an availability risk: the app breaks when the certificate changes.'),
    ],
    code: [
      {
        id: 'insecure-lines',
        title: 'Find code that turns TLS off',
        prompt: '`lines` is a list of source code lines. Return the line numbers (starting at 1) of lines that contain `verify=False`, `CERT_NONE`, `_create_unverified_context` or `InsecureSkipVerify: true`.',
        starter: `BAD = ["verify=False", "CERT_NONE", "_create_unverified_context", "InsecureSkipVerify: true"]

def insecure_lines(lines):
    # your code here
    pass`,
        tests: `CODE = [
    "import requests",
    "r = requests.get(url, verify=False)",
    "ctx = ssl.create_default_context()",
    "ctx.verify_mode = ssl.CERT_NONE",
    "cfg := &tls.Config{InsecureSkipVerify: true}",
]
assert insecure_lines(CODE) == [2, 4, 5]
assert insecure_lines(["requests.get(url)"]) == []`,
        hint: '`enumerate(lines, start=1)` and `any(bad in line for bad in BAD)`.',
        solution: `BAD = ["verify=False", "CERT_NONE", "_create_unverified_context", "InsecureSkipVerify: true"]

def insecure_lines(lines):
    return [n for n, line in enumerate(lines, start=1) if any(bad in line for bad in BAD)]`,
      },
    ],
    explain: [
      {
        id: 'cert-error-prod',
        question: 'A teammate says: “The payment API call fails with a certificate error, I will set verify=False so the release can go out.” What do you say and do?',
        points: [
          'Explain the risk: verify=False accepts any certificate, so anyone in the middle can read and change payment data',
          'Find the real cause: expired or wrong-name certificate, missing intermediate, a proxy, or an old CA bundle',
          'Fix that cause: update the CA bundle, point to the right CA file, or ask the provider to fix the chain',
          'Search the code for other places with disabled verification',
          'Add a test or lint rule so verify=False cannot be merged again',
        ],
        answer: 'I would say no, because verify=False makes the client accept any certificate, so anyone on the path could read and change payment requests, and nobody would notice. Then I would look at the real error: an expired certificate or a wrong name on the provider’s side, a missing intermediate certificate, a company proxy that re-signs traffic, or an old CA bundle on our server. The fix is to update the CA bundle, pass the right CA file with verify="path", or get the provider to fix its chain. I would also search the code for other places where verification is switched off, and add a lint rule or test that blocks verify=False and similar flags from being merged.',
      },
    ],
  },
  'cyber-network-defense': {
    choice: [
      choice('default-deny', 'What is the safe default for an inbound firewall?',
        ['Deny everything, then allow only the ports the service needs', 'Allow everything, then block known attackers', 'Allow everything from inside the country', 'No firewall if the app has passwords'],
        'A [[firewall]] with default deny keeps forgotten services closed.'),
      choice('sensitive-ports', 'Which of these should be reachable from the whole internet?',
        ['443 on the load balancer', '5432 on the PostgreSQL server', '6379 on the Redis server', '3389 remote desktop on a file server'],
        'Only the public entry point faces the internet. Databases and admin ports stay private.'),
      choice('segmentation', 'Why split a network into zones with rules between them?',
        ['So one hacked server cannot reach everything else', 'To make the network faster', 'Because DNS needs it', 'To save IP addresses'],
        '[[network segmentation|Segmentation]] limits how far an attacker can move.'),
      choice('dns-spoofing', 'An attacker poisons a resolver so bank.example points to their IP. What still protects users who type the address?',
        ['TLS with certificate checks: the attacker has no valid certificate for bank.example', 'A strong password', 'Rate limiting', 'Nothing at all'],
        '[[dns spoofing|DNS spoofing]] sends users to the wrong server, but TLS catches the fake.'),
      choice('dns-exfil', 'Why do defenders watch DNS queries for long, random-looking subdomains?',
        ['Malware can hide data and commands inside DNS names', 'Long names are slow', 'Random names break DNSSEC', 'Browsers block them'],
        'DNS is allowed almost everywhere, which makes it a hidden channel.'),
      choice('ddos', 'What is the most effective defense against a large DDoS attack?',
        ['A CDN or DDoS protection service in front, with the real server IPs hidden', 'A bigger single server', 'Turning off HTTPS', 'Blocking one attacking IP'],
        'A [[ddos|DDoS]] comes from thousands of IPs; it must be absorbed before it reaches you.'),
    ],
    code: [
      {
        id: 'long-labels',
        title: 'Suspicious DNS names',
        prompt: 'Return the queries (in their original order) where **any** label (the parts between dots) is longer than `max_len` characters.',
        starter: `def suspicious(queries, max_len):
    # your code here
    pass`,
        tests: `Q = ["www.shop.example", "q8xz3kf0p2v9w7m1t4ry6bn5.evil.example", "mail.example", "a.b.c"]
assert suspicious(Q, 20) == ["q8xz3kf0p2v9w7m1t4ry6bn5.evil.example"]
assert suspicious(Q, 3) == ["www.shop.example", "q8xz3kf0p2v9w7m1t4ry6bn5.evil.example", "mail.example"]
assert suspicious([], 10) == []`,
        hint: '`any(len(label) > max_len for label in q.split("."))`.',
        solution: `def suspicious(queries, max_len):
    return [q for q in queries if any(len(label) > max_len for label in q.split("."))]`,
      },
    ],
    explain: [
      {
        id: 'network-layout',
        question: 'Design the network for a web shop with a load balancer, app servers and a PostgreSQL database in the cloud. Which rules do you set?',
        points: [
          'Only the load balancer is public: 443, and 80 only to redirect to HTTPS',
          'App servers in a private subnet, accepting traffic only from the load balancer',
          'Database in its own private subnet, port 5432 only from the app servers',
          'Admin access (SSH) only through a VPN or bastion host, never 22 open to 0.0.0.0/0',
          'Limit outgoing traffic, put a CDN/DDoS protection in front and log DNS and firewall events',
        ],
        answer: 'I would make the load balancer the only public entry, on 443, with 80 open only to redirect to HTTPS. The app servers live in a private subnet whose security group accepts traffic only from the load balancer’s group. PostgreSQL gets its own private subnet and accepts 5432 only from the app servers, nothing else. SSH is never open to the internet: admins come in through a VPN or a bastion host, and every rule starts from default deny. Outgoing traffic from the servers is limited to what they need, which also makes SSRF and malware calls harder. In front of everything I would put a CDN with DDoS protection, and I would keep firewall and DNS logs for detection.',
      },
    ],
  },
  'cyber-least-privilege': {
    choice: [
      choice('iam-idea', 'Which two questions does IAM answer for every request?',
        ['Who are you, and are you allowed to do this?', 'How fast is the network, and is it encrypted?', 'Which server is closest, and is it healthy?', 'Which password is strongest, and is it hashed?'],
        '[[iam|IAM]] covers authentication (who) and authorization (what you may do).'),
      choice('explicit-deny', 'A role has Allow s3:* on backups/* and Deny s3:DeleteObject on backups/*. It tries to delete backups/db.gz. What happens?',
        ['Denied: an explicit Deny always wins', 'Allowed: the Allow is broader', 'Allowed, because the Allow comes first', 'It depends on who created the role'],
        'In an [[iam policy|IAM policy]], an explicit Deny overrides every Allow.'),
      choice('temp-credentials', 'Why should a service on a cloud server use a role instead of an access key in a config file?',
        ['The role’s credentials expire on their own, and there is no long-lived key to leak', 'Roles make API calls faster', 'Access keys cannot call cloud APIs', 'Roles do not need any permissions'],
        '[[temporary credentials|Temporary credentials]] expire, usually within an hour, and the platform hands them over.'),
      choice('wildcards', 'A job only reads files under reports/. Which statement follows least privilege?',
        ['Allow s3:GetObject on reports/*', 'Allow s3:* on *', 'Allow * on reports/*', 'Allow s3:GetObject on *'],
        'One action, on only the resources the job needs: [[least privilege]].'),
      choice('rbac', 'Why give permissions to roles or groups instead of to single users?',
        ['When someone changes team, you move them between groups instead of editing many policies', 'Users cannot have permissions', 'Groups are free and users cost money', 'It turns off MFA'],
        '[[rbac|RBAC]] keeps access tied to the job, not to the person.'),
      choice('access-review', 'An access key has not been used for 200 days. What should you do?',
        ['Remove it (or disable it first, then remove it)', 'Keep it in case someone needs it', 'Share it with the team', 'Give it wider permissions'],
        'Unused keys are risk with no benefit. Access only shrinks if someone removes it.'),
    ],
    code: [
      {
        id: 'wide-roles',
        title: 'Roles with wildcard actions',
        prompt: '`roles` maps a role name to its list of allowed actions. Return the sorted names of roles that allow `"*"` or any action ending with `":*"` (every action of a service).',
        starter: `def wide_roles(roles):
    # your code here
    pass`,
        tests: `R = {"reader": ["s3:GetObject"], "admin": ["*"], "backup": ["s3:GetObject", "s3:*"], "logs": ["logs:PutLogEvents"]}
assert wide_roles(R) == ["admin", "backup"]
assert wide_roles({"reader": ["s3:GetObject"]}) == []
assert wide_roles({}) == []`,
        hint: '`any(a == "*" or a.endswith(":*") for a in actions)` for each role.',
        solution: `def wide_roles(roles):
    return sorted(name for name, actions in roles.items() if any(a == "*" or a.endswith(":*") for a in actions))`,
      },
    ],
    explain: [
      {
        id: 'cloud-access-design',
        question: 'You set up AWS access for 8 engineers and 3 services: an API, a nightly report job and a deploy pipeline. How do you apply least privilege?',
        points: [
          'People sign in through SSO with MFA and take on roles; no personal access keys',
          'Each service gets its own role with only the actions and resources it needs (the report job only reads reports/)',
          'Production is a separate account; write access there only for a few people, through just-in-time approval',
          'The deploy pipeline uses short-lived credentials (for example OIDC from CI), not a stored key',
          'Review access regularly, remove unused roles and keys, and alert on root account use and IAM changes',
        ],
        answer: 'Engineers would sign in through single sign-on with MFA and take on roles, so nobody has a personal access key. Each service gets its own role: the API can read and write its own tables and bucket, the report job can only read the reports/ files, and the deploy pipeline can only update the services it deploys. I would keep production in a separate account from development, give most engineers read-only access there, and let them get write access for a few hours through an approval that is logged. The pipeline gets short-lived credentials from the CI provider (OIDC) instead of a stored key. Every quarter we review access, remove roles and keys that have not been used, and we alert on any use of the root account and on IAM changes.',
      },
    ],
  },
  'cyber-secrets-supply-chain': {
    choice: [
      choice('secrets-in-git', 'A password was committed, then deleted in the next commit. What is true?',
        ['It is still in the git history and in every clone', 'It is gone because the file changed', 'Git encrypts deleted lines', 'Only GitHub admins can see it'],
        'Git keeps every version. Deleting the line only hides it from the latest one.'),
      choice('secrets-manager', 'Where should a production app get its database password?',
        ['From an environment variable or a secrets manager at start-up', 'From a constant in the source code', 'From a comment in the README', 'From the git history'],
        'A [[secrets manager]] also controls who can read the secret and logs each read.'),
      choice('rotate-first', 'An API key leaked in a public repo. What is the first step?',
        ['Revoke it and issue a new one', 'Delete the commit', 'Make the repo private', 'Wait to see if anyone uses it'],
        'The key may already be copied, so only revoking it makes it useless.'),
      choice('supply-chain', 'What is a supply chain attack?',
        ['Attacking you through software you depend on, such as a hijacked package', 'Stealing delivery trucks', 'A DDoS on your website', 'SQL injection in your own code'],
        'A [[supply chain attack]] abuses the trust you give to your dependencies.'),
      choice('typosquatting', 'A package called reqeusts appears in a pull request. Why worry?',
        ['It may be a typosquat: a malicious package named one typo away from requests', 'It is the newest version of requests', 'Python fixes the name automatically', 'Typos make packages slower'],
        '[[typosquatting|Typosquatting]] waits for someone to mistype a popular name.'),
      choice('lock-file', 'What does installing from a lock file with hashes protect you from?',
        ['Getting a different or changed version than the one you tested', 'Every bug in the package', 'Secrets in your own code', 'Slow downloads'],
        'A [[lock file]] pins exact versions; hashes reject files that changed.'),
    ],
    code: [
      {
        id: 'find-keys',
        title: 'Find lines with AWS keys',
        prompt: 'Return the line numbers (starting at 1) of lines that contain a word that looks like an AWS access key id: 20 characters, starts with `"AKIA"`, only letters and digits, all upper case. Replace `"` with a space before splitting a line into words.',
        starter: `def find_keys(lines):
    # your code here
    pass`,
        tests: `L = ['key = "AKIAIOSFODNN7EXAMPLE"', 'x = 1', 'old = AKIAI44QH8DHBEXAMPLE and more', 'akia lower AKIASHORT']
assert find_keys(L) == [1, 3]
assert find_keys(['akiaiosfodnn7example']) == []
assert find_keys([]) == []`,
        hint: '`enumerate(lines, start=1)`, then check each word with `len(w) == 20 and w.startswith("AKIA") and w.isalnum() and w.isupper()`.',
        solution: `def find_keys(lines):
    result = []
    for number, line in enumerate(lines, start=1):
        words = line.replace('"', " ").split()
        if any(len(w) == 20 and w.startswith("AKIA") and w.isalnum() and w.isupper() for w in words):
            result.append(number)
    return result`,
      },
    ],
    explain: [
      {
        id: 'dependency-policy',
        question: 'Your team adds npm packages freely and has never pinned versions. Design a policy to reduce supply chain risk.',
        points: [
          'Commit the lock file and install with npm ci in CI, so builds use exactly the tested versions',
          'Review new dependencies before adding them: maintainers, how widely used, install scripts, name typos',
          'Run automated vulnerability scanning and update pull requests (Dependabot, npm audit)',
          'Keep an SBOM so you can answer “are we affected?” quickly when a new CVE appears',
          'Give CI only the secrets it needs, and scan code and history for secrets',
        ],
        answer: 'First I would commit package-lock.json and make CI install with npm ci, so every build uses exactly the versions we tested and a new bad release cannot slip in. Adding a dependency becomes a small review: who maintains it, how many projects use it, whether it runs install scripts, and whether the name is a typo of a popular package. Dependabot or npm audit runs on every pull request and opens update pull requests, which we merge after the tests pass instead of jumping to the newest version blindly. We generate an SBOM for each release so we can check within minutes whether a new CVE affects us. And CI gets only the secrets each job needs, with secret scanning on the repository.',
      },
    ],
  },
  'cyber-logging-detection': {
    choice: [
      choice('what-to-log', 'Which event matters most to log for security?',
        ['A user’s role changed to admin', 'A CSS file was served', 'A health check returned 200', 'The homepage was cached'],
        'Permission changes are what attackers do after getting in, so they must be logged.'),
      choice('never-log', 'Which value should never appear in a log?',
        ['The password typed at login, even a wrong one', 'The user id', 'The source IP', 'The UTC time'],
        'Logs are read by many people and tools; passwords, tokens and session ids must stay out.'),
      choice('structured-logs', 'Why write logs as JSON with fixed field names?',
        ['Tools can search and count events, like event=login AND success=false', 'JSON lines are encrypted', 'JSON is always smaller than plain text', 'Browsers need it'],
        'Structured logs turn questions into queries.'),
      choice('siem-rules', 'What does a SIEM do?',
        ['Collects logs from many systems in one place and runs detection rules that raise alerts', 'Encrypts the database', 'Blocks all traffic', 'Replaces the firewall'],
        'A [[siem|SIEM]] is where logs become alerts.'),
      choice('false-positive', 'The team gets 500 alerts a day and ignores most of them. What is this called?',
        ['Alert fatigue', 'Defense in depth', 'Least privilege', 'Rate limiting'],
        'Too many [[false positive|false positives]] cause [[alert fatigue]], and the real alert is missed.'),
      choice('log-protection', 'Why send logs to a separate, append-only store?',
        ['An attacker on the server cannot delete or change them', 'Writing locally is slower', 'Append-only logs need no timestamps', 'So developers can edit them'],
        'An [[audit log]] the app servers cannot change keeps the evidence.'),
    ],
    code: [
      {
        id: 'new-country',
        title: 'Login from a new country',
        prompt: 'Each login is `(user, country)`, in time order. Return a list of `"user:country"` for every login from a country that user has not logged in from before. A user’s first login never raises an alert.',
        starter: `def new_country(logins):
    # your code here
    pass`,
        tests: `L = [("an", "VN"), ("an", "VN"), ("binh", "SG"), ("an", "RU"), ("an", "RU"), ("binh", "VN")]
assert new_country(L) == ["an:RU", "binh:VN"]
assert new_country([("an", "VN")]) == []
assert new_country([]) == []`,
        hint: 'Keep a dict from user to the set of countries seen. Alert only if the user is already in the dict and the country is not in their set.',
        solution: `def new_country(logins):
    seen = {}
    alerts = []
    for user, country in logins:
        if user in seen and country not in seen[user]:
            alerts.append(f"{user}:{country}")
        seen.setdefault(user, set()).add(country)
    return alerts`,
      },
    ],
    explain: [
      {
        id: 'detect-takeover',
        question: 'How would you detect account takeover from the logs of your web app?',
        points: [
          'Log every login with UTC time, user, IP, user agent, result and whether MFA was used, as structured JSON',
          'Send the logs to a SIEM or central store the app servers cannot change',
          'Rules for the login itself: many failures then a success, a new country or device, two countries too far apart in a short time',
          'Rules for what happens after login: password, email or MFA changed, unusually large downloads',
          'Tune the rules to keep false positives low, and give each alert a severity and context',
        ],
        answer: 'I would make sure each login writes a JSON event with the UTC time, user id, IP, user agent, result and whether MFA was used, and that these events go straight to a central store the app servers cannot change. On top of that I would write rules for the login itself: a success right after many failures, a login from a new country or a new device, and two logins from countries too far apart for the time between them. Takeovers also show up afterwards, so I would add rules for a changed email, password or MFA method soon after a new-device login, and for downloads far above the user’s normal amount. Then I would run the rules on past data, tune them until the alerts are few enough to read, and give each one a severity and a link to the user’s recent events.',
      },
    ],
  },
  'cyber-incident-response': {
    choice: [
      choice('ir-phases', 'Which order follows the NIST incident response lifecycle?',
        ['Preparation; detection and analysis; containment, eradication and recovery; post-incident activity', 'Recovery; preparation; detection; containment', 'Detection; postmortem; preparation; recovery', 'Containment; preparation; postmortem; detection'],
        '[[incident response|Incident response]] starts long before the incident, with preparation.'),
      choice('preparation', 'Which belongs in preparation, before any incident?',
        ['Runbooks, an on-call list and a way to talk that works if email is compromised', 'Wiping the hacked server', 'Writing the postmortem', 'Blocking the attacker’s IP'],
        '[[runbook|Runbooks]] and contacts are written before you need them.'),
      choice('evidence', 'Why snapshot a hacked server before rebuilding it?',
        ['The snapshot keeps evidence of how the attacker got in and what they did', 'Snapshots remove the malware', 'It makes the server faster', 'The law forbids rebuilding servers'],
        'Wiping first destroys the clues you need to close the hole.'),
      choice('containment', 'Malware is spreading from one laptop. What comes first?',
        ['Contain it: isolate the laptop from the network', 'Write the postmortem', 'Restore every backup', 'Find out who to blame'],
        '[[containment|Containment]] stops the damage from growing.'),
      choice('eradicate-before-recover', 'Why find the entry point before restoring service?',
        ['Otherwise the attacker comes back the same way', 'Restoring takes too long', 'Backups need the entry point to work', 'It is only needed for the report'],
        'Eradication closes the hole; recovery without it invites a second attack.'),
      choice('postmortem', 'What makes a postmortem blameless?',
        ['It looks for causes in systems and processes, not in the person who made a mistake', 'Nobody writes it down', 'It is kept secret', 'It skips the root cause'],
        'A [[blameless postmortem]] makes people report mistakes early.'),
    ],
    code: [
      {
        id: 'merge-timeline',
        title: 'Build one timeline',
        prompt: '`sources` maps a log source name to a list of `(time, what)` events, with times as ISO 8601 strings in UTC. Return one list of strings `"time source what"` sorted by time (and by source name when times are equal).',
        starter: `def merge_timeline(sources):
    # your code here
    pass`,
        tests: `S = {"github": [("2026-12-20T08:55Z", "token used")], "cloudtrail": [("2026-12-20T09:14Z", "key created"), ("2026-12-20T08:50Z", "login")]}
assert merge_timeline(S) == ["2026-12-20T08:50Z cloudtrail login", "2026-12-20T08:55Z github token used", "2026-12-20T09:14Z cloudtrail key created"]
assert merge_timeline({"a": []}) == []
assert merge_timeline({}) == []`,
        hint: 'Build tuples `(time, source, what)` for all events, sort them, then format each one.',
        solution: `def merge_timeline(sources):
    rows = [(time, source, what) for source, events in sources.items() for time, what in events]
    return [f"{time} {source} {what}" for time, source, what in sorted(rows)]`,
      },
    ],
    explain: [
      {
        id: 'data-leak-response',
        question: 'A customer tells you their data from your app is being sold on a forum. Walk through your response.',
        points: [
          'Declare an incident, set a severity, open a channel and start a timeline',
          'Check the sample: is it really your data, which fields, which customers, how recent',
          'Find the source and contain it: revoke keys, disable accounts, close the hole, keep evidence',
          'Eradicate and recover, then watch closely for the attacker coming back',
          'Notify customers and authorities within legal deadlines (GDPR: 72 hours), and write a blameless postmortem with action items',
        ],
        answer: 'I would declare an incident right away, give it a high severity, open a dedicated channel and start a timeline. Then we check the sample: do the records match our data, which fields and customers are in it, and how recent is the newest record, which tells us roughly when the leak happened. With that we search the logs for the source, for example a key, an admin account or an endpoint that returned too much. We contain it by revoking keys and sessions and closing the hole, but we snapshot systems and keep logs first. After removing the cause we restore and monitor closely. In parallel, legal decides on notifications: under the GDPR the authority must be told within 72 hours where feasible, and affected customers if the risk is high. Finally we write a blameless postmortem with owners for each action item.',
      },
    ],
  },
  'cyber-social-engineering': {
    choice: [
      choice('levers', 'An email says: “Your account will be closed in 1 hour unless you confirm your password.” Which lever does it use?',
        ['Urgency', 'Encryption', 'Least privilege', 'Rate limiting'],
        '[[social engineering|Social engineering]] rushes people so they do not stop and check.'),
      choice('spear-phishing', 'What makes spear phishing different from normal phishing?',
        ['It targets one person with researched, real details', 'It only uses SMS', 'It never has links', 'It is sent to millions of people'],
        '[[spear phishing|Spear phishing]] is [[phishing]] made for one target.'),
      choice('read-domain', 'Which site does https://bank.example.login-check.example/ belong to?',
        ['login-check.example', 'bank.example', 'bank.example.login', 'example'],
        'Read the domain from the right: bank.example here is only a subdomain name.'),
      choice('lookalike', 'Why is “bаnk.example” with a Cyrillic а dangerous?',
        ['It looks like bank.example but is a different domain the attacker can own', 'Browsers block every non-Latin domain', 'It points to the real bank', 'Cyrillic letters break TLS'],
        'A [[lookalike domain]] fools the eye, not the computer.'),
      choice('bec-verify', 'An email from a supplier asks you to send this month’s payment to a new bank account. What do you do?',
        ['Call the supplier on the number already on file before changing anything', 'Reply to the email to confirm', 'Pay quickly to avoid a late fee', 'Call the number in the email signature'],
        '[[business email compromise|BEC]] is beaten by checking through a channel the attacker does not control.'),
      choice('phishing-resistant-mfa', 'Which MFA stops a lookalike phishing site from logging in as the user?',
        ['A passkey or security key, because it is tied to the real domain', 'An SMS code', 'A TOTP code', 'A security question'],
        'A [[passkey]] is never used on the wrong domain, so there is nothing to steal.'),
    ],
    code: [
      {
        id: 'external-links',
        title: 'Links that leave our domain',
        prompt: 'Return the sorted host names (without duplicates) of the links in `hrefs` that are **not** `domain` or one of its subdomains.',
        starter: `from urllib.parse import urlparse

def external_links(hrefs, domain):
    # your code here
    pass`,
        tests: `H = ["https://shop.example/a", "https://cdn.shop.example/x.js", "https://evil.example/login", "https://shop.example.evil.example/", "https://evil.example/2"]
assert external_links(H, "shop.example") == ["evil.example", "shop.example.evil.example"]
assert external_links(["https://shop.example/"], "shop.example") == []
assert external_links([], "shop.example") == []`,
        hint: 'Collect `urlparse(h).hostname` in a set, then keep hosts that are not equal to `domain` and do not end with `"." + domain`.',
        solution: `from urllib.parse import urlparse

def external_links(hrefs, domain):
    hosts = {urlparse(h).hostname for h in hrefs}
    return sorted(h for h in hosts if h != domain and not h.endswith("." + domain))`,
      },
    ],
    explain: [
      {
        id: 'phishing-program',
        question: 'Design defenses against phishing for a company of 200 people.',
        points: [
          'Email: SPF, DKIM and DMARC (moving to p=reject), link and attachment scanning, an External banner',
          'Phishing-resistant MFA (passkeys or security keys), at least for admins and finance',
          'Processes: call-back on a known number for bank detail changes, and a second approver for large payments',
          'Short, regular training with real examples, and a one-click Report phishing button with no blame',
          'Detection and response: watch for lookalike domains and have a runbook for a clicked link or a stolen password',
        ],
        answer: 'I would start with email: SPF, DKIM and DMARC on our domain, moving DMARC from p=none to p=reject once reports look clean, plus link and attachment scanning and an External banner on outside mail. Next, phishing-resistant MFA with passkeys or security keys, starting with admins and the finance team, because a stolen password is then not enough. For money, a process rule: bank details change only after a call-back to a number already on file, and big payments need a second approver. People get short training every quarter with real examples, and a Report phishing button; nobody is punished for clicking, so they report fast. Finally, we watch for newly registered lookalike domains and keep a runbook for “I clicked a link”: reset the password, end sessions and check the mailbox rules.',
      },
    ],
  },
  'cyber-malware': {
    choice: [
      choice('malware-types', 'Which kind of malware spreads by itself over the network, with no one clicking anything?',
        ['A worm', 'A trojan', 'A phishing email', 'A cookie'],
        'A [[worm]] needs no user; WannaCry spread this way in 2017.'),
      choice('initial-access', 'Which is a common way for malware to get in?',
        ['An internet-facing VPN that was not patched', 'A strong passkey', 'An encrypted backup', 'A firewall with default deny'],
        'Unpatched internet-facing services, phishing and stolen passwords are the usual doors.'),
      choice('persistence', 'What is persistence?',
        ['Making the malware start again after a reboot, for example with a startup entry', 'Encrypting files', 'Sending spam', 'Patching the system'],
        'Persistence lets the attacker survive reboots and stay inside.'),
      choice('ransomware', 'Why do backups alone not solve modern ransomware?',
        ['Gangs often steal the data first and threaten to publish it', 'Backups can never be restored', 'Ransomware deletes the internet', 'Backups make ransomware faster'],
        'Double extortion: [[ransomware]] gangs both encrypt and leak.'),
      choice('beaconing', 'Why is a connection every 60 seconds to an unknown IP suspicious?',
        ['Regular timing looks like malware checking in with command and control, not like a person', 'People browse exactly every 60 seconds', 'An IP must not be contacted twice', 'It means the network is slow'],
        'Beaconing to a [[command and control]] server is regular; people are not.'),
      choice('signature-behavior', 'What does EDR add over signature-based antivirus?',
        ['It watches behavior, so it can catch new malware whose hash is unknown', 'It only checks file hashes', 'It replaces backups', 'It encrypts the disk'],
        '[[edr|EDR]] looks at what programs do, not only at what they are.'),
    ],
    code: [
      {
        id: 'beacon-hosts',
        title: 'Hosts that beacon',
        prompt: '`hosts` maps a host name to the sorted times (in seconds) it contacted one address. Return the sorted names of hosts with at least 4 contacts where the largest gap minus the smallest gap is at most `tolerance`.',
        starter: `def beacon_hosts(hosts, tolerance):
    # your code here
    pass`,
        tests: `H = {"web-1": [0, 60, 120, 180], "laptop-7": [0, 5, 300, 320], "db-1": [0, 30, 60], "ci-2": [10, 70, 131, 190]}
assert beacon_hosts(H, 2) == ["ci-2", "web-1"]
assert beacon_hosts(H, 0) == ["web-1"]
assert beacon_hosts({}, 5) == []`,
        hint: 'Write a helper that checks one list of times, then use it in a sorted comprehension.',
        solution: `def beacon_hosts(hosts, tolerance):
    def regular(times):
        if len(times) < 4:
            return False
        gaps = [b - a for a, b in zip(times, times[1:])]
        return max(gaps) - min(gaps) <= tolerance
    return sorted(name for name, times in hosts.items() if regular(times))`,
      },
    ],
    explain: [
      {
        id: 'ransomware-laptop',
        question: 'An employee’s laptop shows a ransom note. What do you do in the first hour, and after?',
        points: [
          'Isolate the laptop from the network right away (EDR isolation or unplug it), but keep it powered on if possible, for evidence',
          'Disable the user’s accounts and sessions and revoke any keys that were on the laptop',
          'Find the scope: which shares it could write to, whether other machines show the same behavior, whether data was stolen',
          'Follow the incident response plan: severity, timeline, communications and legal',
          'Remove the cause, restore from clean, tested backups, close the entry point and write a postmortem',
        ],
        answer: 'In the first minutes I would isolate the laptop with the EDR, or unplug the network if that is not possible, but leave it running because memory may hold evidence and sometimes even keys. Then I disable the user’s accounts and sessions and revoke any keys or tokens that were on the machine. Next comes the scope: which file shares that user could write to, whether the EDR sees the same file renaming on other machines, and whether there was a large upload before the encryption started, which would mean the data was stolen too. All this goes into the incident timeline, with legal and communications informed. After that we find how it got in, for example a phishing attachment, remove it, wipe and rebuild the laptop, restore files from offline backups, and write a blameless postmortem.',
      },
    ],
  },
  'cyber-password-attacks': {
    choice: [
      choice('attack-types', 'Failures come from one IP against 3,000 users, one try each, all with Winter2026!. Which attack is it?',
        ['Password spraying', 'Brute force on one account', 'Credential stuffing', 'Phishing'],
        '[[password spraying|Password spraying]]: a few common passwords against many accounts.'),
      choice('stuffing', 'Why does credential stuffing work?',
        ['People reuse the same password on many sites', 'Password hashes are too slow', 'MFA is too strong', 'Passwords are stored in cookies'],
        '[[credential stuffing|Credential stuffing]] replays pairs leaked from other sites.'),
      choice('log-shape', 'Login attempts jump to 200,000 an hour from 50,000 IPs against 30,000 usernames, many of which do not exist. What is it?',
        ['Credential stuffing', 'One user who forgot a password', 'Password spraying from one IP', 'A DNS problem'],
        'Many IPs, many users, many unknown names and a high failure rate: a stuffing list.'),
      choice('mfa-defense', 'What is by far the best single defense against these password attacks?',
        ['MFA', 'Longer error messages', 'Hiding the login page', 'Changing the login URL every month'],
        'With MFA, a correct password is no longer enough.'),
      choice('breached-check', 'With the Pwned Passwords range API, what do you send?',
        ['Only the first 5 characters of the SHA-1 hash of the password', 'The password itself', 'The full hash', 'The username and password'],
        'k-anonymity: the server never learns which password you checked.'),
      choice('lockout-tradeoff', 'Why prefer short, growing lockouts over locking an account for good after 5 failures?',
        ['An attacker could lock every user out on purpose', 'Users like being locked out', 'Permanent lockouts are slower', 'NIST forbids any lockout'],
        'Hard [[account lockout]] turns a guessing attack into a denial of service.'),
    ],
    code: [
      {
        id: 'spray-ips',
        title: 'IPs that spray',
        prompt: 'Each failure is `(ip, user)`. Return the sorted IPs that failed against at least `min_users` **different** users.',
        starter: `def spray_ips(failures, min_users):
    # your code here
    pass`,
        tests: `F = [("203.0.113.5", "an"), ("203.0.113.5", "binh"), ("203.0.113.5", "chi"), ("198.51.100.7", "an"), ("198.51.100.7", "an"), ("198.51.100.8", "dung"), ("198.51.100.8", "em")]
assert spray_ips(F, 3) == ["203.0.113.5"]
assert spray_ips(F, 2) == ["198.51.100.8", "203.0.113.5"]
assert spray_ips([], 2) == []`,
        hint: 'Build a dict from IP to a set of users, then compare the size of each set with `min_users`.',
        solution: `from collections import defaultdict

def spray_ips(failures, min_users):
    users = defaultdict(set)
    for ip, user in failures:
        users[ip].add(user)
    return sorted(ip for ip, names in users.items() if len(names) >= min_users)`,
      },
    ],
    explain: [
      {
        id: 'login-protection',
        question: 'Design protection for a login page against brute force, password spraying and credential stuffing.',
        points: [
          'MFA for all users, phishing-resistant where possible',
          'Check passwords against lists of breached and common passwords when they are set',
          'Rate limit per account and per IP, with growing delays or a CAPTCHA after failures; avoid permanent lockouts',
          'The same error for an unknown user and a wrong password, plus bot detection on the login endpoint',
          'Detect each pattern in the logs (many users from one IP, traffic spikes, many unknown usernames) and tell users about logins from new devices',
        ],
        answer: 'The base is MFA for everyone, ideally passkeys, because then even a correct password is not enough. When users set a password we check it against breached and common password lists, for example with the Pwned Passwords range API, so Winter2026! is rejected. The login endpoint is rate limited per account and per IP, with growing delays and a CAPTCHA after a few failures, but no permanent lockout that an attacker could trigger for everyone. Errors are the same for an unknown user and a wrong password, and bot detection sits in front of the endpoint. In the logs we alert on one IP failing for many users, on spikes in login traffic, and on many unknown usernames, and users get an email when someone logs in from a new device.',
      },
    ],
  },
}

export const CYBER_VARIANTS: Record<string, ChoiceQuestion[]> = {
  'cyber-cia-threats': [
    alt('cia-triad', 'A database backup is left in a public storage bucket, and strangers download it. Which part of the CIA triad is broken?',
      ['Confidentiality', 'Integrity', 'Availability', 'None, the data is still there'],
      'People who should not read the data read it: that breaks [[confidentiality]].'),
    alt('threat-vulnerability', 'Which of these is a threat, not a vulnerability?',
      ['A group of criminals who steal card numbers', 'A login form without a limit on tries', 'An admin password that is “admin”', 'A library with a known bug'],
      'A [[threat]] is who or what can cause harm. The other three are weaknesses they could use.'),
    alt('risk-score', PRINT, ['lost laptop', 'typo', 'sql injection', 'nothing'],
      'Only "lost laptop" (2 × 4 = 8) and "sql injection" (4 × 5 = 20) reach 8; sorted from small to big, "lost laptop" comes first.',
      'risks = [("typo", 5, 1), ("sql injection", 4, 5), ("lost laptop", 2, 4)]\nbig = sorted((l * i, name) for name, l, i in risks if l * i >= 8)\nprint(big[0][1])'),
    alt('attack-surface', 'What belongs to the attack surface of a web app?',
      ['Every form, API endpoint, upload and library that takes outside input', 'Only the login page', 'Only the database', 'Only the code that the security team wrote'],
      'The [[attack surface]] is every place an attacker can send something in.'),
    alt('defense-in-depth', 'Which setup is an example of defense in depth?',
      ['A login, then a permission check in the API, then encrypted data in the database', 'One very strong password for everyone', 'A hidden admin URL that nobody knows', 'Trusting every request from inside the office'],
      '[[defense in depth|Several layers]]: when one fails, the next still protects the data. A hidden URL is not a layer.'),
    alt('least-privilege', PRINT, ['False', 'True', 'None', 'delete'],
      'The role "reporter" only has "read", so asking for "delete" gives False.',
      'PERMISSIONS = {"reporter": {"read"}, "admin": {"read", "write", "delete"}}\nprint("delete" in PERMISSIONS.get("reporter", set()))'),
  ],
  'cyber-threat-modeling': [
    alt('four-questions', 'Which question is one of the four questions of threat modeling?',
      ['What can go wrong?', 'Which language is fastest?', 'How many users do we have?', 'Who wrote this code?'],
      'The four questions: what are we working on, what can go wrong, what are we going to do about it, did we do a good enough job.'),
    alt('trust-boundary', PRINT, ['2', '1', '3', '0'],
      'browser → api changes zone, and api → partner changes zone. api → db stays inside "company".',
      'zones = {"browser": "internet", "api": "company", "db": "company", "partner": "partner"}\nflows = [("browser", "api"), ("api", "db"), ("api", "partner")]\nprint(sum(1 for a, b in flows if zones[a] != zones[b]))'),
    alt('stride-s-t', 'A user changes `price=100` to `price=1` in the checkout request and pays 1. Which STRIDE threat is it?',
      ['Tampering', 'Spoofing', 'Information disclosure', 'Elevation of privilege'],
      'Data was changed on its way to the server: tampering breaks integrity. Never trust a price sent by the client.'),
    alt('stride-r-i', 'A user deletes a shared document and later says “it wasn’t me”. Nobody can prove otherwise. Which STRIDE threat is it?',
      ['Repudiation', 'Tampering', 'Denial of service', 'Spoofing'],
      'Without a log, the user can deny the action: repudiation. An audit log fixes it.'),
    alt('stride-d-e', 'A bot sends thousands of huge uploads a minute and the site stops answering. Which STRIDE threat is it?',
      ['Denial of service', 'Elevation of privilege', 'Repudiation', 'Spoofing'],
      'Real users cannot use the service: denial of service breaks availability. Size limits and a limit on requests per user help.'),
    alt('threat-response', 'You let a payment provider handle card numbers, so your servers never see them. Which response is that?',
      ['Transfer', 'Accept', 'Eliminate', 'Mitigate'],
      'The risk of storing cards moves to a provider whose job is to handle it: transfer.'),
  ],
  'cyber-hashing': [
    alt('hash-properties', PRINT, ['64 64', '1 21', '64 128', '32 32'],
      'A SHA-256 hex digest is always 64 characters, for one byte or a whole book.',
      'import hashlib\nprint(len(hashlib.sha256(b"a").hexdigest()), len(hashlib.sha256(b"a much longer message").hexdigest()))'),
    alt('hash-integrity', 'You hash a downloaded file and the fingerprint differs from the one on the website. What do you do?',
      ['Do not run it; download again from the official source and check again', 'Run it anyway, hashes are often wrong', 'Rename the file and run it', 'Check only the file size instead'],
      'A different fingerprint means different bytes: the file was damaged or changed on the way.'),
    alt('weak-hashes', 'What happened to SHA-1 in 2017?',
      ['Researchers made two different PDF files with the same SHA-1 fingerprint', 'It became the new standard for passwords', 'It was replaced by MD5', 'Nothing, it is still recommended'],
      'A real collision (SHAttered) means an attacker can swap one file for another with the same fingerprint.'),
    alt('hmac-proof', 'What does an HMAC need that a plain hash does not?',
      ['A secret key shared by sender and receiver', 'A public key', 'A certificate', 'An internet connection'],
      'The secret key is what makes an [[hmac|HMAC]] impossible to forge for outsiders.'),
    alt('constant-time', PRINT, ['False', 'True', 'sha256=abc', 'None'],
      'The last characters differ ("c" and "d"), so the signatures are not equal.',
      'import hmac\nprint(hmac.compare_digest("sha256=abc", "sha256=abd"))'),
    alt('webhook-check', 'When you verify a webhook HMAC, which body do you hash?',
      ['The raw bytes exactly as received', 'The JSON after you parse and format it again', 'Only the fields you need', 'The body with spaces removed'],
      'Parsing and formatting again can change spaces or key order, and then the HMAC never matches.'),
  ],
  'cyber-encryption': [
    alt('sym-asym', 'Which statement about asymmetric encryption is true?',
      ['Anyone can lock a message with the public key, but only the private key can unlock it', 'The private key must be shared with everyone', 'It uses one key for both locking and unlocking', 'It is faster than symmetric encryption'],
      'That is what makes it work between strangers: publishing the [[public key]] is safe.'),
    alt('hybrid', PRINT, ['42', '17', '3233', '2753'],
      'Locking with e and unlocking with d gives back the original number.',
      'n, e, d = 3233, 17, 2753\nprint(pow(pow(42, e, n), d, n))'),
    alt('aead', 'An attacker flips bits in an AES-GCM ciphertext. What happens when your server decrypts it?',
      ['Decryption fails, so the server knows it was changed', 'It decrypts to a slightly different message', 'It decrypts to the original message', 'The key changes'],
      '[[authenticated encryption|Authenticated encryption]] checks the data before giving it back.'),
    alt('nonce', 'What does “nonce” stand for?',
      ['A number used once', 'A secret password', 'A kind of public key', 'The name of the cipher'],
      'A [[nonce]] can be public, but must never be used twice with the same key.'),
    alt('use-library', 'Python’s standard library has hashlib and hmac. What do Python projects add for AES-GCM?',
      ['The cryptography package', 'Nothing, hashlib can encrypt', 'A cipher they write themselves', 'The random module'],
      'The standard library has no AES, so projects add the well-known `cryptography` package.'),
    alt('encrypt-where', 'In a chat app with end-to-end encryption, who can read the messages?',
      ['Only the users in the chat', 'The company’s support team', 'Anyone with access to the servers', 'The internet provider'],
      'End to end means only the users hold the keys, so not even the company can read them.'),
  ],
  'cyber-signatures': [
    alt('signature-proof', 'Which STRIDE threat do digital signatures help against, because the signer cannot later deny signing?',
      ['Repudiation', 'Denial of service', 'Information disclosure', 'Elevation of privilege'],
      'Only the private key owner can make the signature, so they cannot say “it wasn’t me”.'),
    alt('sign-verify-keys', 'Your private signing key leaks. What can an attacker do?',
      ['Sign fake releases that everyone’s software will accept', 'Only read old releases', 'Nothing, they also need the public key', 'Only slow down downloads'],
      'The private key is the power to sign. That is why it lives in a protected signing service.'),
    alt('sig-vs-hmac', 'Your server talks to one partner and both keep a shared secret. Which fits best to check their requests?',
      ['An HMAC with the shared secret', 'A certificate authority', 'Encryption at rest', 'A public key published on the website'],
      'Between two parties that already share a secret, an [[hmac|HMAC]] is simple and enough.'),
    alt('certificate-ca', 'How does a browser decide to trust a site’s certificate?',
      ['It follows the chain of signatures up to a root CA it already trusts, and checks the name and dates', 'It trusts any certificate the site sends', 'It asks the user every time', 'It checks that the site loads fast'],
      'The chain ends at a [[certificate authority|root CA]] built into the browser or operating system.'),
    alt('cert-expiry', PRINT, ['60', '59', '30', '2'],
      'Subtracting two dates gives a timedelta; .days is the number of days between them.',
      'from datetime import date\nprint((date(2028, 1, 30) - date(2027, 12, 1)).days)'),
    alt('signatures-daily', 'Why can any service check a signed token without calling the login server?',
      ['It only needs the login server’s public key to check the signature', 'Tokens are encrypted with a password everyone knows', 'Every service has the private key', 'Tokens cannot be changed by anyone'],
      'Checking needs only the public key, which can be shared with every service.'),
  ],
  'cyber-passwords': [
    alt('never-plain', 'Why does a leak of plain-text passwords hurt users on other sites too?',
      ['Many people reuse the same password on several sites', 'Browsers share passwords between sites', 'All sites use the same database', 'It does not, other sites are safe'],
      'Attackers try leaked email and password pairs on other sites, and reuse makes them work.'),
    alt('fast-hash', 'What is a rainbow table, or lookup table, attack?',
      ['Hashing many common passwords once, then looking up leaked hashes in that list', 'Guessing passwords by color', 'Stealing the salt from the database', 'Slowing down the login page'],
      'A [[rainbow table|lookup table]] works only when hashes are unsalted.'),
    alt('salt', PRINT, ['False', 'True', 'qwerty', 'None'],
      'The same password with different salts gives different results.',
      'import hashlib\nprint(hashlib.pbkdf2_hmac("sha256", b"qwerty", b"salt-1", 1) == hashlib.pbkdf2_hmac("sha256", b"qwerty", b"salt-2", 1))'),
    alt('slow-hash', 'Why is a password hash made slow on purpose?',
      ['One login barely notices, but billions of guesses become very expensive', 'To stop users from logging in too often', 'Because fast hashes are not one-way', 'To save memory'],
      'The cost hurts the attacker much more than the user.'),
    alt('nist-rules', 'A user’s password has not changed for two years and there is no sign of a leak. What does NIST say?',
      ['Do not force a change; force one only when there is evidence of compromise', 'Force a change every 90 days', 'Lock the account', 'Ask the user to add a symbol'],
      'Forced periodic changes lead to weak patterns like Summer2026!, so NIST stopped them.'),
    alt('password-check', PRINT, ['600000', 'pbkdf2_sha256', 'ab12', 'cd34'],
      'Index 1 after splitting on "$" is the iteration count.',
      'print("pbkdf2_sha256$600000$ab12$cd34".split("$")[1])'),
  ],
  'cyber-sessions-jwt': [
    alt('session-id', PRINT, ['43', '32', '64', '256'],
      '32 random bytes in base64url need 43 characters.',
      'import secrets\nprint(len(secrets.token_urlsafe(32)))'),
    alt('cookie-flags', 'Which cookie flag means “only send this cookie over HTTPS”?',
      ['Secure', 'HttpOnly', 'Path=/', 'Max-Age'],
      'Secure keeps the cookie off plain HTTP, where anyone on the network could read it.'),
    alt('session-fixation', 'An attacker sends a victim a link that sets the session id to "abc", and the victim then logs in. What prevents the attack?',
      ['The server issues a new session id at login, so "abc" stays logged out', 'The cookie has a long expiry', 'The password is hashed with Argon2id', 'The page uses a nice design'],
      'Renewing the id after login breaks [[session fixation]].'),
    alt('jwt-readable', PRINT, ['viewer', 'admin', 'eyJyb2xlIjogInZpZXdlciJ9', 'None'],
      'Decoding base64url needs no key: the payload is readable by anyone.',
      'import base64\nimport json\nprint(json.loads(base64.urlsafe_b64decode("eyJyb2xlIjogInZpZXdlciJ9"))["role"])'),
    alt('jwt-verify', 'A user edits their JWT payload from "role": "viewer" to "role": "admin". What stops it from working?',
      ['The signature no longer matches the changed payload', 'The payload is encrypted', 'The browser blocks edits', 'Nothing, the server trusts the role'],
      'Without the secret the user cannot make a new valid signature.'),
    alt('session-vs-jwt', 'Why do JWT access tokens usually expire after a few minutes?',
      ['Because they are hard to cancel, a short life limits the damage if one is stolen', 'Because JWTs get bigger over time', 'Because the signature wears out', 'To make users log in more often'],
      'A short life plus a refresh token the server can cancel gives back control.'),
  ],
  'cyber-oauth': [
    alt('oauth-roles', 'A calendar app asks “Allow this app to see your Google Calendar?”. What does it receive if you agree?',
      ['An access token limited to the calendar scope', 'Your Google password', 'Full access to your Google account', 'A copy of your phone'],
      'Scopes keep the access small: here only the calendar.'),
    alt('oauth-vs-oidc', 'Which claim in the ID token should you use to link the user to your own account table?',
      ['sub, together with iss', 'email', 'name', 'picture'],
      'iss + sub is the stable id. Emails can change or be reused.'),
    alt('auth-code-flow', 'Why should you not use the old implicit flow (response_type=token)?',
      ['It puts the access token in the URL, where it can leak through history and logs', 'It is too slow', 'It needs a password', 'It does not work in browsers'],
      'OWASP marks the implicit grant as deprecated: do not use it.'),
    alt('state-pkce', PRINT, ['43', '32', '64', '44'],
      'SHA-256 gives 32 bytes; base64url without padding needs 43 characters.',
      'import base64\nimport hashlib\nprint(len(base64.urlsafe_b64encode(hashlib.sha256(b"any verifier").digest()).rstrip(b"=")))'),
    alt('mfa-factors', PRINT, ['287082 081804', '287082 81804', '94287082 07081804', '287082 7081804'],
      'zfill(6) pads with zeros on the left, so the leading 0 of 081804 is kept.',
      'print(str(94287082 % 10**6).zfill(6), str(7081804 % 10**6).zfill(6))'),
    alt('phishing-resistant', 'Why is an SMS code the weakest common second factor?',
      ['An attacker can move the phone number to their own SIM (SIM swap) and receive the code', 'SMS codes are too long', 'Phones cannot read SMS', 'SMS codes never expire'],
      'SIM swap and phone number takeover are known attacks on SMS codes.'),
  ],
  'cyber-injection': [
    alt('injection-idea', PRINT, ["SELECT * FROM users WHERE name = 'x' OR '1'='1'", "SELECT * FROM users WHERE name = 'x OR 1=1'", "SELECT * FROM users WHERE name = ?", 'Error'],
      'The quote in the input closes the string early, and the rest becomes SQL.',
      "name = \"x' OR '1'='1\"\nprint(f\"SELECT * FROM users WHERE name = '{name}'\")"),
    alt('parameterized', PRINT, ['0', '3', '1', 'Error'],
      'With a placeholder the attack text is just a strange name, so no row matches.',
      'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE u (name TEXT)")\ndb.executemany("INSERT INTO u VALUES (?)", [("an",), ("binh",), ("chi",)])\nprint(len(db.execute("SELECT * FROM u WHERE name = ?", ("x\' OR \'1\'=\'1",)).fetchall()))'),
    alt('allow-list-names', 'Which value should an allow list for the sort column accept?',
      ['price', 'price; DROP TABLE users', 'price --', '1=1'],
      'Only exact names from the fixed list pass.'),
    alt('validate-input', 'A form field should be a page size from 1 to 100. Which check is right?',
      ['Accept only digits, convert to int and check 1 to 100', 'Remove the word DROP from the input', 'Accept anything shorter than 1,000 characters', 'Accept it if it has no spaces'],
      'Allow-list what is valid instead of trying to block what is bad.'),
    alt('command-injection', 'Why is shell=True with user input dangerous?',
      ['The shell reads ; && | and other symbols, so the user can run extra commands', 'It is slower', 'It cannot run Python', 'It needs root'],
      'With a list of arguments, no shell reads the input.'),
    alt('db-privilege', 'An injection bug is found in a reporting page whose database user can only SELECT from two views. What does that limit?',
      ['The attacker cannot change, delete or read beyond those views', 'Nothing, the bug gives full access', 'It stops the bug from existing', 'It makes the query parameterized'],
      'Least privilege does not fix the bug, but it limits what the bug can do.'),
  ],
  'cyber-xss-csrf': [
    alt('xss-idea', 'Where does stored XSS come from?',
      ['Attacker input is saved, for example in a comment, and shown to other users without escaping', 'A URL with a typo', 'A slow database', 'A cookie with SameSite=Strict'],
      'Stored XSS hits every visitor who sees the saved content.'),
    alt('output-encoding', PRINT, ['&lt;b&gt;hi&lt;/b&gt;', '<b>hi</b>', 'hi', '&amp;lt;b&amp;gt;'],
      'html.escape turns < and > into &lt; and &gt;.',
      'import html\nprint(html.escape("<b>hi</b>"))'),
    alt('csp', 'Why is CSP not enough on its own?',
      ['It is a second layer; output encoding is still the main defense against XSS', 'Browsers ignore it', 'It blocks your own scripts', 'It only works on HTTP'],
      'OWASP warns against relying on CSP alone.'),
    alt('csrf-idea', 'What can a CSRF attacker NOT do?',
      ['Read the response from your server', 'Make the browser send a request with cookies', 'Use a hidden form on their site', 'Trick the user into opening a page'],
      'The same-origin rule stops their site from reading your answer.'),
    alt('csrf-defense', 'Why must a “delete account” action never be a GET link?',
      ['Any page can trigger a GET, for example with an image tag, so it is easy to forge', 'GET is slower', 'GET cannot carry an id', 'Browsers do not allow GET links'],
      'GET should only read. Changes need POST and a CSRF token.'),
    alt('xss-vs-csrf', 'Session cookies are HttpOnly. What does that stop?',
      ['An XSS script reading the cookie value', 'CSRF requests', 'SQL injection', 'Man-in-the-middle attacks'],
      'HttpOnly hides the cookie from JavaScript; it does not stop the browser from sending it.'),
  ],
  'cyber-access-control': [
    alt('idor', PRINT, ['404', 'binh', '900', 'None'],
      'The order exists, but it is not An’s, so the answer is 404.',
      'ORDERS = {1002: {"owner": "binh", "total": 900}}\norder = ORDERS.get(1002)\nprint(404 if order is None or order["owner"] != "an" else order["total"])'),
    alt('server-side-check', 'Why answer 404 instead of 403 for another user’s order?',
      ['It does not reveal that the order exists', 'It is faster', '403 is not allowed by HTTP', 'Browsers hide 404'],
      'The same answer for missing and not yours gives an attacker nothing to learn.'),
    alt('deny-default', 'Random UUIDs instead of 1, 2, 3 for order ids. Is the ownership check still needed?',
      ['Yes: ids leak in links and logs, so the check is the real protection', 'No, UUIDs cannot be guessed', 'Only for admins', 'Only on mobile'],
      'Hard-to-guess ids help, but they do not replace access control.'),
    alt('mass-assignment', 'How do you stop mass assignment in a profile update?',
      ['Copy only an allow list of fields, like name and avatar', 'Hide the role field in the form', 'Rename the role column', 'Encrypt the request'],
      'The server decides which fields a user may change.'),
    alt('path-traversal', PRINT, ['True', 'False', 'None', 'Error'],
      'normpath removes the ".." parts, and the result /etc/passwd is outside the base folder.',
      'from pathlib import PurePosixPath\nimport posixpath\nbase = "/srv/uploads"\npath = posixpath.normpath(posixpath.join(base, "../../etc/passwd"))\nprint(not PurePosixPath(path).is_relative_to(base))'),
    alt('ssrf', PRINT, ['False', 'True', '127.0.0.1', 'None'],
      'Loopback is not a public address, so the fetch is refused.',
      'import ipaddress\nprint(ipaddress.ip_address("127.0.0.1").is_global)'),
  ],
  'cyber-tls-mitm': [
    alt('mitm-where', 'An attacker controls DNS on the café Wi-Fi and sends shop.example to their server. Which client setting saves the user?',
      ['Certificate verification on (the default)', 'verify=False', 'A bigger timeout', 'HTTP instead of HTTPS'],
      'The attacker cannot show a valid certificate for shop.example.'),
    alt('verify-false', PRINT, ['True True', 'False False', 'True False', 'False True'],
      'The default context checks both the hostname and the certificate chain.',
      'import ssl\nctx = ssl.create_default_context()\nprint(ctx.check_hostname, ctx.verify_mode == ssl.CERT_REQUIRED)'),
    alt('name-check', 'A certificate for *.shop.example. Which host does it cover?',
      ['api.shop.example', 'shop.example', 'a.b.shop.example', 'evil-shop.example'],
      'A wildcard matches exactly one label on the left.'),
    alt('hsts', 'What is SSL stripping?',
      ['Keeping the user on plain HTTP while the attacker talks HTTPS to the real site', 'Removing a certificate from a server', 'Turning off TLS 1.3', 'Deleting cookies'],
      'HSTS makes the browser refuse plain HTTP, so stripping fails.'),
    alt('mtls', 'Why encrypt traffic between your own internal services?',
      ['An attacker inside the network could otherwise read or change it', 'Internal traffic is always on the internet', 'It is needed for DNS', 'It makes services faster'],
      'Do not assume the internal network is safe.'),
    alt('pinning', 'What is the main risk of pinning a certificate inside a mobile app?',
      ['When the certificate changes, the app stops working until users update', 'Pinning turns off encryption', 'Pinning leaks the private key', 'Pinning makes TLS slower'],
      'That availability risk is why most apps should avoid pinning.'),
  ],
  'cyber-network-defense': [
    alt('default-deny', PRINT, ['deny', 'allow', 'None', '22'],
      'No rule matches port 22 from outside the office, so the default deny applies.',
      'RULES = [("allow", 443, "any"), ("allow", 22, "office")]\ndef decide(port, source):\n    for action, p, s in RULES:\n        if p == port and s in ("any", source):\n            return action\n    return "deny"\nprint(decide(22, "internet"))'),
    alt('sensitive-ports', 'Your Redis server must be used by the app servers. Which rule is right?',
      ['Allow 6379 only from the app servers’ security group', 'Allow 6379 from 0.0.0.0/0 with a password', 'Allow all ports from 0.0.0.0/0', 'Allow 6379 from 0.0.0.0/0 on weekdays'],
      'Open a port only to the sources that need it.'),
    alt('segmentation', 'How should admins reach servers in a private subnet?',
      ['Through a VPN or a bastion host', 'By opening SSH to the internet', 'By giving every server a public IP', 'Through the public website'],
      'One controlled entry point is easier to protect and log.'),
    alt('dns-spoofing', 'What does DNSSEC add to DNS?',
      ['Signatures on records, so resolvers can detect fake answers', 'Encryption of all web traffic', 'Faster lookups', 'A firewall'],
      'DNSSEC is about authenticity of DNS data, not privacy.'),
    alt('dns-exfil', PRINT, ['0.0 2.0', '1.0 2.0', '0.0 4.0', '3.0 4.0'],
      'All letters the same gives entropy 0; four different letters, once each, give 2 bits.',
      'import math\nfrom collections import Counter\ndef entropy(t):\n    return sum(-c / len(t) * math.log2(c / len(t)) for c in Counter(t).values())\nprint(entropy("www"), entropy("mail"))'),
    alt('ddos', 'Why is blocking a single IP useless against a DDoS?',
      ['The traffic comes from thousands of machines at once', 'IPs cannot be blocked', 'DDoS uses no IPs', 'Firewalls are always off during a DDoS'],
      'Distributed means many sources; you need capacity in front, like a CDN.'),
  ],
  'cyber-least-privilege': [
    alt('iam-idea', 'Authentication and authorization: which is which?',
      ['Authentication checks who you are; authorization checks what you may do', 'Authentication checks what you may do; authorization checks who you are', 'They are two names for the same check', 'Both only check the password'],
      'IAM does both: first who, then what.'),
    alt('explicit-deny', PRINT, ['False', 'True', 'None', 'Error'],
      'No statement matches backups/, so the default deny applies.',
      'from fnmatch import fnmatch\nPOLICY = [("Allow", "s3:GetObject", "reports/*")]\ndef is_allowed(action, resource):\n    return any(e == "Allow" and fnmatch(action, a) and fnmatch(resource, r) for e, a, r in POLICY)\nprint(is_allowed("s3:GetObject", "backups/db.gz"))'),
    alt('temp-credentials', 'How should people get into the cloud console?',
      ['Single sign-on with MFA, taking on a role', 'A shared admin password', 'Their own long-lived access keys', 'The root account'],
      'People get short-lived access through SSO, not keys of their own.'),
    alt('wildcards', PRINT, ['True False', 'False False', 'True True', 'False True'],
      's3:* matches every S3 action, even deleting a bucket; backups/* does not match reports/.',
      'from fnmatch import fnmatch\nprint(fnmatch("s3:DeleteBucket", "s3:*"), fnmatch("reports/2026.csv", "backups/*"))'),
    alt('rbac', 'Why keep production in a separate cloud account from development?',
      ['A mistake or a stolen key in dev cannot touch production data', 'It is always cheaper', 'Production needs no IAM', 'Development accounts cannot have roles'],
      'Separate accounts are a hard wall between environments.'),
    alt('access-review', 'A developer needs admin rights on production once, for one hour. What is the best way?',
      ['Just-in-time access: approved, logged and removed automatically', 'Give permanent admin to save time', 'Share the root password', 'Add them to the admin group and try to remember to remove them'],
      'Time-limited access stops privilege creep before it starts.'),
  ],
  'cyber-secrets-supply-chain': [
    alt('secrets-in-git', 'Why do bots scan public GitHub repos all day?',
      ['To find secrets like cloud keys, often within minutes of a push', 'To count stars', 'To fix bugs for free', 'To check licenses only'],
      'A key in a public repo is found fast; assume it is already copied.'),
    alt('secrets-manager', PRINT, ['missing', 'None', 'API_KEY', 'Error'],
      'get returns the default when the variable is not set.',
      'import os\nos.environ.pop("API_KEY", None)\nprint(os.environ.get("API_KEY", "missing"))'),
    alt('rotate-first', 'After rotating a leaked key, what do you check next?',
      ['The logs, for anything the key did while it was exposed', 'Nothing, rotating fixes everything', 'How long the key was', 'Whether the repo has a README'],
      'Rotation stops future use; the logs show past use.'),
    alt('supply-chain', 'In the xz utils backdoor (CVE-2024-3094), how did the attacker get in?',
      ['By earning trust as a maintainer over years and hiding a backdoor in releases', 'By SQL injection', 'By guessing an SSH password', 'By a DDoS'],
      'The attack went through the project itself, not through the victims’ servers.'),
    alt('typosquatting', PRINT, ["['django']", '[]', "['flask']", 'django'],
      'djnago is very close to django, so get_close_matches returns it in a list.',
      'import difflib\nprint(difflib.get_close_matches("djnago", ["django", "flask", "numpy"], n=1, cutoff=0.8))'),
    alt('lock-file', 'What is an SBOM?',
      ['A list of every component and version your software ships with', 'A firewall rule', 'A kind of secret', 'A test framework'],
      'An [[sbom|SBOM]] answers “are we affected?” when a new CVE appears.'),
  ],
  'cyber-logging-detection': [
    alt('what-to-log', 'Which is the best set of fields for a login event?',
      ['UTC time, user, source IP, result, request id', 'User and password', 'Only the time', 'The full HTTP request including cookies'],
      'When, who, what and where, without secrets.'),
    alt('never-log', PRINT, ["{'user': 'an', 'token': '[REDACTED]'}", "{'user': 'an', 'token': 'abc123'}", "{'user': '[REDACTED]', 'token': '[REDACTED]'}", "{'token': '[REDACTED]'}"],
      'Only keys in SENSITIVE are replaced; the other keys stay as they were.',
      'SENSITIVE = {"password", "token"}\nentry = {"user": "an", "token": "abc123"}\nprint({k: ("[REDACTED]" if k in SENSITIVE else v) for k, v in entry.items()})'),
    alt('structured-logs', PRINT, ['{"event": "login", "success": false}', "{'event': 'login', 'success': False}", '{"event": "login", "success": False}', 'event=login success=False'],
      'json.dumps writes JSON: double quotes and lower-case false.',
      'import json\nprint(json.dumps({"event": "login", "success": False}))'),
    alt('siem-rules', 'Which detection rule would catch password guessing on one account?',
      ['Five or more failed logins for one user within five minutes', 'Any successful login', 'Any request to the homepage', 'Every log line with an IP address'],
      'A good rule matches the attack and little else.'),
    alt('false-positive', 'What is an indicator of compromise?',
      ['A sign seen in an attack, like a known bad IP, domain or file hash', 'A strong password', 'A firewall rule', 'An alert that turned out to be wrong'],
      '[[indicator of compromise|IoCs]] let rules match known attacks.'),
    alt('log-protection', 'Why keep server clocks in sync and log in UTC?',
      ['So events from different servers line up in one timeline', 'UTC is more secure', 'It makes logs shorter', 'NTP encrypts logs'],
      'An investigation joins logs from many places by time.'),
  ],
  'cyber-incident-response': [
    alt('ir-phases', 'In the SANS PICERL model, what does the L stand for?',
      ['Lessons learned', 'Logging', 'Lockout', 'Least privilege'],
      'Preparation, Identification, Containment, Eradication, Recovery, Lessons learned.'),
    alt('preparation', 'What is a runbook?',
      ['Short, step-by-step instructions for a common situation, written before it happens', 'A log of every run of a job', 'A list of attackers', 'A backup schedule'],
      'At 2 a.m. a checklist beats memory.'),
    alt('evidence', PRINT, ['token used', 'files downloaded', 'key created', '08:55'],
      'sorted puts the earliest time first, and [1] is its description.',
      'events = [("09:40", "files downloaded"), ("08:55", "token used"), ("09:14", "key created")]\nprint(sorted(events)[0][1])'),
    alt('containment', 'Which is a containment step after a leaked access key?',
      ['Disable the key and end its sessions', 'Write the postmortem', 'Buy a new server', 'Delete all logs'],
      'Containment stops the key from being used any further.'),
    alt('eradicate-before-recover', 'What does recovery mean in incident response?',
      ['Restoring service from clean systems or backups and watching it closely', 'Deleting the logs', 'Finding who to blame', 'Paying the attacker'],
      'Recovery comes after the cause is removed.'),
    alt('postmortem', 'Under the GDPR, by when should a personal data breach be reported to the authority, where feasible?',
      ['Within 72 hours of becoming aware of it', 'Within 30 days', 'Only if a customer complains', 'Within one year'],
      'Article 33 sets 72 hours, so legal must be involved early.'),
  ],
  'cyber-social-engineering': [
    alt('levers', 'A caller says they are from IT and need your MFA code to fix your account. What is this?',
      ['Pretexting by phone, a form of social engineering', 'A normal IT process', 'Credential stuffing', 'A worm'],
      'Real IT staff never need your MFA code.'),
    alt('spear-phishing', 'Which is a warning sign in an email?',
      ['A request to skip the normal process because it is urgent', 'It comes from a colleague about a meeting you planned together', 'It has no attachments', 'It is about a project you know'],
      'Pressure plus “skip the process” is the classic pattern.'),
    alt('read-domain', PRINT, ['evil.example', 'bank.example', 'bank.example@evil.example', 'login'],
      'Everything before @ is a user name; the host is evil.example.',
      'from urllib.parse import urlparse\nprint(urlparse("https://bank.example@evil.example/login").hostname)'),
    alt('lookalike', PRINT, ['False', 'True', 'None', 'Error'],
      'chr(0x43E) is the Cyrillic о: it looks like o but it is a different character.',
      'fake = "sh" + chr(0x43E) + "p.example"\nprint(fake == "shop.example")'),
    alt('bec-verify', 'Why do spam filters often miss business email compromise?',
      ['The email often has no link or malware, only a convincing request', 'BEC emails are encrypted', 'Filters ignore emails from bosses', 'BEC only comes by SMS'],
      'Nothing technical to catch, so the defense is a process.'),
    alt('phishing-resistant-mfa', 'Why can a TOTP code still be phished?',
      ['A fake site can ask for the code and use it at once on the real site', 'TOTP codes never expire', 'TOTP sends your password', 'Everyone gets the same TOTP code'],
      'The code works on any site where it is typed, for a short time.'),
  ],
  'cyber-malware': [
    alt('malware-types', 'A free “PDF converter” also installs a password stealer. What kind of malware is the converter?',
      ['A trojan', 'A worm', 'A firewall', 'A beacon'],
      'A [[trojan]] looks useful so people run it themselves.'),
    alt('initial-access', 'Which MITRE ATT&CK tactic describes spreading from one machine to others?',
      ['Lateral movement', 'Initial access', 'Impact', 'Persistence'],
      'Lateral movement is how one infected laptop becomes many.'),
    alt('persistence', 'Which finding on a server suggests persistence?',
      ['A new scheduled task that runs an unknown program at every boot', 'A full disk', 'A slow web page', 'An expired certificate'],
      'Something set to start again by itself is how malware stays.'),
    alt('ransomware', 'Which backups help most against ransomware?',
      ['Offline or immutable backups that are tested', 'A copy on the same file share', 'A backup that has never been restored', 'Backups the infected laptop can delete'],
      'If the malware can reach the backup, it can encrypt it too.'),
    alt('beaconing', PRINT, ['[30, 31, 29] 2', '[30, 61, 90] 60', '[30, 31, 29] 0', '[0, 30, 61] 2'],
      'The gaps are 30, 31 and 29, so the largest minus the smallest is 2.',
      'times = [0, 30, 61, 90]\ngaps = [b - a for a, b in zip(times, times[1:])]\nprint(gaps, max(gaps) - min(gaps))'),
    alt('signature-behavior', PRINT, ['False', 'True', 'None', 'Error'],
      'One changed byte gives a completely different hash, so a signature for v1 misses v2.',
      'import hashlib\na = hashlib.sha256(b"payload v1").hexdigest()\nb = hashlib.sha256(b"payload v2").hexdigest()\nprint(a == b)'),
  ],
  'cyber-password-attacks': [
    alt('attack-types', 'What is the difference between brute force and password spraying?',
      ['Brute force tries many passwords on one account; spraying tries a few passwords on many accounts', 'They are the same', 'Spraying uses pairs leaked from other sites', 'Brute force only works offline'],
      'Same goal, opposite direction.'),
    alt('stuffing', 'What makes credential stuffing different from guessing?',
      ['The username and password pair is already correct on another site', 'It only uses common passwords', 'It always targets one account', 'It needs the password hash'],
      'Stuffing replays real pairs; it does not guess.'),
    alt('log-shape', PRINT, ['2 1', '3 1', '2 2', '1 1'],
      'A set keeps each user once: IP a failed for an and binh, IP b only for an.',
      'from collections import defaultdict\nusers = defaultdict(set)\nfor ip, user in [("a", "an"), ("a", "binh"), ("b", "an"), ("a", "an")]:\n    users[ip].add(user)\nprint(len(users["a"]), len(users["b"]))'),
    alt('mfa-defense', 'Which check does NIST SP 800-63B require when a user sets a password?',
      ['Compare it with a blocklist of common and compromised passwords', 'Require a symbol and a capital letter', 'Force a change every 30 days', 'Block passwords longer than 16 characters'],
      'Blocklists stop the passwords that spraying and stuffing try first.'),
    alt('breached-check', PRINT, ['CBFDA 40', 'CBFDA 35', 'cbfda 40', 'CBFDA 5'],
      'A SHA-1 hex digest has 40 characters; upper() makes the prefix upper case.',
      'import hashlib\nd = hashlib.sha1(b"password123").hexdigest().upper()\nprint(d[:5], len(d))'),
    alt('lockout-tradeoff', PRINT, ['0 4 300', '0 8 300', '1 4 300', '0 4 134217728'],
      'Under 3 failures there is no delay; 5 failures gives 2 ** 2 = 4; the cap is 300.',
      'def login_delay(failures):\n    return 0 if failures < 3 else min(2 ** (failures - 3), 300)\nprint(login_delay(2), login_delay(5), login_delay(30))'),
  ],
}
