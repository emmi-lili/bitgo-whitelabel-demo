import { useState } from 'react'
import {
  formatCurrency,
  formatUnits,
  stakeAssets,
  stakeUsd,
  totalAvailableUsd,
  type StakeAsset,
} from '../../data/staking'
import StakeBadge from './StakeBadge'

function OpportunityCard({ asset }: { asset: StakeAsset }) {
  const [busy, setBusy] = useState(false)
  const availUsd = stakeUsd(asset.available, asset.price)
  const canStake = asset.available > 0

  const stake = () => {
    if (busy || !canStake) return
    setBusy(true)
    window.setTimeout(() => setBusy(false), 1200)
  }

  return (
    <article className="bg-[#F6F7FA] rounded-2xl p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <StakeBadge asset={asset} size="sm" />
          <div className="min-w-0">
            <p className="text-[14px] font-bold text-neutral-900 tracking-tight truncate">
              {asset.name}
            </p>
            <p className="text-[11.5px] font-medium text-neutral-500 mt-0.5">
              {asset.network} · unlock {asset.unlock}
            </p>
          </div>
        </div>
        <span className="shrink-0 text-[12px] font-extrabold text-success bg-success/10 px-2 py-1 rounded-full tabular-nums">
          {asset.apy}% APY
        </span>
      </div>

      <div className="flex items-end justify-between mt-3 gap-3">
        <div>
          <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">
            Disponible
          </p>
          <p className="text-[13px] font-bold text-neutral-800 mt-0.5 tabular-nums">
            {formatUnits(asset.available)} {asset.symbol}
          </p>
          <p className="text-[11.5px] font-medium text-neutral-500 tabular-nums">
            ≈ {formatCurrency(availUsd)}
          </p>
        </div>
        <button
          type="button"
          onClick={stake}
          disabled={!canStake || busy}
          className="h-9 px-4 rounded-full bg-[#121316] text-white text-[12.5px] font-bold hover:bg-neutral-800 active:scale-95 transition disabled:opacity-35 disabled:pointer-events-none"
        >
          {busy ? 'Staking…' : canStake ? 'Hacer stake' : 'Sin saldo'}
        </button>
      </div>
    </article>
  )
}

export default function StakeOpportunities() {
  return (
    <section className="bg-white rounded-3xl p-5 analytics-card">
      <div className="flex items-start justify-between mb-3.5">
        <div>
          <h2 className="text-[17px] font-bold text-neutral-900 tracking-tight">
            Oportunidades
          </h2>
          <p className="text-[11.5px] font-medium text-neutral-500 mt-0.5">
            Cripto disponible · {formatCurrency(totalAvailableUsd)}
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {stakeAssets.map((asset) => (
          <OpportunityCard key={asset.id} asset={asset} />
        ))}
      </div>
    </section>
  )
}
