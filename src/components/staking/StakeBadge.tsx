import type { StakeAsset } from '../../data/staking'

export default function StakeBadge({
  asset,
  size = 'md',
}: {
  asset: StakeAsset
  size?: 'sm' | 'md'
}) {
  const box = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10'
  const text = size === 'sm' ? 'text-[13px]' : 'text-[14px]'

  if (asset.logo) {
    return (
      <div
        className={`${box} rounded-full overflow-hidden shrink-0 bg-black flex items-center justify-center`}
      >
        <img
          src={asset.logo}
          alt={asset.name}
          className={asset.logoClass ?? 'w-[70%] h-[70%] object-contain'}
        />
      </div>
    )
  }

  return (
    <div
      className={`${box} rounded-full text-white flex items-center justify-center font-bold shrink-0 ${asset.badgeClass} ${asset.glyphClass ?? text}`}
    >
      {asset.glyph}
    </div>
  )
}
