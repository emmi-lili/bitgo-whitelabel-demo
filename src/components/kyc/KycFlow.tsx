import { useState } from 'react'
import Panel from '../Panel'
import PrimaryButton from '../send/PrimaryButton'
import { ArrowRightIcon } from '../send/icons'
import { ShieldCheckIcon } from './icons'
import KycHeader from './KycHeader'
import NameStep from './NameStep'
import DocumentStep from './DocumentStep'
import type { DocType } from './DocumentStep'
import SelfieStep from './SelfieStep'
import WelcomeScreen from './WelcomeScreen'

const TOTAL = 3

/**
 * Three-step identity gate shown before the wallet: legal name, an ID / driver's
 * license photo, and a selfie. Mirrors the Send/Buy flows — one sliding track of
 * steps driven by a transform so nothing remounts between them. Calls onComplete
 * once the mock verification finishes so the gate can slide away.
 */
export default function KycFlow({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [docType, setDocType] = useState<DocType>('id')
  const [docImage, setDocImage] = useState<string | null>(null)
  const [selfie, setSelfie] = useState<string | null>(null)
  const [verifying, setVerifying] = useState(false)
  const [welcome, setWelcome] = useState(false)

  const canName = firstName.trim().length > 0 && lastName.trim().length > 0

  const next = () => setStep((s) => Math.min(s + 1, TOTAL - 1))
  const back = () => setStep((s) => Math.max(s - 1, 0))

  const finish = () => {
    if (verifying) return
    setVerifying(true)
    // Simulate a brief verification, then celebrate before handing off.
    window.setTimeout(() => {
      setVerifying(false)
      setWelcome(true)
    }, 1400)
  }

  if (welcome) {
    return (
      <Panel
        header={<div className="pt-2" />}
        footer={<PrimaryButton onClick={onComplete}>Entrar a la billetera</PrimaryButton>}
      >
        <WelcomeScreen firstName={firstName} play={welcome} />
      </Panel>
    )
  }

  const footer =
    step === 0 ? (
      <PrimaryButton onClick={next} disabled={!canName}>
        Continuar
        <ArrowRightIcon className="w-4 h-4 -mr-1" />
      </PrimaryButton>
    ) : step === 1 ? (
      <PrimaryButton onClick={next} disabled={!docImage}>
        Continuar
        <ArrowRightIcon className="w-4 h-4 -mr-1" />
      </PrimaryButton>
    ) : (
      <PrimaryButton onClick={finish} disabled={!selfie} loading={verifying}>
        {verifying ? 'Verificando…' : 'Finalizar verificación'}
      </PrimaryButton>
    )

  return (
    <Panel
      header={<KycHeader step={step} total={TOTAL} onBack={step > 0 && !verifying ? back : undefined} />}
      footer={footer}
    >
      {/* Brand line so the gate reads as app onboarding, not a form */}
      <div className="px-6 pt-1 pb-4 flex items-center gap-2 text-neutral-400">
        <ShieldCheckIcon className="w-4 h-4" />
        <span className="text-[12px] font-semibold tracking-tight">Verificación de identidad</span>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex w-[300%] ease-[var(--screen-ease)]"
          style={{
            transform: `translateX(-${step * (100 / 3)}%)`,
            transitionProperty: 'transform',
            transitionDuration: 'var(--screen-dur)',
          }}
        >
          <div className="w-1/3">
            <NameStep
              firstName={firstName}
              lastName={lastName}
              onFirstName={setFirstName}
              onLastName={setLastName}
            />
          </div>
          <div className="w-1/3">
            <DocumentStep
              docType={docType}
              image={docImage}
              onDocType={setDocType}
              onImage={setDocImage}
            />
          </div>
          <div className="w-1/3">
            <SelfieStep image={selfie} active={step === 2} onImage={setSelfie} />
          </div>
        </div>
      </div>
    </Panel>
  )
}
