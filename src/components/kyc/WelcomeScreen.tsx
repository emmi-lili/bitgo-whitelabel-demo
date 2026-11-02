import { ShieldCheckIcon } from './icons'
import { CheckIcon } from '../send/icons'

/**
 * Shown once KYC verification succeeds: a celebratory hand-off into the demo.
 * Greets the just-verified user and badges the event before the wallet opens.
 */
export default function WelcomeScreen({ firstName, play }: { firstName: string; play: boolean }) {
  const name = firstName.trim()

  return (
    <div className="flex flex-col items-center text-center px-7 pt-20">
      <div
        className={`w-24 h-24 rounded-full bg-success/10 flex items-center justify-center mb-7 ${
          play ? 'success-pop' : ''
        }`}
      >
        <div className="w-16 h-16 rounded-full bg-success flex items-center justify-center shadow-lg shadow-success/30">
          <CheckIcon className="w-8 h-8 text-white" />
        </div>
      </div>

      <p className="text-[14px] font-semibold text-success">
        {name ? `Identidad verificada, ${name}` : 'Identidad verificada'}
      </p>

      <h1 className="text-[30px] leading-[1.1] font-extrabold text-neutral-900 tracking-tight mt-3">
        Bienvenido a la Demo
      </h1>

      <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121316] text-white shadow-lg shadow-neutral-900/15">
        <ShieldCheckIcon className="w-4 h-4" />
        <span className="text-[13px] font-bold tracking-tight">FELABAN 2026</span>
      </div>

      <p className="text-[14px] text-neutral-500 mt-6 max-w-[17rem]">
        Tu billetera está lista. Explora envíos, staking y analítica en esta demostración.
      </p>
    </div>
  )
}
