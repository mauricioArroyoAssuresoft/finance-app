import { RecentTransactionCard } from "./components/RecentTransactionCard";
import { TransactionForm } from "./components/TransactionForm";

export function App() {
  return (
    <main className="mx-auto max-w-md p-6">
      <RecentTransactionCard />
      <TransactionForm onAddTransaction={(transaction) => {
        console.log("New transaction added:", transaction);
      }} />
    </main>
  );
}

export default App;