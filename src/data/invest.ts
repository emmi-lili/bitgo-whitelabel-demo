import { formatCurrency } from './mock'

export { formatCurrency }

export type Risk = 'Bajo' | 'Medio' | 'Alto'

export interface Allocation {
  symbol: string
  /** Crypto logo in /public (overrides glyph when set) */
  logo?: string
  glyph?: string
  badgeClass?: string
  /** Weight of this asset inside the plan (0-100) */
  weight: number
}

export interface InvestPlan {
  id: string
  name: string
  blurb: string
  /** Estimated annual return shown to the user (%) */
  apr: number
  risk: Risk
  /** Minimum ticket in USD */
  min: number
  /** Assets the plan is composed of */
  allocation: Allocation[]
  /** USD the user already put into the plan (0 = not invested yet) */
  invested: number
  /** Current USD value of that investment */
  value: number
}

const btc: Allocation = { symbol: 'BTC', logo: '/bitcoin.png', weight: 0 }
const eth: Allocation = {
  symbol: 'ETH',
  glyph: 'Ξ',
  badgeClass: 'bg-[#627EEA]',
  weight: 0,
}
const sol: Allocation = { symbol: 'SOL', logo: '/solana.png', weight: 0 }
const bnb: Allocation = { symbol: 'BNB', logo: '/bnb.png', weight: 0 }
const trx: Allocation = { symbol: 'TRX', logo: '/tron.png', weight: 0 }

const w = (a: Allocation, weight: number): Allocation => ({ ...a, weight })

/**
 * Curated crypto investment plans (diversified baskets + DCA strategies).
 * Figures are illustrative for the whitelabel demo.
 */
export const investPlans: InvestPlan[] = [
  {
    id: 'balanced',
    name: 'Cripto Balanceado',
    blurb: 'Cesta diversificada de las principales criptos.',
    apr: 14.5,
    risk: 'Medio',
    min: 50,
    allocation: [w(btc, 45), w(eth, 30), w(sol, 25)],
    invested: 820,
    value: 968.4,
  },
  {
    id: 'btc-dca',
    name: 'Bitcoin Acumulación',
    blurb: 'Compra programada de BTC (DCA) a largo plazo.',
    apr: 22,
    risk: 'Alto',
    min: 25,
    allocation: [w(btc, 100)],
    invested: 500,
    value: 612.5,
  },
  {
    id: 'stable-yield',
    name: 'Rendimiento Estable',
    blurb: 'Ingreso en stablecoins con una pizca de BTC.',
    apr: 8.2,
    risk: 'Bajo',
    min: 100,
    allocation: [w(btc, 20), w(trx, 20), { symbol: 'USDC', glyph: '$', badgeClass: 'bg-[#2775CA]', weight: 60 }],
    invested: 0,
    value: 0,
  },
  {
    id: 'defi-bluechip',
    name: 'DeFi Blue Chip',
    blurb: 'Capas 1 con ecosistemas DeFi consolidados.',
    apr: 19.3,
    risk: 'Alto',
    min: 75,
    allocation: [w(eth, 40), w(sol, 35), w(bnb, 25)],
    invested: 0,
    value: 0,
  },
  {
    id: 'large-cap',
    name: 'Capitalización Alta',
    blurb: 'Solo las dos criptos de mayor capitalización.',
    apr: 12.8,
    risk: 'Medio',
    min: 50,
    allocation: [w(btc, 60), w(eth, 40)],
    invested: 0,
    value: 0,
  },
]

export const activePlans = investPlans.filter((p) => p.invested > 0)

export const totalInvested = activePlans.reduce((s, p) => s + p.invested, 0)
export const totalValue = activePlans.reduce((s, p) => s + p.value, 0)
export const totalGain = totalValue - totalInvested
export const totalGainPct =
  totalInvested > 0 ? (totalGain / totalInvested) * 100 : 0

/** Per-plan gain helpers */
export const planGain = (p: InvestPlan): number => p.value - p.invested
export const planGainPct = (p: InvestPlan): number =>
  p.invested > 0 ? (planGain(p) / p.invested) * 100 : 0

/** Blended projected annual return across active positions, weighted by value. */
export const blendedApr = (() => {
  if (totalValue <= 0) return 0
  const weighted = activePlans.reduce((s, p) => s + p.value * p.apr, 0)
  return Math.round((weighted / totalValue) * 10) / 10
})()

/** Projected one-year earnings if positions keep the blended rate. */
export const projectedYearly = Math.round(totalValue * (blendedApr / 100) * 100) / 100

export const formatPct = (value: number): string =>
  `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`

export const riskClass: Record<Risk, string> = {
  Bajo: 'text-success bg-success/10',
  Medio: 'text-amber-600 bg-amber-500/10',
  Alto: 'text-rose-600 bg-rose-500/10',
}
