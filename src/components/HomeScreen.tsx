import type { Contact } from '../data/mock'
import Panel from './Panel'
import WalletHeader from './WalletHeader'
import BalanceHero from './BalanceHero'
import ActionButtons from './ActionButtons'
import ReferralBanner from './ReferralBanner'
import QuickSend from './QuickSend'
import Transactions from './Transactions'

export default function HomeScreen({
  onSend,
  onReceive,
  onBuy,
  onQuickSend,
  onQuickSendAdd,
}: {
  onSend: () => void
  onReceive: () => void
  onBuy: () => void
  onQuickSend: (contact: Contact) => void
  onQuickSendAdd: () => void
}) {
  return (
    <Panel header={<WalletHeader />}>
      <BalanceHero />
      <ActionButtons onSend={onSend} onReceive={onReceive} onBuy={onBuy} />
      <ReferralBanner />
      <QuickSend onSelectContact={onQuickSend} onAdd={onQuickSendAdd} />
      <Transactions />
    </Panel>
  )
}
