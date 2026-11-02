import { UserIcon } from './icons'

/** Step 1 — legal name capture. */
export default function NameStep({
  firstName,
  lastName,
  onFirstName,
  onLastName,
}: {
  firstName: string
  lastName: string
  onFirstName: (v: string) => void
  onLastName: (v: string) => void
}) {
  return (
    <div className="px-6 pt-2">
      <div className="w-14 h-14 rounded-2xl bg-white card-shadow flex items-center justify-center mb-5">
        <UserIcon className="w-7 h-7 text-[#121316]" />
      </div>

      <h1 className="text-[26px] leading-tight font-extrabold text-neutral-900 tracking-tight">
        ¿Cómo te llamas?
      </h1>
      <p className="text-[14px] text-neutral-500 mt-2">
        Usa tu nombre legal tal como aparece en tu documento de identidad.
      </p>

      <div className="mt-7 space-y-3">
        <label className="block">
          <span className="text-[12px] font-semibold text-neutral-500 ml-1">Nombre</span>
          <input
            type="text"
            value={firstName}
            onChange={(e) => onFirstName(e.target.value)}
            placeholder="Emma"
            autoComplete="given-name"
            className="mt-1.5 w-full rounded-2xl border-0 bg-white px-4 py-4 text-[17px] font-semibold text-neutral-900 placeholder:text-neutral-300 card-shadow focus:ring-2 focus:ring-[#121316]/15"
          />
        </label>

        <label className="block">
          <span className="text-[12px] font-semibold text-neutral-500 ml-1">Apellido</span>
          <input
            type="text"
            value={lastName}
            onChange={(e) => onLastName(e.target.value)}
            placeholder="García"
            autoComplete="family-name"
            className="mt-1.5 w-full rounded-2xl border-0 bg-white px-4 py-4 text-[17px] font-semibold text-neutral-900 placeholder:text-neutral-300 card-shadow focus:ring-2 focus:ring-[#121316]/15"
          />
        </label>
      </div>
    </div>
  )
}
