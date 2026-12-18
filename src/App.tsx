import { useState } from 'react';
import type { BudgetSummary, Transaction } from './types/finance';
import { TransactionForm } from './components/TransactionForm';
import { RecentTransactionCard } from './components/RecentTransactionCard';
import { BudgetSummaryCard } from './components/BudgetSummaryCard';

export function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      title: 'Weekly supermarket run',
      amount: 64.5,
      type: 'expense',
      category: 'Groceries',
      date: '2026-12-10',
    },
  ]);

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const summary: BudgetSummary = {
    totalIncome,
    totalExpenses,
    balance: totalIncome - totalExpenses,
    currency: 'USD',
  };

  function handleAddTransaction(tx: Transaction) {
    setTransactions((prev) => [tx, ...prev]);
  }

  return (
    <main className="mx-auto max-w-md space-y-4 p-6">
      <BudgetSummaryCard summary={summary} />
      <TransactionForm onAddTransaction={handleAddTransaction} />
      <div className="space-y-3">
        {transactions.map((tx) => (
          <RecentTransactionCard key={tx.id} transaction={tx} />
        ))}
      </div>
    </main>
  );
}

export default App;
