import { Card, CardHeader } from './Card';
import { AmountBadge } from './AmountBadge';
import type { BudgetSummary } from '../types/finance';

interface BudgetSummaryCardProps {
  summary: BudgetSummary;
}

export function BudgetSummaryCard({ summary }: BudgetSummaryCardProps) {
  const balanceType = summary.balance >= 0 ? 'income' : 'expense';

  return (
    <Card>
      <CardHeader title="balance overciew" subtitle={`Currency: ${summary.currency}`} />
      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span>income</span>
          <AmountBadge amount={summary.totalIncome} type="income" />
        </div>
        <div className="flex items-center justify-between">
          <span>expenses</span>
          <AmountBadge amount={summary.totalExpenses} type="expense" />
        </div>
        <div className="flex items-center justify-between border-t pt-2 font-semibold">
          <span>net balance</span>
          <AmountBadge amount={Math.abs(summary.balance)} type={balanceType} />
        </div>
      </div>
    </Card>
  );
}
