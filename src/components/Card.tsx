import type { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
}

export function Card({ children }: CardProps) {
    return (
        <div className="rounded-lg border p-4 shadow-sm">{children}</div>
    );
}
interface CardHeaderProps {
    title: string;
    subtitle?: string;
}

export function CardHeader({ title, subtitle }: CardHeaderProps) {
    return (
        <div className="mb-3 border-b pb-2">
            <h2 className="text-base font-semibold">{title}</h2>
            {
                subtitle && <p className="text-xs text-gray-500">{subtitle}</p>
            }
        </div>
    )
}