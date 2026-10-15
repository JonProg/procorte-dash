import type { LucideIcon } from "lucide-react";

interface FinanceMetricCardProps {
    icon: LucideIcon;
    label: string;
    value: string;
    description: string;
}

export function FinanceMetricCard({
    icon: Icon,
    label,
    value,
    description,
}: FinanceMetricCardProps) {
    return (
        <div className="group rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary hover:bg-card-hover">
            <div className="mb-4 flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                <Icon size={19} strokeWidth={1.8} />
                </div>
            </div>

            <p className="text-xs text-muted-foreground">{label}</p>

            <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                {value}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
                {description}
            </p>
        </div>
    );
}