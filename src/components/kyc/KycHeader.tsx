import { BackIcon } from '../send/icons'

/**
 * Top bar for the KYC gate: an optional back control and a 3-segment progress
 * bar so each step advertises how far along onboarding is.
 */
export default function KycHeader({
  step,
  total,
  onBack,
}: {
  step: number
  total: number
  onBack?: () => void
}) {
  return (
    <div className="px-5 py-3 flex items-center gap-3">
      {onBack ? (
        <button
          aria-label="Volver"
          onClick={onBack}
          type="button"
          className="w-11 h-11 shrink-0 rounded-full bg-white flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 hover:bg-neutral-100 transition-colors active:scale-95"
        >
          <BackIcon className="w-5 h-5 text-neutral-800" />
        </button>
      ) : (
        <div className="w-11 h-11 shrink-0" />
      )}

      <div
        className="flex-1 flex items-center gap-1.5"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={step + 1}
        aria-label={`Paso ${step + 1} de ${total}`}
      >
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              i <= step ? 'bg-[#121316]' : 'bg-neutral-300/70'
            }`}
          />
        ))}
      </div>

      <div className="w-11 h-11 shrink-0" />
    </div>
  )
}
