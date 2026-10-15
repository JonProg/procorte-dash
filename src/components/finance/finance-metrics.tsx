import {
    CalendarDays,
    CircleDollarSign,
    TrendingUp,
    Wallet,
} from "lucide-react";

import { FinanceMetricCard } from "./finance-metric-card";
import { formatCurrency } from "./finance-utils";
import type { FinanceMetricsData } from "./finance-types";

interface FinanceMetricsProps {
    metrics: FinanceMetricsData;
}

export function FinanceMetrics({ metrics }: FinanceMetricsProps) {
    return (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <FinanceMetricCard
                icon={CircleDollarSign}
                label="Receita realizada"
                value={formatCurrency(metrics.completedRevenue)}
                description="Agendamentos concluídos"
            />

            <FinanceMetricCard
                icon={TrendingUp}
                label="Receita prevista"
                value={formatCurrency(metrics.expectedRevenue)}
                description="Pendentes e confirmados"
            />

            <FinanceMetricCard
                icon={Wallet}
                label="Ticket médio"
                value={formatCurrency(metrics.averageTicket)}
                description="Por atendimento concluído"
            />

            <FinanceMetricCard
                icon={CalendarDays}
                label="Serviços realizados"
                value={String(metrics.completedCount)}
                description="Atendimentos concluídos"
            />
        </section>
    );
}