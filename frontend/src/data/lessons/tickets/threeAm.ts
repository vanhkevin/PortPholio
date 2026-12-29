import { OFFICE_IP, PEOPLE, hasAll, hasOnly, isWorkUndisturbed, lines } from './company'
import type { Ticket } from './types'

const FIRST_IP = '198.51.100.23'
const SECOND_IP = '198.51.100.24'
const ON_CALL_IP = '203.0.113.9'

// Everybody on the “About us” page; Ivan is too new to be there.
const TRIED = PEOPLE.map((p) => p.user).filter((user) => user !== 'ivan.petrov')
const KNOWN_PASSWORD = ['ken.sato', 'sofia.lindqvist', 'anna.kim']
const SIGNED_IN = ['ken.sato', 'sofia.lindqvist']

const pad = (n: number) => String(n).padStart(2, '0')
const clock = (seconds: number) => `${pad(Math.floor(seconds / 3600))}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`
const entry = (time: string, result: 'OK' | 'FAIL', user: string, ip: string, detail: string) => `2027-03-16T${time}Z ${result} user=${user} ip=${ip} ${detail}`

// One password against every user, from one address, one try every `gap` seconds.
const round = (users: string[], start: number, gap: number, ip: string, hits: Record<string, 'none' | 'denied'>) =>
  users.map((user, i) => {
    const time = clock(start + i * gap)
    if (hits[user] === 'none') return entry(time, 'OK', user, ip, 'mfa=none')
    return entry(time, 'FAIL', user, ip, hits[user] === 'denied' ? 'reason=mfa_denied' : 'reason=bad_password')
  })

const HUGO_TRIES = ['07:58:02', '07:58:19', '07:58:40', '07:59:15', '08:00:03', '08:01:27']

const AUTH_LOG = lines(
  ...[
    entry('00:12:44', 'OK', 'priya.nair', ON_CALL_IP, 'mfa=ok'),
    ...round(TRIED, 3 * 3600 + 131, 41, FIRST_IP, { 'ken.sato': 'none' }),
    entry('03:17:30', 'OK', 'priya.nair', ON_CALL_IP, 'mfa=ok'),
    ...round(TRIED.filter((user) => user !== 'ken.sato'), 3 * 3600 + 1865, 37, SECOND_IP, { 'sofia.lindqvist': 'none', 'anna.kim': 'denied' }),
    ...HUGO_TRIES.map((time) => entry(time, 'FAIL', 'hugo.martin', OFFICE_IP, 'reason=bad_password')),
    entry('08:03:51', 'OK', 'hugo.martin', OFFICE_IP, 'mfa=ok'),
    entry('08:05:20', 'OK', 'rosa.marin', OFFICE_IP, 'mfa=ok'),
    entry('08:06:02', 'FAIL', 'tom.becker', OFFICE_IP, 'reason=bad_password'),
    entry('08:06:15', 'OK', 'tom.becker', OFFICE_IP, 'mfa=ok'),
    entry('08:11:48', 'OK', 'mai.tran', OFFICE_IP, 'mfa=ok'),
    entry('08:19:33', 'OK', 'ivan.petrov', OFFICE_IP, 'mfa=ok'),
  ].sort()
)

const internal = (time: string) => [
  'Return-Path: <notify@paperkite.example>',
  `Received: from mail.paperkite.example (192.0.2.25) by mx.paperkite.example; ${time} +0000`,
  'Authentication-Results: mx.paperkite.example; spf=pass smtp.mailfrom=paperkite.example; dkim=pass header.d=paperkite.example; dmarc=pass header.from=paperkite.example',
]

