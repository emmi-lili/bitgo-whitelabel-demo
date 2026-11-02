import { formatCurrency } from './mock'

export { formatCurrency }

export interface StakeAsset {
  id: string
  name: string
  symbol: string
  glyph: string
  badgeClass: string
  glyphClass?: string
  /** Optional logo image (overrides glyph when set) */
  logo?: string
  /** Extra classes for the logo <img> */
  logoClass?: string
  /** Annual percentage yield */
  apy: number
  /** Units currently available to stake */
  available: number
  /** Units already staked */
  staked: number
  /** USD price per unit */
  price: number
  /** Est. unlock / unbonding period */
  unlock: string
  network: string
}

/**
 * Crypto staking only (PoS / protocol rewards) — no USDC/USDT or other stables.
 * Aligned with the portfolio cryptos in analytics.
 */
export const stakeAssets: StakeAsset[] = [
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    glyph: '₿',
    badgeClass: 'bg-[#F7931A]',
    logo: '/bitcoin.png',
    logoClass: 'w-full h-full object-cover',
    apy: 2.1,
    available: 0.018,
    staked: 0.0432,
    price: 62150,
    unlock: '~ 7 días',
    network: 'Bitcoin',
  },
  {
    id: 'sol',
    name: 'Solana',
    symbol: 'SOL',
    glyph: '≡',
    badgeClass: 'bg-black',
    glyphClass: 'text-[8px]',
    logo: '/solana.png',
    apy: 6.4,
    available: 12.4,
    staked: 28.5,
    price: 148.2,
    unlock: '~ 2-3 días',
    network: 'Solana',
  },
  {
    id: 'bnb',
    name: 'BNB',
    symbol: 'BNB',
    glyph: '◆',
    badgeClass: 'bg-[#F3BA2F]',
    glyphClass: 'text-[8px]',
    logo: '/bnb.png',
    logoClass: 'w-full h-full object-cover',
    apy: 4.5,
    available: 1.8,
    staked: 3.2,
    price: 582,
    unlock: '~ 7 días',
    network: 'BNB Chain',
  },
  {
    id: 'ltc',
    name: 'Litecoin',
    symbol: 'LTC',
    glyph: 'Ł',
    badgeClass: 'bg-[#345D9D]',
    logo: '/litecoin.png',
    logoClass: 'w-full h-full object-cover',
    apy: 3.2,
    available: 4.1,
    staked: 2.6,
    price: 84.5,
    unlock: '~ 5 días',
    network: 'Litecoin',
  },
  {
    id: 'trx',
    name: 'TRON',
    symbol: 'TRX',
    glyph: '▼',
    badgeClass: 'bg-[#EB0029]',
    glyphClass: 'text-[8px]',
    logo: '/tron.png',
    logoClass: 'w-full h-full object-cover',
    apy: 5.8,
    available: 8200,
    staked: 4500,
    price: 0.14,
    unlock: '~ 14 días',
    network: 'TRON',
  },
]

export const stakeUsd = (units: number, price: number): number =>
  Math.round(units * price * 100) / 100

export const totalStakedUsd = stakeAssets.reduce(
  (sum, a) => sum + stakeUsd(a.staked, a.price),
  0,
)

export const totalAvailableUsd = stakeAssets.reduce(
  (sum, a) => sum + stakeUsd(a.available, a.price),
  0,
)

/** Rough annual rewards if current stakes stay put. */
export const estimatedYearlyRewards = stakeAssets.reduce(
  (sum, a) => sum + stakeUsd(a.staked, a.price) * (a.apy / 100),
  0,
)

export const weightedApy = (() => {
  const staked = totalStakedUsd
  if (staked <= 0) return 0
  const weighted = stakeAssets.reduce(
    (sum, a) => sum + stakeUsd(a.staked, a.price) * a.apy,
    0,
  )
  return Math.round((weighted / staked) * 10) / 10
})()

export const formatUnits = (value: number): string =>
  value.toLocaleString('en-US', { maximumFractionDigits: 4 })
