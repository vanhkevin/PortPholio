import { OFFICE_IP, PEOPLE, hasAll, hasOnly, isWorkUndisturbed, lines } from './company'
import type { Ticket, TicketMail } from './types'

const FAKE_DOMAIN = 'paperkite-pay.example'
const FAKE_MAILS = ['m2', 'm3', 'm5', 'm6']
const MAY_BLOCK = [FAKE_DOMAIN, `mail.${FAKE_DOMAIN}`, '203.0.113.77', '203.0.113.80']

const fakeHeaders = (time: string) => [
  `Return-Path: <bounce@${FAKE_DOMAIN}>`,
  `Received: from mail.${FAKE_DOMAIN} (203.0.113.77) by mx.paperkite.example; Tue, 9 Mar 2027 ${time} +0000`,
  `Authentication-Results: mx.paperkite.example; spf=pass smtp.mailfrom=${FAKE_DOMAIN}; dkim=pass header.d=${FAKE_DOMAIN}; dmarc=pass header.from=${FAKE_DOMAIN}`,
  'Reply-To: daniel.osei.travel@freemail.example',
]

const fakeBody = (name: string) => `Hi ${name},

I am about to board and need one invoice approved before 10:00 or we lose the supplier. Please sign in here and approve it:

https://${FAKE_DOMAIN}/signin

I cannot take calls. Keep this between us for now.

Daniel`

const fromDaniel = (id: string, to: string, name: string, time: string): TicketMail => ({
  id,
  to,
  time,
  fromName: 'Daniel Osei',
  from: `daniel.osei@${FAKE_DOMAIN}`,
  subject: 'Quick favour before my flight',
  headers: fakeHeaders(`${time}:12`),
  body: fakeBody(name),
})

const MAILS: TicketMail[] = [
  {
    id: 'm1',
    to: 'everyone',
    time: '07:55',
    fromName: 'Daniel Osei',
    from: 'daniel.osei@paperkite.example',
    subject: 'Away until Thursday',
    headers: [
      'Return-Path: <daniel.osei@paperkite.example>',
      'Received: from mail.paperkite.example (192.0.2.25) by mx.paperkite.example; Tue, 9 Mar 2027 07:55:40 +0000',
      'Authentication-Results: mx.paperkite.example; spf=pass smtp.mailfrom=paperkite.example; dkim=pass header.d=paperkite.example; dmarc=pass header.from=paperkite.example',
    ],
    body: `Morning all,

I am flying to the Lisbon trade fair and will be back on Thursday. Rosa approves all invoices while I am away.

Daniel`,
  },
  fromDaniel('m2', 'mai.tran', 'Mai', '08:41'),
  fromDaniel('m3', 'tom.becker', 'Tom', '08:41'),
  {
    id: 'm4',
    to: 'tom.becker',
    time: '08:44',
    fromName: 'Northmill Paper Billing',
    from: 'billing@northmill-paper.example',
    subject: 'URGENT: invoice 2291 is due on Friday',
    headers: [
      'Return-Path: <billing@northmill-paper.example>',
      'Received: from out.northmill-paper.example (198.51.100.60) by mx.paperkite.example; Tue, 9 Mar 2027 08:44:03 +0000',
      'Authentication-Results: mx.paperkite.example; spf=pass smtp.mailfrom=northmill-paper.example; dkim=pass header.d=northmill-paper.example; dmarc=pass header.from=northmill-paper.example',
    ],
    body: `Dear Tom,

A reminder that invoice 2291 (EUR 1,840.00, card stock, order 5512) is due on Friday. Please pay to the account you already have on file.

Northmill Paper, billing team`,
  },
  fromDaniel('m5', 'lena.fischer', 'Lena', '08:42'),
  {
    id: 'm6',
    to: 'omar.haddad',
    time: '08:58',
    fromName: 'Paperkite Finance',
    from: `finance@${FAKE_DOMAIN}`,
    subject: 'Your March commission statement',
    headers: fakeHeaders('08:58:31'),
    body: `Hi Omar,

Your March commission statement is ready. Sign in to check the amount before it is paid out today:

https://${FAKE_DOMAIN}/signin

Paperkite Finance`,
  },
  {
    id: 'm7',
    to: 'lena.fischer',
    time: '09:05',
    fromName: 'Lisbon Print Fair',
    from: 'tickets@lisbon-print-fair.example',
    subject: 'Your exhibitor passes',
    headers: [
      'Return-Path: <tickets@lisbon-print-fair.example>',
      'Received: from mx1.lisbon-print-fair.example (198.51.100.91) by mx.paperkite.example; Tue, 9 Mar 2027 09:05:10 +0000',
      'Authentication-Results: mx.paperkite.example; spf=pass smtp.mailfrom=lisbon-print-fair.example; dkim=pass header.d=lisbon-print-fair.example; dmarc=pass header.from=lisbon-print-fair.example',
    ],
    body: `Hello Lena,

Your two exhibitor passes are ready. Show this email at the entrance.

Lisbon Print Fair`,
  },
]

// time, computer, method, address, status, bytes received
const web = (time: string, n: number, method: string, url: string, status = 200, size = 18240) => `2027-03-09T${time}Z 10.20.0.${n} ${method} https://${url} ${status} ${size}`

