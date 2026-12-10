import type { TransactionType } from "../types/finance";

interface AmountBadgeProps {
    amount: number;
    type: TransactionType;
}

export function AmountBadge({ amount, type }: AmountBadgeProps) {
    const color = type === "income" ? "text-emerald-600" : "text-rose-600";
    const prefix = type === "income" ? "+" : "-";
    return (
        <span className={`font-mono font-semibold ${color}`}>{prefix}${amount.toFixed(2)}</span>
    )
} 

