import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { transactions as initialTransactions, type Transaction } from '../data/mock'

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'] as const

export function formatTxDate(date = new Date()): string {
  const day = date.getDate()
  const hh = String(date.getHours()).padStart(2, '0')
  const mm = String(date.getMinutes()).padStart(2, '0')
  return `${day} ${MONTHS[date.getMonth()]}, ${hh}:${mm}`
}

interface TransactionsContextValue {
  transactions: Transaction[]
  addTransaction: (tx: Omit<Transaction, 'id' | 'date'> & { date?: string }) => void
}

const TransactionsContext = createContext<TransactionsContextValue | null>(null)

export function TransactionsProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions)

  const addTransaction = useCallback((tx: Omit<Transaction, 'id' | 'date'> & { date?: string }) => {
    const entry: Transaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: tx.date ?? formatTxDate(),
      title: tx.title,
      amount: tx.amount,
      direction: tx.direction,
    }
    setTransactions((prev) => [entry, ...prev])
  }, [])

  return (
    <TransactionsContext.Provider value={{ transactions, addTransaction }}>
      {children}
    </TransactionsContext.Provider>
  )
}

export function useTransactions(): TransactionsContextValue {
  const ctx = useContext(TransactionsContext)
  if (!ctx) throw new Error('useTransactions must be used within TransactionsProvider')
  return ctx
}
