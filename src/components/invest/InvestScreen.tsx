import Panel from '../Panel'
import InvestHeader from './InvestHeader'
import InvestSummary from './InvestSummary'
import ActivePositions from './ActivePositions'
import InvestPlans from './InvestPlans'
import InvestInfo from './InvestInfo'

export default function InvestScreen() {
  return (
    <Panel header={<InvestHeader />}>
      <main className="px-4 space-y-3.5 mt-1">
        <InvestSummary />
        <ActivePositions />
        <InvestPlans />
        <InvestInfo />
      </main>
    </Panel>
  )
}
