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
  { id: 'tx1', title: 'Inversión en Bitcoin', date: '28 nov, 09:14', amount: 500.0, direction: 'out' },
  { id: 'tx2', title: 'Inversión en Cripto Balanceado', date: '26 nov, 16:40', amount: 820.0, direction: 'out' },
  { id: 'tx3', title: 'Rendimiento DeFi Blue Chip', date: '24 nov, 11:05', amount: 37.25, direction: 'in' },
  { id: 'tx4', title: 'Inversión en Ethereum', date: '21 nov, 10:45', amount: 300.0, direction: 'out' },
  { id: 'tx5', title: 'Recompensa de staking SOL', date: '18 nov, 08:30', amount: 12.6, direction: 'in' },
]