const PROXY_LOG = lines(
  web('08:12:04', 12, 'GET', 'bank.example/business'),
  web('08:15:47', 17, 'GET', 'desk.paperkite.example/tickets'),
  web('08:15:59', 17, 'POST', 'desk.paperkite.example/tickets/8841/reply', 200, 912),
  web('08:20:31', 19, 'GET', 'git.paperkite.example/shop'),
  web('08:31:08', 16, 'GET', 'crm.paperkite.example/leads'),
  web('08:39:50', 14, 'GET', 'northmill-paper.example/catalogue', 200, 48212),
  web('08:43:22', 13, 'GET', 'books.paperkite.example/ledger'),
  web('08:47:15', 15, 'GET', `${FAKE_DOMAIN}/signin`, 200, 5120),
  web('08:47:16', 15, 'GET', `${FAKE_DOMAIN}/logo.png`, 200, 2204),
  web('08:47:52', 15, 'GET', 'lisbon-print-fair.example/exhibitors'),
  web('08:52:36', 14, 'GET', 'northmill-paper.example/invoices/2291', 200, 8120),
  web('08:55:01', 14, 'POST', 'northmill-paper.example/login', 302, 310),
  web('08:58:40', 20, 'GET', 'stock.paperkite.example/shelves'),
  web('09:02:18', 16, 'GET', `${FAKE_DOMAIN}/signin`, 200, 5120),
  web('09:02:18', 16, 'GET', `${FAKE_DOMAIN}/logo.png`, 200, 2204),
  web('09:02:49', 16, 'POST', `${FAKE_DOMAIN}/signin`, 302, 288),
  web('09:02:50', 16, 'GET', 'crm.paperkite.example/leads'),
  web('09:06:33', 21, 'GET', 'jobs.example/search'),
  web('09:10:12', 18, 'GET', 'fonts.example/serif'),
  web('09:14:27', 17, 'GET', 'desk.paperkite.example/tickets')
)

const AUTH_LOG = lines(
  `2027-03-09T08:01:12Z OK user=rosa.marin ip=${OFFICE_IP} mfa=ok`,
  `2027-03-09T08:09:30Z OK user=sofia.lindqvist ip=${OFFICE_IP} mfa=none`,
  `2027-03-09T08:18:05Z OK user=priya.nair ip=${OFFICE_IP} mfa=ok`,
  `2027-03-09T08:29:41Z OK user=omar.haddad ip=${OFFICE_IP} mfa=none`,
  `2027-03-09T08:36:18Z OK user=tom.becker ip=${OFFICE_IP} mfa=ok`,
  `2027-03-09T08:40:02Z OK user=mai.tran ip=${OFFICE_IP} mfa=ok`,
  `2027-03-09T08:41:55Z OK user=lena.fischer ip=${OFFICE_IP} mfa=ok`,
  '2027-03-09T09:11:07Z OK user=omar.haddad ip=203.0.113.80 mfa=none'
)

