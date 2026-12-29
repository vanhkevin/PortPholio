import type { Person, TicketWorld } from './types'

// Paperkite: an invented online stationery shop. Every ticket happens there. Outside addresses use the ranges
// and names reserved for documentation (203.0.113.x, 198.51.100.x, 192.0.2.x, .example).
export const COMPANY = 'Paperkite'

export const OFFICE_IP = '192.0.2.10'

const row = (user: string, name: string, role: string, n: number): Person => ({ user, name, role, host: `lt-${n}`, ip: `10.20.0.${n}` })

export const PEOPLE: Person[] = [
  row('daniel.osei', 'Daniel Osei', 'CEO', 11),
  row('rosa.marin', 'Rosa Marin', 'Head of finance', 12),
  row('mai.tran', 'Mai Tran', 'Accountant', 13),
  row('tom.becker', 'Tom Becker', 'Purchasing', 14),
  row('lena.fischer', 'Lena Fischer', 'Marketing', 15),
  row('omar.haddad', 'Omar Haddad', 'Sales', 16),
  row('sofia.lindqvist', 'Sofia Lindqvist', 'Customer support', 17),
  row('hugo.martin', 'Hugo Martin', 'Design', 18),
  row('priya.nair', 'Priya Nair', 'Engineering', 19),
  row('ken.sato', 'Ken Sato', 'Warehouse', 20),
  row('anna.kim', 'Anna Kim', 'HR', 21),
  row('ivan.petrov', 'Ivan Petrov', 'Engineering, started last week', 22),
]

export const lines = (...rows: string[]) => `${rows.join('\n')}\n`

export const hasAll = (list: string[], wanted: string[]) => wanted.every((item) => list.includes(item))
export const hasOnly = (list: string[], allowed: string[]) => list.every((item) => allowed.includes(item))

// Nobody and nothing outside the attack is left cut off.
export const isWorkUndisturbed = (world: TicketWorld, mayReset: string[]) =>
  world.locked.length === 0 && world.isolated.length === 0 && hasOnly(world.reset, mayReset) && hasOnly(world.signedOut, mayReset)
