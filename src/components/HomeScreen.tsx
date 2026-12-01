import Panel from './Panel'
import WalletHeader from './WalletHeader'
import BalanceHero from './BalanceHero'
import ActionButtons from './ActionButtons'
import ReferralBanner from './ReferralBanner'
import Transactions from './Transactions'

export default function HomeScreen({ onBuy }: { onBuy: () => void }) {
  return (
    <Panel header={<WalletHeader />}>
      <BalanceHero />
      <ActionButtons onBuy={onBuy} />
      <ReferralBanner />
      <Transactions />
    </Panel>
  )
}
