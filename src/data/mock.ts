export interface Contact {
  id: string
  name: string
  avatar: string
  /** Extra Tailwind filter classes applied to the avatar <img> */
  filter?: string
  /** Extra Tailwind classes on the <img> (e.g. scale to fill a pre-circled photo) */
  avatarClass?: string
}

export interface Transaction {
  id: string
  title: string
  date: string
  amount: number
  direction: 'in' | 'out'
}

export const walletName = 'Centaurus'

export const balance = 1630.21

export const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

/** Zoom so pre-circled portraits fill the round avatar (crops blue square corners). */
const CIRCLE_CROP = 'scale-[1.42] origin-center'

export const contacts: Contact[] = [
  {
    id: 'luis',
    name: 'Luis',
    avatar: '/luis.png',
    avatarClass: 'scale-[1.72] origin-center object-center',
  },
  {
    id: 'camila',
    name: 'Camila',
    avatar: '/camilla.png',
    avatarClass: CIRCLE_CROP,
  },
  {
    id: 'alvaro',
    name: 'Alvaro',
    avatar: '/alvaro.png',
    avatarClass: 'scale-[1.55] origin-center object-[center_28%]',
  },
  {
    id: 'rafael',
    name: 'Rafael',
    avatar: '/rafael.png',
    avatarClass: CIRCLE_CROP,
  },
  {
    id: 'adrili',
    name: 'Ádrili',
    avatar: '/adrili.png',
    avatarClass: CIRCLE_CROP,
  },
  {
    id: 'fernanda',
    name: 'Fernanda',
    avatar: '/fer.png',
    avatarClass: CIRCLE_CROP,
  },
]

export const transactions: Transaction[] = [
  { id: 'tx1', title: 'Salario', date: '28 oct, 09:00', amount: 3200.0, direction: 'in' },
  { id: 'tx2', title: 'Productos Apple', date: '27 oct, 14:32', amount: 999.0, direction: 'out' },
  { id: 'tx3', title: 'Spotify', date: '25 oct, 08:12', amount: 9.99, direction: 'out' },
  { id: 'tx4', title: 'Café', date: '22 oct, 10:45', amount: 4.5, direction: 'out' },
]
