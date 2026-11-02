import {
  estimatedYearlyRewards,
  formatCurrency,
  totalStakedUsd,
  weightedApy,
} from '../../data/staking'

export default function StakingSummary() {
  return (
    <section className="bg-[#0E0F12] text-white rounded-3xl p-5 shadow-lg relative overflow-hidden">
      <div className="absolute -top-10 -right-8 w-36 h-36 bg-success/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-6 w-28 h-28 bg-fuchsia-400/15 rounded-full blur-2xl pointer-events-none" />

      <p className="text-[13px] font-medium text-white/55 relative z-10">Cripto en staking</p>
      <div className="text-[32px] font-extrabold tracking-tight leading-none mt-1 tabular-nums relative z-10">
        {formatCurrency(totalStakedUsd)}
      </div>

      <div className="grid grid-cols-2 gap-3 mt-5 relative z-10">
        <div className="bg-white/10 rounded-2xl px-3.5 py-3 border border-white/10">
          <p className="text-[11px] font-medium text-white/50">APY promedio</p>
          <p className="text-[18px] font-extrabold text-success mt-0.5 tabular-nums">
            {weightedApy}%
          </p>
        </div>
        <div className="bg-white/10 rounded-2xl px-3.5 py-3 border border-white/10">
          <p className="text-[11px] font-medium text-white/50">Recompensas / año</p>
          <p className="text-[18px] font-extrabold text-white mt-0.5 tabular-nums">
            ≈ {formatCurrency(estimatedYearlyRewards)}
          </p>
        </div>
      </div>
    </section>
  )
}
