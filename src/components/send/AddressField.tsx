import { useState } from 'react'
import { truncateAddress } from '../../data/send'
import type { Recipient } from '../../data/send'

const SAMPLE_ADDRESS = '0x9aE4f2Cd71B0a83F5e6D4c2B1a0F9e8D7c6B5a40'

export default function AddressField({
  address,
  recipient,
  onChange,
  onClearRecipient,
}: {
  address: string
  recipient: Recipient | null
  onChange: (value: string) => void
  onClearRecipient: () => void
}) {
  const [failed, setFailed] = useState(false)

  return (
    <section className="bg-white rounded-3xl p-4 analytics-card border border-gray-100">
      <div className="flex items-center justify-between mb-2">
        <label
          className="block text-[12px] font-bold text-neutral-400 uppercase tracking-wider"
          htmlFor="quickSendAddress"
        >
          Dirección de destino
        </label>
        {recipient && (
          <button
            type="button"
            onClick={onClearRecipient}
            className="text-[11px] font-bold text-neutral-500 hover:text-neutral-800 active:scale-95 transition"
          >
            Cambiar
          </button>
        )}
      </div>

      {recipient ? (
        <div className="flex items-center gap-3 bg-[#F6F7FA] rounded-2xl p-3 mb-3">
          <div className="w-11 h-11 rounded-full overflow-hidden border border-gray-200 shrink-0">
            {failed ? (
              <div className="w-full h-full bg-neutral-200 flex items-center justify-center text-neutral-600 font-semibold">
                {recipient.name.charAt(0)}
              </div>
            ) : (
              <img
                alt={recipient.name}
                src={recipient.avatar}
                onError={() => setFailed(true)}
                className={`w-full h-full rounded-full object-cover object-center${recipient.avatarClass ? ` ${recipient.avatarClass}` : ''}`}
              />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-[15px] font-bold text-neutral-900 tracking-tight truncate">
              {recipient.name}
            </p>
            <p className="text-[12px] font-medium text-neutral-500 font-mono mt-0.5 truncate">
              {truncateAddress(recipient.address)}
            </p>
          </div>
        </div>
      ) : null}

      <div className="relative flex items-center">
        <input
          id="quickSendAddress"
          type="text"
          value={address}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0x… o dirección de wallet"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          className="w-full bg-[#F6F7FA] text-neutral-900 font-medium text-[13.5px] font-mono rounded-2xl py-3.5 pl-3.5 pr-20 border border-transparent focus:border-neutral-400 focus:bg-white focus:outline-none transition"
        />
        <button
          type="button"
          onClick={() => onChange(SAMPLE_ADDRESS)}
          className="absolute right-2 bg-white hover:bg-neutral-100 text-neutral-800 text-[11px] font-bold px-2.5 py-1.5 rounded-xl border border-gray-200/80 active:scale-95 transition"
        >
          PEGAR
        </button>
      </div>

      <p className="text-[11.5px] text-neutral-400 font-medium mt-2.5 px-0.5">
        Puedes enviar cualquier cripto a la dirección que elijas
      </p>
    </section>
  )
}
