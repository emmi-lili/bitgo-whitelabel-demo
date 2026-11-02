import { useState } from 'react'
import type { Screen } from '../navigation'
import type { Contact } from '../data/mock'
import { recipients } from '../data/send'
import type { Recipient } from '../data/send'
import TabBar from './TabBar'
import HomeScreen from './HomeScreen'
import StakingScreen from './staking/StakingScreen'
import AnalyticsScreen from './analytics/AnalyticsScreen'
import SendScreen from './send/SendScreen'
import QuickSendScreen from './send/QuickSendScreen'
import ReceiveScreen from './receive/ReceiveScreen'
import BuyScreen from './buy/BuyScreen'
import KycFlow from './kyc/KycFlow'

/** Horizontal position of each tab panel on the shared track. */
const TRACK_INDEX = { home: 0, staking: 1, analytics: 2 } as const
type Tab = keyof typeof TRACK_INDEX
const PANEL_PCT = 100 / 3

/**
 * The whole app is one surface. A single device frame holds a persistent tab
 * bar/home indicator; Home, Staking and Analytics are always mounted on one
 * track that slides via transform; Send slides in over everything. Because
 * nothing remounts, every transition glides.
 */
export default function AppShell() {
  const [tab, setTab] = useState<Tab>('home')
  const [sendOpen, setSendOpen] = useState(false)
  const [quickSendOpen, setQuickSendOpen] = useState(false)
  const [quickRecipient, setQuickRecipient] = useState<Recipient | null>(null)
  const [quickSession, setQuickSession] = useState(0)
  const [receiveOpen, setReceiveOpen] = useState(false)
  const [buyOpen, setBuyOpen] = useState(false)
  const [kycDone, setKycDone] = useState(false)
  const [session, setSession] = useState(0)

  const logout = () => {
    setSendOpen(false)
    setQuickSendOpen(false)
    setReceiveOpen(false)
    setBuyOpen(false)
    setTab('home')
    setKycDone(false)
    // Bump the key so the KYC gate remounts from a clean slate.
    setSession((n) => n + 1)
  }

  const openQuickSend = (recipient: Recipient | null = null) => {
    setQuickRecipient(recipient)
    setQuickSession((n) => n + 1)
    setQuickSendOpen(true)
  }

  const openQuickSendFromContact = (contact: Contact) => {
    const match = recipients.find((r) => r.id === contact.id) ?? null
    openQuickSend(match)
  }

  const navigate = (screen: Screen) => {
    if (screen === 'send') {
      setSendOpen(true)
      return
    }
    if (screen === 'receive') {
      setReceiveOpen(true)
      return
    }
    if (screen === 'buy') {
      setBuyOpen(true)
      return
    }
    setSendOpen(false)
    setQuickSendOpen(false)
    setReceiveOpen(false)
    setBuyOpen(false)
    if (screen in TRACK_INDEX) setTab(screen as Tab)
  }

  return (
    <div className="app-page-bg font-sans antialiased text-[#121214] min-h-[100dvh] md:flex md:justify-center md:items-center md:py-6 select-none">
      {/* Device frame (rendered once) */}
      <div className="relative w-full h-[100dvh] md:w-[400px] md:h-[840px] md:max-h-[calc(100dvh_-_3rem)] bg-[#F4F5F8] overflow-hidden flex flex-col md:rounded-[48px] md:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] md:border-[8px] md:border-[#1E1E1E]">
        {/* Ambient glow (shared) */}
        <div className="absolute -top-24 -left-20 w-72 h-72 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-24 -right-20 w-72 h-72 bg-fuchsia-100/50 rounded-full blur-3xl pointer-events-none" />

        {/* Sliding track: Home + Staking + Analytics, always mounted */}
        <div className="relative flex-1 overflow-hidden">
          <div
            className="flex h-full w-[300%] ease-[var(--screen-ease)]"
            style={{
              transform: `translateX(-${TRACK_INDEX[tab] * PANEL_PCT}%)`,
              transitionProperty: 'transform',
              transitionDuration: 'var(--screen-dur)',
            }}
          >
            <div className="w-1/3 h-full">
              <HomeScreen
                onSend={() => setSendOpen(true)}
                onReceive={() => setReceiveOpen(true)}
                onBuy={() => setBuyOpen(true)}
                onQuickSend={openQuickSendFromContact}
                onQuickSendAdd={() => openQuickSend(null)}
              />
            </div>
            <div className="w-1/3 h-full">
              <StakingScreen />
            </div>
            <div className="w-1/3 h-full">
              <AnalyticsScreen />
            </div>
          </div>
        </div>

        {/* Persistent tab bar + home indicator */}
        <TabBar active={tab} onNavigate={navigate} onLogout={logout} />
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-neutral-400/70 rounded-full z-50 pointer-events-none" />

        {/* Send: slides over everything */}
        <div
          className={`absolute inset-0 z-[60] bg-[#F4F5F8] overflow-hidden ease-[var(--screen-ease)] ${
            sendOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
          }`}
          style={{ transitionProperty: 'transform', transitionDuration: 'var(--screen-dur)' }}
          aria-hidden={!sendOpen}
        >
          <div className="absolute -top-24 -left-20 w-72 h-72 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -top-24 -right-20 w-72 h-72 bg-fuchsia-100/50 rounded-full blur-3xl pointer-events-none" />
          <SendScreen onClose={() => setSendOpen(false)} />
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-neutral-400/70 rounded-full z-50 pointer-events-none" />
        </div>

        {/* Quick Send: slides over everything */}
        <div
          className={`absolute inset-0 z-[60] bg-[#F4F5F8] overflow-hidden ease-[var(--screen-ease)] ${
            quickSendOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
          }`}
          style={{ transitionProperty: 'transform', transitionDuration: 'var(--screen-dur)' }}
          aria-hidden={!quickSendOpen}
        >
          <div className="absolute -top-24 -left-20 w-72 h-72 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -top-24 -right-20 w-72 h-72 bg-fuchsia-100/50 rounded-full blur-3xl pointer-events-none" />
          <QuickSendScreen
            key={quickSession}
            initialRecipient={quickRecipient}
            onClose={() => setQuickSendOpen(false)}
          />
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-neutral-400/70 rounded-full z-50 pointer-events-none" />
        </div>

        {/* Receive: slides over everything */}
        <div
          className={`absolute inset-0 z-[60] bg-[#F4F5F8] overflow-hidden ease-[var(--screen-ease)] ${
            receiveOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
          }`}
          style={{ transitionProperty: 'transform', transitionDuration: 'var(--screen-dur)' }}
          aria-hidden={!receiveOpen}
        >
          <div className="absolute -top-24 -left-20 w-72 h-72 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -top-24 -right-20 w-72 h-72 bg-fuchsia-100/50 rounded-full blur-3xl pointer-events-none" />
          <ReceiveScreen onClose={() => setReceiveOpen(false)} />
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-neutral-400/70 rounded-full z-50 pointer-events-none" />
        </div>

        {/* Buy: slides over everything */}
        <div
          className={`absolute inset-0 z-[60] bg-[#F4F5F8] overflow-hidden ease-[var(--screen-ease)] ${
            buyOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
          }`}
          style={{ transitionProperty: 'transform', transitionDuration: 'var(--screen-dur)' }}
          aria-hidden={!buyOpen}
        >
          <div className="absolute -top-24 -left-20 w-72 h-72 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -top-24 -right-20 w-72 h-72 bg-fuchsia-100/50 rounded-full blur-3xl pointer-events-none" />
          <BuyScreen onClose={() => setBuyOpen(false)} />
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-neutral-400/70 rounded-full z-50 pointer-events-none" />
        </div>

        {/* KYC gate: sits above everything on entry, slides down to reveal the wallet */}
        <div
          className={`absolute inset-0 z-[80] bg-[#F4F5F8] overflow-hidden ease-[var(--screen-ease)] ${
            kycDone ? 'translate-y-full pointer-events-none' : 'translate-y-0'
          }`}
          style={{ transitionProperty: 'transform', transitionDuration: 'var(--screen-dur)' }}
          aria-hidden={kycDone}
        >
          <div className="absolute -top-24 -left-20 w-72 h-72 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -top-24 -right-20 w-72 h-72 bg-fuchsia-100/50 rounded-full blur-3xl pointer-events-none" />
          <KycFlow key={session} onComplete={() => setKycDone(true)} />
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-neutral-400/70 rounded-full z-50 pointer-events-none" />
        </div>
      </div>
    </div>
  )
}
