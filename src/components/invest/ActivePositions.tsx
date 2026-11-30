import {
  activePlans,
  formatCurrency,
  formatPct,
  planGain,
  planGainPct,
  type InvestPlan,
} from '../../data/invest'
import AllocBadge from './AllocBadge'

function PositionRow({ plan }: { plan: InvestPlan }) {
  const gain = planGain(plan)
  const positive = gain >= 0

  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex -space-x-2 shrink-0">
          {plan.allocation.slice(0, 3).map((a) => (
            <AllocBadge key={a.symbol} asset={a} size="sm" />
          ))}
        </div>
        <div className="min-w-0">
          <p className="text-[14px] font-bold text-neutral-900 tracking-tight truncate">
            {plan.name}
          </p>
          <p className="text-[12px] font-medium text-neutral-500 mt-0.5">
            Aportado {formatCurrency(plan.invested)}
          </p>
        </div>
      </div>
      <div className="text-right shrink-0">
        <p className="text-[14px] font-bold text-neutral-900 tabular-nums">
          {formatCurrency(plan.value)}
        </p>
        <p
          className={`text-[11.5px] font-bold mt-0.5 tabular-nums ${
            positive ? 'text-success' : 'text-rose-500'
          }`}
        >
          {formatPct(planGainPct(plan))}
        </p>
      </div>
    </div>
  )
}

export default function ActivePositions() {
  if (activePlans.length === 0) return null

  return (
    <section className="bg-white rounded-3xl p-5 analytics-card">
      <div className="mb-1">
        <h2 className="text-[17px] font-bold text-neutral-900 tracking-tight">Mis inversiones</h2>
        <p className="text-[11.5px] font-medium text-neutral-500 mt-0.5">
          Planes activos en tu portafolio
        </p>
      </div>
      <div className="divide-y divide-gray-100">
        {activePlans.map((plan) => (
          <PositionRow key={plan.id} plan={plan} />
        ))}
      </div>
    </section>
  )
}