export const THREE_AM: Ticket = {
  id: 'three-am',
  title: 'A sign-in at 3 a.m.',
  minutes: 25,
  from: 'Sofia Lindqvist, customer support',
  story:
    '“My phone shows a message from 03:34 last night: *New sign-in to your Paperkite account*. I was asleep. It was not me. Did somebody get in, and is it only me?”',
  goals: [
    'Read the sign-in log and work out what kind of attack this was.',
    'Find every account whose password the attacker now knows, and get the attacker out.',
    'Block where the attack came from, without shutting out anybody who works here.',
  ],
  people: PEOPLE,
  noMfa: ['sofia.lindqvist', 'ken.sato'],
  mails: [
    {
      id: 'm1',
      to: 'everyone',
      time: 'Mon 17:30',
      fromName: 'Priya Nair',
      from: 'priya.nair@paperkite.example',
      subject: 'On call this week',
      headers: internal('Mon, 15 Mar 2027 17:30:11'),
      body: `Hi all,

I am on call for the shop this week, so I may sign in from home at odd hours.

Priya`,
    },
    {
      id: 'm2',
      to: 'sofia.lindqvist',
      time: '03:34',
      fromName: 'Paperkite Accounts',
      from: 'notify@paperkite.example',
      subject: 'New sign-in to your Paperkite account',
      headers: internal('Tue, 16 Mar 2027 03:34:50'),
      body: `A new device signed in to your account at 03:34 UTC.

If this was you, there is nothing to do. If not, tell the security desk.`,
    },
    {
      id: 'm3',
      to: 'security desk',
      time: '08:02',
      fromName: 'Hugo Martin',
      from: 'hugo.martin@paperkite.example',
      subject: 'Locked out by my own fingers',
      headers: internal('Tue, 16 Mar 2027 08:02:10'),
      body: `Morning! I changed my password yesterday and my hands keep typing the old one. Sent from my phone. I will get there.

Hugo`,
    },
  ],
  files: {
    '/home/agent/notes.txt': {
      content: lines(
        'PAPERKITE DESK NOTES',
        '',
        '/var/log/auth.log   every sign-in to a staff account since midnight',
        '                    time, result, user, address, detail',
        '',
        'mfa=ok              password right, second step done',
        'mfa=none            password right, and this account has no second step',
        'reason=bad_password password wrong',
        'reason=mfa_denied   password RIGHT, but the second step was refused',
        '',
        `Office address: ${OFFICE_IP}`,
        `Priya's home address (on call): ${ON_CALL_IP}`,
        '',
        "Handy: cut -d' ' -f3 keeps the third word of each line.",
        '       sort | uniq -c counts lines that are the same.'
      ),
    },
    '/var/log/auth.log': { content: AUTH_LOG, owner: 'root' },
  },
  rules: [
    {
      id: 'sofia',
      isMet: (w) => w.reset.includes('sofia.lindqvist') && w.signedOut.includes('sofia.lindqvist'),
      met: 'Sofia’s account is safe: new password, and no open session left.',
      miss: 'The attacker can still use Sofia’s account. It needs a new password, and the session opened at 03:34 has to end.',
    },
    {
      id: 'quiet',
      isMet: (w) => hasAll(w.reset, SIGNED_IN) && hasAll(w.signedOut, SIGNED_IN),
      met: 'Every account the attacker entered is closed to them, also the one nobody reported.',
      miss: 'The attacker is still inside an account. Look at every line with OK that came from the attacker’s addresses, not only at the person who called you.',
    },
    {
      id: 'known',
      isMet: (w) => hasAll(w.reset, KNOWN_PASSWORD),
      met: 'Every password the attacker guessed right is changed.',
      miss: 'The attacker knows a password that still works. Not every right guess ends in OK: the notes explain what each reason means.',
    },
    {
      id: 'block',
      isMet: (w) => hasAll(w.blocked, [FIRST_IP, SECOND_IP]),
      met: 'Both addresses of the attacker are blocked.',
      miss: 'An address of the attacker is still allowed. The attack came in more than one round.',
    },
    {
      id: 'only-block',
      isMet: (w) => hasOnly(w.blocked, [FIRST_IP, SECOND_IP]),
      met: 'The office and the people who work from home can still sign in.',
      miss: 'You blocked an address that is not the attacker’s. Compare it with the notes.',
    },
    {
      id: 'work',
      isMet: (w) => isWorkUndisturbed(w, KNOWN_PASSWORD),
      met: 'Everybody else can keep working.',
      miss: 'Somebody cannot work because of you: an account is still locked, a computer is cut off, or a person whose password was never guessed was signed out or given a new one. Many failures do not always mean an attack: look at where they came from.',
    },
    {
      id: 'mail',
      isMet: (w) => w.quarantined.length === 0 && w.deleted.length === 0,
      met: 'No real email was taken away.',
      miss: 'You removed a real email. All three messages come from Paperkite itself. (A deleted email only comes back if you start over.)',
    },
  ],
  questions: [
    {
      id: 'kind',
      question: 'What kind of attack was it?',
      options: ['Password spraying', 'Brute force on one account', 'Credential stuffing', 'No attack: people mistyped'],
      miss: 'The kind of attack is not right yet. Count the tries per user from the attacker’s addresses, and check if any user name does not exist.',
    },
    {
      id: 'count',
      question: 'How many different accounts did the attacker try? (a number)',
      accepts: ['11', 'eleven'],
      miss: 'The number of accounts is not right. Keep only the lines from the attacker’s addresses, keep only the user, and count each user once.',
    },
  ],
  hints: [
    'Start with the time Sofia gave you: `grep T03: /var/log/auth.log` shows that hour. Which addresses do you see?',
    'Count failures per user with `grep FAIL /var/log/auth.log | cut -d\' \' -f3 | sort | uniq -c | sort -rn`. Then do the same with `-f4`, for the addresses. The user with the most failures may have a simple reason: check the mail.',
    'Now look only at the attacker’s addresses and leave out the wrong passwords: `grep 198.51.100 /var/log/auth.log | grep -v bad_password`. Read each reason in `notes.txt`.',
  ],
  steps: [
    { md: 'Look at the hour Sofia named:', command: 'grep T03: /var/log/auth.log', shows: `OK user=sofia.lindqvist ip=${SECOND_IP}` },
    { md: 'Two addresses go through the staff list, one try per person, in two rounds. That is [[password spraying]]: one common password against everybody.' },
    { md: 'Keep only the tries where the password was right:', command: 'grep 198.51.100 /var/log/auth.log | grep -v bad_password', shows: 'user=anna.kim' },
    { md: 'Three people: Ken and Sofia were entered, and Anna’s password was right but the second step stopped it. Give all three a new password. Sign Ken and Sofia out everywhere.' },
    { md: `Block \`${FIRST_IP}\` and \`${SECOND_IP}\`. Priya’s 03:17 sign-in came from the on-call address in the notes, with the second step done.` },
    { md: 'Hugo has the most failures, but from the office, in the morning, with a mail that explains them. Leave that account alone.' },
    { md: 'Count the accounts for the report:', command: "grep 198.51.100 /var/log/auth.log | cut -d' ' -f3 | sort -u | wc -l", shows: '11' },
  ],
  debrief: `**The loudest line was not the attack.** Hugo had 8 failures, more than anybody, and most were a typing mistake. The attacker made at most 2 tries per account, so a rule such as “lock after 5 failures” never fires. Count failures **per address over many users**, not only per user.

**The person who calls is rarely the only one.** Ken’s account was entered 26 minutes before Sofia’s and nobody had noticed.

**A refused second step is an alarm.** It means that somebody has the right password. MFA saved Anna’s account, but the password still had to go.

**Why it was not credential stuffing.** Stuffing uses leaked pairs from another site, so many of its user names would not exist here. This list held only real people, one try each per round. Ivan, who started last week, is the only one missing, so the names probably came from a public page.

**What to change on Monday.** Turn on MFA for Ken and Sofia, refuse common passwords, and block an address after failures on several accounts. The attacker can rent a new address in minutes, so the block only buys time.`,
  solution: {
    world: { reset: KNOWN_PASSWORD, signedOut: SIGNED_IN, blocked: [FIRST_IP, SECOND_IP] },
    report: { kind: '0', count: '11' },
  },
}
