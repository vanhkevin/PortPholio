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
}
