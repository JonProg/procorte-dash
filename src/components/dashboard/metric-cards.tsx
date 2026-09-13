import {
    CalendarDays,
    Scissors,
    Users,
    Wallet,
    ArrowUpRight,
} from "lucide-react";

import { Card } from "@/components/ui/card";

const metrics = [
    {
        label: "Agendamentos",
        value: "4",
        description: "Hoje",
        icon: CalendarDays,
    },
    {
        label: "Clientes",
        value: "128",
        description: "Cadastrados",
        icon: Users,
    },
    {
        label: "Faturamento",
        value: "R$ 245",
        description: "Hoje",
        icon: Wallet,
    },
    {
        label: "Serviços",
        value: "4",
        description: "Ativos",
        icon: Scissors,
    },
];

export function MetricCards() {
    return (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {metrics.map((metric) => {
                const Icon = metric.icon;

                return (
                    <Card
                        key={metric.label}
                        className="
                            relative
                            overflow-hidden
                            border border-neutral-800
                            bg-[#0b0b0b]
                            p-4
                            transition-all
                            duration-200  
                            hover:border-emerald-700
                        "
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between">
                            <div
                                className="
                                    flex
                                    h-9
                                    w-9
                                    items-center
                                    justify-center
                                    rounded-xl
                                    bg-neutral-900
                                    text-neutral-300
                                "
                            >
                                <Icon size={18} />
                            </div>

                            <ArrowUpRight
                                size={15}
                                className="text-neutral-600"
                            />
                        </div>

                        {/* Conteúdo */}
                        <div className="mt-4">
                            <p className="text-xs font-medium text-muted-foreground">
                                {metric.label}
                            </p>

                            <p className="mt-1 text-2xl font-bold tracking-tight text-white">
                                {metric.value}
                            </p>
                        </div>

                        {/* Footer */}
                        <div className="mt-3 flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                            <span className="text-[11px] text-muted-foreground">
                                {metric.description}
                            </span>
                        </div>
                    </Card>
                );
            })}
        </div>
    );
}