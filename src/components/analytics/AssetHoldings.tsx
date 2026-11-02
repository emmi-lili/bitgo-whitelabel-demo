import { useEffect, useState } from 'react'
import { assets, assetUsd, formatCurrency, portfolioTotal } from '../../data/analytics'
import CardMenu from './CardMenu'

type SortMode = 'default' | 'high' | 'low'

const MAX_PERCENT = Math.max(...assets.map((a) => a.percent))

export default function AssetHoldings() {
  const [sort, setSort] = useState<SortMode>('default')
  const [shown, setShown] = useState(false)

  useEffect(() => setShown(true), [])

  const ordered = [...assets]
  if (sort === 'high') ordered.sort((a, b) => b.percent - a.percent)
  if (sort === 'low') ordered.sort((a, b) => a.percent - b.percent)

  return (
    <section className="bg-white rounded-3xl p-5 analytics-card">
      <div className="flex justify-between items-start mb-1">
        <div>
          <h2 className="text-[17px] font-bold text-neutral-900 tracking-tight">
            Invertido en dólares
          </h2>
          <p className="text-[11.5px] font-medium text-neutral-500 mt-0.5">
            Según el % de la cartera · {formatCurrency(portfolioTotal)}
          </p>
        </div>
        <CardMenu
          options={[
            { label: 'Orden predeterminado', onSelect: () => setSort('default'), active: sort === 'default' },
            { label: 'Mayor primero', onSelect: () => setSort('high'), active: sort === 'high' },
            { label: 'Menor primero', onSelect: () => setSort('low'), active: sort === 'low' },
          ]}
        />
      </div>

      <div className="mt-3.5 space-y-3.5">
        {ordered.map((asset) => {
          const usd = assetUsd(asset.percent)
          return (
            <div key={asset.id} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center space-x-2 min-w-0">
                  <div
                    className={`w-5 h-5 rounded-full text-white flex items-center justify-center font-bold shrink-0 ${asset.badgeClass} ${asset.glyphClass ?? 'text-[10px]'}`}
                  >
                    {asset.glyph}
                  </div>
                  <span className="text-[13px] font-semibold text-neutral-800 truncate">
                    {asset.name}
                  </span>
                  <span className="text-[11px] font-semibold text-neutral-400 shrink-0">
                    {asset.percent}%
                  </span>
                </div>
                <span className="text-[14px] font-bold text-neutral-900 tabular-nums shrink-0">
                  {formatCurrency(usd)}
                </span>
              </div>
              <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-[width] duration-700 ease-out ${asset.badgeClass}`}
                  style={{ width: shown ? `${(asset.percent / MAX_PERCENT) * 100}%` : '0%' }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
