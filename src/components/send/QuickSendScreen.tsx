import { useState } from 'react'
import { assets, truncateAddress } from '../../data/send'
import type { SendAsset, Recipient } from '../../data/send'
import { useTransactions } from '../../context/TransactionsContext'
import Panel from '../Panel'
import SendNav from './SendNav'
import PrimaryButton from './PrimaryButton'
import AssetSelector from './AssetSelector'
import AddressField from './AddressField'
import AmountCard from './AmountCard'
import NetworkCard from './NetworkCard'
import ReviewSummary from './ReviewSummary'
import SuccessView from './SuccessView'
import { ArrowRightIcon } from './icons'

type Step = 'form' | 'review' | 'success'
const STEPS: Step[] = ['form', 'review', 'success']

function displayAddress(address: string, recipient: Recipient | null): string {
  if (recipient) return truncateAddress(recipient.address)
  const trimmed = address.trim()
  if (trimmed.length > 14) return truncateAddress(trimmed)
  return trimmed
}

export default function QuickSendScreen({
  onClose,
  initialRecipient = null,
}: {
  onClose: () => void
  initialRecipient?: Recipient | null
}) {
  const { addTransaction } = useTransactions()
  const [asset, setAsset] = useState<SendAsset>(assets[0])
  const [recipient, setRecipient] = useState<Recipient | null>(initialRecipient)
  const [address, setAddress] = useState(
    initialRecipient ? truncateAddress(initialRecipient.address) : '',
  )
  const [amountStr, setAmountStr] = useState('')
  const [step, setStep] = useState<Step>('form')
  const [sending, setSending] = useState(false)

  const amount = parseFloat(amountStr) || 0
  const hasAddress = address.trim().length > 0
  const canContinue = amount > 0 && hasAddress
  const index = STEPS.indexOf(step)

  const changeAddress = (value: string) => {
    setAddress(value)
    if (recipient && value !== truncateAddress(recipient.address)) {
      setRecipient(null)
    }
  }

  const clearRecipient = () => {
    setRecipient(null)
    setAddress('')
  }

  const confirm = () => {
    if (sending) return
    setSending(true)
    window.setTimeout(() => {
      addTransaction({
        title: recipient ? `Envío a ${recipient.name}` : `Envío ${asset.symbol}`,
        amount: Math.round(amount * 100) / 100,
        direction: 'out',
      })
      setSending(false)
      setStep('success')
    }, 1300)
  }

  const done = () => {
    onClose()
    window.setTimeout(() => {
      setStep('form')
      setAmountStr('')
      setSending(false)
    }, 500)
  }

  const reviewAddress = displayAddress(address, recipient)

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div
        className="flex h-full w-[300%] ease-[var(--screen-ease)]"
        style={{
          transform: `translateX(-${index * (100 / 3)}%)`,
          transitionProperty: 'transform',
          transitionDuration: 'var(--screen-dur)',
        }}
      >
        {/* Step 1 — Form */}
        <div className="w-1/3 h-full">
          <Panel
            header={<SendNav title="Envío rápido" onBack={onClose} showScan />}
            footer={
              <PrimaryButton onClick={() => setStep('review')} disabled={!canContinue}>
                Revisar envío
                <ArrowRightIcon className="w-4 h-4 -mr-1" />
              </PrimaryButton>
            }
          >
            <div className="px-5 space-y-4 pt-2">
              <AddressField
                address={address}
                recipient={recipient}
                onChange={changeAddress}
                onClearRecipient={clearRecipient}
              />
              <AssetSelector asset={asset} onSelect={setAsset} />
              <AmountCard asset={asset} value={amountStr} onChange={setAmountStr} />
              <NetworkCard asset={asset} />
            </div>
          </Panel>
        </div>

        {/* Step 2 — Review */}
        <div className="w-1/3 h-full">
          <Panel
            header={<SendNav title="Confirmar envío" onBack={() => setStep('form')} />}
            footer={
              <PrimaryButton onClick={confirm} loading={sending}>
                {sending ? 'Enviando…' : 'Confirmar y enviar'}
              </PrimaryButton>
            }
          >
            <ReviewSummary
              asset={asset}
              amount={amount}
              recipient={recipient}
              address={reviewAddress}
            />
          </Panel>
        </div>

        {/* Step 3 — Success */}
        <div className="w-1/3 h-full">
          <Panel header={<div className="pt-2" />} footer={<PrimaryButton onClick={done}>Listo</PrimaryButton>}>
            <SuccessView
              asset={asset}
              amount={amount}
              recipient={recipient}
              play={step === 'success'}
            />
          </Panel>
        </div>
      </div>
    </div>
  )
}
