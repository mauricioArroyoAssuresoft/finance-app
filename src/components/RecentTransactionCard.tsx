import { Card, CardHeader } from './Card';
import { AmountBadge } from './AmountBadge';
import type { Transaction } from '../types/finance';

interface RecentTransactionCardProps {
  transaction: Transaction;
}

export function RecentTransactionCard({ transaction }: RecentTransactionCardProps) {
  return (
    <Card>
      <CardHeader title={transaction.category} subtitle={transaction.type} />
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-700">{transaction.title}</span>
        <AmountBadge amount={transaction.amount} type={transaction.type} />
      </div>
    </Card>
  );
}
