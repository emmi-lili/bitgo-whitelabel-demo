import type { Allocation } from '../../data/invest'

/** Small circular asset mark used inside plan cards / allocation stacks. */
export default function AllocBadge({ asset, size = 'md' }: { asset: Allocation; size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'w-6 h-6' : 'w-8 h-8'

  if (asset.logo) {
    return (
      <div className={`${box} rounded-full overflow-hidden shrink-0 bg-black flex items-center justify-center ring-2 ring-white`}>
        <img src={asset.logo} alt={asset.symbol} className="w-full h-full object-cover" />
      </div>
    )
  }

  return (
    <div
      className={`${box} rounded-full text-white flex items-center justify-center font-bold shrink-0 ring-2 ring-white ${
        asset.badgeClass ?? 'bg-neutral-800'
      } ${size === 'sm' ? 'text-[10px]' : 'text-[12px]'}`}
    >
      {asset.glyph}
    </div>
  )
}
