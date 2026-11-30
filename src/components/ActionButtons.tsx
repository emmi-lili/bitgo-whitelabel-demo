import { BuyIcon } from './icons'

export default function ActionButtons({ onBuy }: { onBuy: () => void }) {
  return (
    <section className="px-6 py-2">
      <button
        onClick={onBuy}
        className="w-full h-12 bg-[#121316] text-white rounded-full flex items-center justify-center space-x-2 shadow-sm hover:bg-neutral-800 active:scale-95 transition-all"
        type="button"
      >
        <BuyIcon className="w-4 h-4 fill-current" />
        <span className="text-[14px] font-semibold tracking-tight">Comprar</span>
      </button>
    </section>
  )
}
