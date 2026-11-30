import { useState } from 'react'
import {
  formatCurrency,
  investPlans,
  riskClass,
  type InvestPlan,
} from '../../data/invest'
import AllocBadge from './AllocBadge'

function PlanCard({ plan }: { plan: InvestPlan }) {
  const [busy, setBusy] = useState(false)
  const invested = plan.invested > 0

  const invest = () => {
    if (busy) return
    setBusy(true)
    window.setTimeout(() => setBusy(false), 1200)
  }

  return (
    <article className="bg-[#F6F7FA] rounded-2xl p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex -space-x-2 shrink-0">
            {plan.allocation.slice(0, 3).map((a) => (
              <AllocBadge key={a.symbol} asset={a} size="sm" />
            ))}
          </div>
          <div className="min-w-0">
            <p className="text-[14px] font-bold text-neutral-900 tracking-tight truncate">
              {plan.name}
            </p>
            <p className="text-[11.5px] font-medium text-neutral-500 mt-0.5 truncate">
              {plan.blurb}
            </p>
          </div>
        </div>
        <span className="shrink-0 text-[12px] font-extrabold text-success bg-success/10 px-2 py-1 rounded-full tabular-nums">
          {plan.apr}% anual
        </span>
      </div>

      <div className="flex items-end justify-between mt-3 gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${riskClass[plan.risk]}`}
          >
            Riesgo {plan.risk}
          </span>
          <span className="text-[11.5px] font-medium text-neutral-500">
            Desde {formatCurrency(plan.min)}
          </span>
        </div>
        <button
          type="button"
          onClick={invest}
          disabled={busy}
          className="h-9 px-4 rounded-full bg-[#121316] text-white text-[12.5px] font-bold hover:bg-neutral-800 active:scale-95 transition disabled:opacity-35 disabled:pointer-events-none"
        >
          {busy ? 'Invirtiendo…' : invested ? 'Aportar más' : 'Invertir'}
        </button>
      </div>
    </article>
  )
}

export default function InvestPlans() {
  return (
    <section className="bg-white rounded-3xl p-5 analytics-card">
      <div className="flex items-start justify-between mb-3.5">
        <div>
          <h2 className="text-[17px] font-bold text-neutral-900 tracking-tight">
            Planes de inversión
          </h2>
          <p className="text-[11.5px] font-medium text-neutral-500 mt-0.5">
            Cestas cripto gestionadas · {investPlans.length} disponibles
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {investPlans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
    </section>
  )
}
