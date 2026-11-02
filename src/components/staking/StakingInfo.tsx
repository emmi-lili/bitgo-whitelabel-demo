export default function StakingInfo() {
  return (
    <section className="bg-white rounded-3xl p-5 analytics-card">
      <h2 className="text-[17px] font-bold text-neutral-900 tracking-tight">Cómo funciona</h2>
      <ul className="mt-3 space-y-2.5">
        {[
          'Elige un activo y haz stake con tu saldo disponible.',
          'Ganas recompensas según el APY mientras permanece bloqueado.',
          'Puedes deshacer el stake; el unlock depende de cada red.',
        ].map((line) => (
          <li key={line} className="flex items-start gap-2.5">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
            <span className="text-[13px] font-medium text-neutral-600 leading-snug">{line}</span>
          </li>
        ))}
      </ul>
      <p className="text-[11.5px] font-medium text-neutral-400 mt-4">
        Demo BitGo · las recompensas son ilustrativas
      </p>
    </section>
  )
}