export const BOSS_FAVOUR: Ticket = {
  id: 'boss-favour',
  title: 'The boss needs a favour',
  minutes: 20,
  from: 'Mai Tran, accountant',
  story:
    '“Daniel emailed me this morning. He wants an invoice approved before his flight, says he cannot take calls, and asks me to keep it quiet. It is his name and his way of writing, but something feels off. I have not clicked anything. Can you look?”',
  goals: [
    'Find out if the email is real. If it is not, find every copy and put it in quarantine.',
    'Block the fake site, so nobody else can open it.',
    'Find out who gave away a password, and get the attacker out of that account.',
  ],
  people: PEOPLE,
  noMfa: ['omar.haddad', 'sofia.lindqvist', 'ken.sato'],
  mails: MAILS,
  files: {
    '/home/agent/notes.txt': {
      content: lines(
        'PAPERKITE DESK NOTES',
        '',
        'Our real mail domain is paperkite.example. All staff mail comes from it.',
        `The office reaches the internet through one address: ${OFFICE_IP}.`,
        '',
        '/var/log/proxy.log  every web page opened from the office',
        '                    time, computer, method, address, status, bytes',
        '/var/log/auth.log   every sign-in to a staff account',
        '',
        'GET asks for a page. POST sends something in, such as a filled-in form.',
        'The proxy sees computer addresses (10.20.0.x), not names. The Machines tab says whose they are.',
        '',
        'Paper supplier: Northmill Paper, northmill-paper.example, customer since 2023.'
      ),
    },
    '/var/log/proxy.log': { content: PROXY_LOG, owner: 'root' },
    '/var/log/auth.log': { content: AUTH_LOG, owner: 'root' },
  },
  rules: [
    {
      id: 'quarantine',
      isMet: (w) => hasAll([...w.quarantined, ...w.deleted], FAKE_MAILS),
      met: 'Every copy of the fake email is out of the mailboxes.',
      miss: 'A fake email is still in somebody’s mailbox. The attacker did not send the same text to everyone, so compare the sender’s domain, not the subject.',
    },
    {
      id: 'evidence',
      isMet: (w) => w.deleted.length === 0,
      met: 'The evidence is kept: nothing was deleted.',
      miss: 'You deleted an email. Its headers and links are evidence, and quarantine already keeps people away from it. Start over to get it back.',
    },
    {
      id: 'real-mail',
      isMet: (w) => hasOnly([...w.quarantined, ...w.deleted], FAKE_MAILS),
      met: 'Real emails were left alone.',
      miss: 'You took a real email away from somebody. “Urgent” does not make an email fake: check its domain against the notes and the web log.',
    },
    {
      id: 'block',
      isMet: (w) => w.blocked.includes(FAKE_DOMAIN),
      met: 'The fake site is blocked for the whole office.',
      miss: 'People can still open the fake sign-in page. Block the domain that is in the link.',
    },
    {
      id: 'only-block',
      isMet: (w) => hasOnly(w.blocked, MAY_BLOCK),
      met: 'Nothing that honest people use is blocked.',
      miss: 'You blocked an address that honest people use too. Block what belongs to the attacker alone, not a shared mail service or a supplier.',
    },
    {
      id: 'password',
      isMet: (w) => w.reset.includes('omar.haddad'),
      met: 'The stolen password no longer works.',
      miss: 'The attacker still has a working password. Opening the page gives nothing away; sending the form does. Look for it in the web log.',
    },
    {
      id: 'session',
      isMet: (w) => w.signedOut.includes('omar.haddad'),
      met: 'The attacker’s open session is closed.',
      miss: 'Somebody from outside is still signed in. Compare the addresses in the sign-in log with the office address: a new password does not always end a session that is already open.',
    },
    {
      id: 'work',
      isMet: (w) => isWorkUndisturbed(w, ['omar.haddad', 'lena.fischer']),
      met: 'Everybody else can keep working.',
      miss: 'Somebody cannot work because of you: an account is still locked, a computer is cut off, or a person who never opened the page was signed out or given a new password. Undo what the evidence does not support.',
    },
  ],
  questions: [
    {
      id: 'domain',
      question: 'Which domain did the fake emails come from?',
      accepts: [FAKE_DOMAIN, `@${FAKE_DOMAIN}`],
      miss: 'The domain in the report is not the sender’s. Open the headers and read the part after @ in the From line.',
    },
    {
      id: 'victim',
      question: 'Whose password was stolen? (user name)',
      accepts: ['omar.haddad', 'omar', 'omar haddad', 'omar.haddad@paperkite.example'],
      miss: 'The person in the report did not send a password. Two computers opened the fake page, but only one sent the form.',
    },
  ],
  hints: [
    'A mail app shows a **name**, and anybody can choose any name. Open Mai’s email, then its headers, and compare the address with the one on Daniel’s 07:55 email.',
    'Once you know the fake domain, look for it everywhere: in the headers of every other email, and in the web log with `grep`.',
    'In the web log, `GET` means the page was opened and `POST` means a form was sent. Match the computer’s address with a person in the Machines tab, then look that person up in the sign-in log.',
  ],
  steps: [
    { md: `Open Mai’s email and its headers. The name says Daniel Osei, but the address ends in \`${FAKE_DOMAIN}\`. The real one, on the 07:55 email, ends in \`paperkite.example\`.` },
    { md: 'Check every other email the same way. Tom and Lena got the same text. Omar got a different one, about a commission, from the same domain. Put all four in quarantine. The Northmill invoice is loud but real.' },
    { md: `Block \`${FAKE_DOMAIN}\`.` },
    { md: 'See who opened the page:', command: `grep ${FAKE_DOMAIN} /var/log/proxy.log`, shows: `10.20.0.16 POST https://${FAKE_DOMAIN}/signin` },
    { md: '`10.20.0.15` (Lena) only opened it. `10.20.0.16` (Omar) sent the form with `POST`. Now look at that account:', command: 'grep omar /var/log/auth.log', shows: 'ip=203.0.113.80' },
    { md: 'Eight minutes later somebody signed in as Omar from outside the office. Give Omar a new password, then sign the account out everywhere.' },
    { md: `Report: \`${FAKE_DOMAIN}\` and \`omar.haddad\`.` },
  ],
  debrief: `**SPF, DKIM and DMARC all said “pass”.** They prove that the mail really came from \`${FAKE_DOMAIN}\`. The attacker owns that domain, so of course it passes. They do not say whether the domain is the one you trust. That is the job of your eyes, or of a filter for each [[lookalike domain]].

**Two different baits.** The attacker knew that Daniel was travelling and that Omar works in sales. Looking for one subject line would have missed the only email that worked.

**New password first, then sign out.** The other way round, the attacker can sign in again with the old password in the seconds between.

**What to change on Monday.** Omar has no second sign-in step. A code from an app would have slowed this attacker down; a [[passkey]] would have stopped the attack, because it does not work on a fake domain.`,
  solution: {
    world: { quarantined: FAKE_MAILS, blocked: [FAKE_DOMAIN], reset: ['omar.haddad'], signedOut: ['omar.haddad'] },
    report: { domain: FAKE_DOMAIN, victim: 'omar.haddad' },
  },
}
