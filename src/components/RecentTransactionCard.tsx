import { Card, CardHeader } from "./Card";
import { AmountBadge } from "./AmountBadge";

export function RecentTransactionCard() {
    return (
        <Card>
            <CardHeader title="Groceries" subtitle="Dec 10 - Debut Card" />
            <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Weekly supermarket run</span>
                <AmountBadge amount={64.5} type="expense" />
            </div>
        </Card>
    )
}