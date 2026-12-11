import { useState, type FormEvent } from "react";
import type { Transaction, TransactionType } from "../types/finance";

interface TransactionFormProps {
    onAddTransaction: (tx: Transaction) => void;
}

export function TransactionForm({ onAddTransaction }: TransactionFormProps) {
    const [title, setTitle] = useState<string>("");
    const [amount, setAmount] = useState<string>("");
    const [type, setType] = useState<TransactionType>("expense");
    const [category, setCategory] = useState<string>("Groceries");

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const numericAmount = Number(amount);
        if (!title.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) {
            return;
        }

        onAddTransaction({
            id: crypto.randomUUID(),
            title: title.trim(),
            amount: numericAmount,
            type,
            category
        });

        setTitle("");
        setAmount("");
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border p-4">
            <input
                type="text"
                placeholder="Description (e.g., Groceries)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded border px-3 py-1.5" />
            <div className="flex gap-2">
                <input
                    type="number"
                    step="0.01"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full rounded border px-3 py-1.5"
                />
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value as TransactionType)}
                    className="ruonded border px-2 py-1.5"
                >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>
            </div>
            <input
                type="text"
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded border px-3 py-1.5"
            />
            <button type="submit" className="rounded bg-slate-900 px-4 py-1.5 text-white">
                Add Transaction
            </button>
        </form>
    )




}