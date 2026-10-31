import { useState } from 'react'
import { assets } from '../../data/send'
import type { SendAsset } from '../../data/send'
import { balance } from '../../data/mock'
import { useTransactions } from '../../context/TransactionsContext'
import Panel from '../Panel'
import SendNav from '../send/SendNav'
import PrimaryButton from '../send/PrimaryButton'
import AssetSelector from '../send/AssetSelector'
import BuyAmountCard from './BuyAmountCard'
import BuySuccessView from './BuySuccessView'

type Mode = 'buy' | 'sell'
type Step = 'form' | 'success'
const STEPS: Step[] = ['form', 'success']

export default function BuyScreen({ onClose }: { onClose: () => void }) {
  const { addTransaction } = useTransactions()
  const [mode, setMode] = useState<Mode>('buy')
  const [asset, setAsset] = useState<SendAsset>(assets[0])
  const [amountStr, setAmountStr] = useState('')
  const [step, setStep] = useState<Step>('form')
  const [processing, setProcessing] = useState(false)

  const amount = parseFloat(amountStr) || 0
  const cryptoAvailUsd = asset.avail * asset.price
  const maxBalance = mode === 'buy' ? balance : cryptoAvailUsd
  const insufficient = amount > maxBalance
  const canSubmit = amount > 0 && !insufficient
  const index = STEPS.indexOf(step)

  const switchMode = (next: Mode) => {
    setMode(next)
    setAmountStr('')
  }

  const confirm = () => {
    if (processing || !canSubmit) return
    setProcessing(true)
    window.setTimeout(() => {
      addTransaction({
        title: mode === 'buy' ? `Compra ${asset.symbol}` : `Venta ${asset.symbol}`,
        amount,
        direction: mode === 'buy' ? 'out' : 'in',
      })
      setProcessing(false)
      setStep('success')
    }, 1300)
  }

  const done = () => {
    onClose()
    window.setTimeout(() => {
      setStep('form')
      setAmountStr('')
      setProcessing(false)
    }, 500)
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div
        className="flex h-full w-[200%] ease-[var(--screen-ease)]"
        style={{
          transform: `translateX(-${index * 50}%)`,
          transitionProperty: 'transform',
          transitionDuration: 'var(--screen-dur)',
        }}
      >
        {/* Step 1 — Form */}
        <div className="w-1/2 h-full">
          <Panel
            header={<SendNav title={mode === 'buy' ? 'Comprar' : 'Vender'} onBack={onClose} />}
            footer={
              <PrimaryButton onClick={confirm} disabled={!canSubmit} loading={processing}>
                {processing ? 'Procesando…' : mode === 'buy' ? 'Comprar' : 'Vender'}
              </PrimaryButton>
            }
          >
            <div className="px-5 space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#E9ECF1] rounded-full">
                <button
                  type="button"
                  onClick={() => switchMode('buy')}
                  className={`py-2 rounded-full text-[13px] font-bold transition active:scale-[0.98] ${
                    mode === 'buy'
                      ? 'bg-white text-neutral-900 shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-800'
                  }`}
                >
                  Comprar
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('sell')}
                  className={`py-2 rounded-full text-[13px] font-bold transition active:scale-[0.98] ${
                    mode === 'sell'
                      ? 'bg-white text-neutral-900 shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-800'
                  }`}
                >
                  Vender
                </button>
              </div>
              <AssetSelector asset={asset} onSelect={setAsset} />
              <BuyAmountCard
                asset={asset}
                value={amountStr}
                onChange={setAmountStr}
                cashBalance={maxBalance}
                insufficient={insufficient}
                mode={mode}
              />
            </div>
          </Panel>
        </div>

        {/* Step 2 — Success */}
        <div className="w-1/2 h-full">
          <Panel header={<div className="pt-2" />} footer={<PrimaryButton onClick={done}>Listo</PrimaryButton>}>
            <BuySuccessView asset={asset} amount={amount} mode={mode} play={step === 'success'} />
          </Panel>
        </div>
      </div>
    </div>
  )
}
