import AppShell from './components/AppShell'
import { TransactionsProvider } from './context/TransactionsContext'

export default function App() {
  return (
    <TransactionsProvider>
      <AppShell />
    </TransactionsProvider>
  )
}
