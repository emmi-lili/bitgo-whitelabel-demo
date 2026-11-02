import { useState } from 'react'
import {
  formatCurrency,
  formatUnits,
  stakeAssets,
  stakeUsd,
  type StakeAsset,
} from '../../data/staking'
import StakeBadge from './StakeBadge'

function ActiveRow({ asset }: { asset: StakeAsset }) {
  const [busy, setBusy] = useState(false)
  const usd = stakeUsd(asset.staked, asset.price)

  const unstake = () => {
    if (busy) return
    setBusy(true)
    window.setTimeout(() => setBusy(false), 1100)
  }

  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <div className="flex items-center gap-3 min-w-0">
        <StakeBadge asset={asset} />
        <div className="min-w-0">
          <p className="text-[14px] font-bold text-neutral-900 tracking-tight truncate">
            {asset.symbol}
          </p>
          <p className="text-[12px] font-medium text-neutral-500 mt-0.5">
            {formatUnits(asset.staked)} {asset.symbol} · APY {asset.apy}%
          </p>
        </div>
      </div>
      <div className="text-right shrink-0">
        <p className="text-[14px] font-bold text-neutral-900 tabular-nums">
          {formatCurrency(usd)}
        </p>
        <button
          type="button"
          onClick={unstake}
          disabled={busy}
          className="mt-1 text-[11px] font-bold text-neutral-500 hover:text-neutral-900 active:scale-95 transition disabled:opacity-50"
        >
          {busy ? 'Procesando…' : 'Deshacer stake'}
        </button>
      </div>
    </div>
  )
}

export default function ActiveStakes() {
  const active = stakeAssets.filter((a) => a.staked > 0)

  if (active.length === 0) return null

  return (
    <section className="bg-white rounded-3xl p-5 analytics-card">
      <div className="mb-1">
        <h2 className="text-[17px] font-bold text-neutral-900 tracking-tight">Posiciones activas</h2>
        <p className="text-[11.5px] font-medium text-neutral-500 mt-0.5">
          Activos generando recompensas
        </p>
      </div>
      <div className="divide-y divide-gray-100">
        {active.map((asset) => (
          <ActiveRow key={asset.id} asset={asset} />
        ))}
      </div>
    </section>
  )
}
