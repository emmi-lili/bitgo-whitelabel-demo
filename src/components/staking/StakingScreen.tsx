import Panel from '../Panel'
import StakingHeader from './StakingHeader'
import StakingSummary from './StakingSummary'
import ActiveStakes from './ActiveStakes'
import StakeOpportunities from './StakeOpportunities'
import StakingInfo from './StakingInfo'

export default function StakingScreen() {
  return (
    <Panel header={<StakingHeader />}>
      <main className="px-4 space-y-3.5 mt-1">
        <StakingSummary />
        <ActiveStakes />
        <StakeOpportunities />
        <StakingInfo />
      </main>
    </Panel>
  )
}
