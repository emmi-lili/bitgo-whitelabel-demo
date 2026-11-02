/**
 * Root header for the Staking tab — same weight as Home / Analytics titles.
 */
export default function StakingHeader() {
  return (
    <header className="px-6 pt-5 pb-2 flex items-center justify-between">
      <h1 className="text-[28px] font-bold tracking-tight text-neutral-900">Staking</h1>
      <span className="text-[12px] font-semibold text-neutral-500 bg-white/70 border border-neutral-200/70 rounded-full px-3 py-1">
        BitGo
      </span>
    </header>
  )
}
