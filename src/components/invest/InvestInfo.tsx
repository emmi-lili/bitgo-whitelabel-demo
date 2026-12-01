export default function InvestInfo() {
  return (
    <section className="bg-white rounded-3xl p-5 analytics-card">
      <h2 className="text-[17px] font-bold text-neutral-900 tracking-tight">Cómo funciona</h2>
      <ul className="mt-3 space-y-2.5">
        {[
          'Elige un plan según tu perfil de riesgo y monto mínimo.',
          'Tu aporte se reparte automáticamente entre las criptos de la cesta.',
          'Sigues el rendimiento en vivo y puedes aportar o retirar cuando quieras.',
        ].map((line) => (
          <li key={line} className="flex items-start gap-2.5">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
            <span className="text-[13px] font-medium text-neutral-600 leading-snug">{line}</span>
          </li>
        ))}
      </ul>
      <p className="text-[11.5px] font-medium text-neutral-400 mt-4">
        Demo BitGo · los rendimientos son ilustrativos y no garantizados
      </p>
    </section>
  )
}
