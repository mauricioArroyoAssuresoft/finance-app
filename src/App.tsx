import { useState } from "react";
import type { Transaction } from "./types/finance";
import { TransactionForm } from "./components/TransactionForm";
import { RecentTransactionCard } from "./components/RecentTransactionCard";

export function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: "1",
      title: "Weekly supermarket run",
      amount: 64.5,
      type: "expense",
      category: "Groceries",
    },
  ]);

  function handleAddTransaction(tx: Transaction) {
    setTransactions((prev) => [tx, ...prev]);
  }

  return (
    <main className="mx-auto max-w-md space-y-4 p-6">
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