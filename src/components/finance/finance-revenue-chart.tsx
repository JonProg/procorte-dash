import { TrendingUp } from "lucide-react";

import { formatCurrency } from "./finance-utils";
import type { DailyRevenue } from "./finance-types";

interface FinanceRevenueChartProps {
    data: DailyRevenue[];
}

export function FinanceRevenueChart({
    data,
}: FinanceRevenueChartProps) {
    const maxRevenue = Math.max(
        ...data.map((item) => item.revenue),
        1,
    );

    return (
        <section className="rounded-2xl border border-border bg-card p-5 transition-colors sm:p-6">
        <div className="mb-6 flex items-start justify-between gap-4">
            <div>
            <h2 className="text-sm font-medium text-foreground">
                Receita dos últimos 7 dias
            </h2>

            <p className="mt-1 text-xs text-muted-foreground">
                Considerando apenas agendamentos concluídos.
            </p>
            </div>

            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <TrendingUp size={16} />
            </div>
        </div>

        <div className="flex h-56 items-end gap-2 sm:gap-4">
            {data.map(({ date, revenue }) => {
            const height =
                revenue > 0
                ? Math.max((revenue / maxRevenue) * 100, 8)
                : 3;

            return (
                <div
                key={`${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`}
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
                >
                <div className="mb-2 h-5 text-center text-[10px] text-muted-foreground">
                    {revenue > 0 ? formatCurrency(revenue) : ""}
                </div>

                <div className="flex w-full flex-1 items-end justify-center">
                    <div
                    className="w-full max-w-12 rounded-t-lg bg-primary transition-all duration-300 hover:bg-primary-hover"
                    style={{ height: `${height}%` }}
                    title={formatCurrency(revenue)}
                    />
                </div>

                <span className="mt-2 text-[10px] capitalize text-muted-foreground">
                    {date.toLocaleDateString("pt-BR", {
                    weekday: "short",
                    })}
                </span>
                </div>
            );
            })}
        </div>
        </section>
    );
}