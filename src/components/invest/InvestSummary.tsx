import {
  blendedApr,
  formatCurrency,
  formatPct,
  projectedYearly,
  totalGain,
  totalGainPct,
  totalValue,
} from '../../data/invest'

export default function InvestSummary() {
  const positive = totalGain >= 0

  return (
    <section className="bg-[#0E0F12] text-white rounded-3xl p-5 shadow-lg relative overflow-hidden">
      <div className="absolute -top-10 -right-8 w-36 h-36 bg-success/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-6 w-28 h-28 bg-indigo-400/15 rounded-full blur-2xl pointer-events-none" />

      <p className="text-[13px] font-medium text-white/55 relative z-10">Portafolio invertido</p>
      <div className="text-[32px] font-extrabold tracking-tight leading-none mt-1 tabular-nums relative z-10">
        {formatCurrency(totalValue)}
      </div>
      <p
        className={`text-[13px] font-bold mt-1.5 tabular-nums relative z-10 ${
          positive ? 'text-success' : 'text-rose-400'
        }`}
      >
        {positive ? '▲' : '▼'} {formatCurrency(Math.abs(totalGain))} ({formatPct(totalGainPct)})
      </p>

      <div className="grid grid-cols-2 gap-3 mt-5 relative z-10">
        <div className="bg-white/10 rounded-2xl px-3.5 py-3 border border-white/10">
          <p className="text-[11px] font-medium text-white/50">Rendimiento est.</p>
          <p className="text-[18px] font-extrabold text-success mt-0.5 tabular-nums">{blendedApr}%</p>
        </div>
        <div className="bg-white/10 rounded-2xl px-3.5 py-3 border border-white/10">
          <p className="text-[11px] font-medium text-white/50">Proyección / año</p>
          <p className="text-[18px] font-extrabold text-white mt-0.5 tabular-nums">
            ≈ {formatCurrency(projectedYearly)}
          </p>
        </div>
      </div>
    </section>
  )
}
