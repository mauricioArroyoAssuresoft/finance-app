import { Card, CardHeader } from "./Card";
import { AmountBadge } from "./AmountBadge";
import type { Transaction } from "../types/finance";

interface RecentTransactionCardProps {
  transaction: Transaction;
}

export function RecentTransactionCard({ transaction }: RecentTransactionCardProps) {
  return (
    <Card>
      <CardHeader title="Groceries" subtitle="Dec 10 • Debit Card" />
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-700">Weekly supermarket run</span>
        <AmountBadge amount={64.5} type="expense" />
      </div>
    </Card>
  );
}