import {
    CalendarDays,
    CheckCircle2,
    Clock3,
    XCircle,
} from "lucide-react";

interface AppointmentsStatsProps {
    today: number;
    confirmed: number;
    pending: number;
    cancelled: number;
}

export function AppointmentsStats({
    today,
    confirmed,
    pending,
    cancelled,
}: AppointmentsStatsProps) {
    const stats = [
        {
            label: "Hoje",
            value: today,
            icon: CalendarDays,
        },
        {
            label: "Confirmados (Mês)",
            value: confirmed,
            icon: CheckCircle2,
        },
        {
            label: "Pendentes (Mês)",
            value: pending,
            icon: Clock3,
        },
        {
            label: "Cancelados (Mês)",
            value: cancelled,
            icon: XCircle,
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.label}
                        className="
                            rounded-2xl
                            border
                            border-neutral-900
                            bg-[#0a0a0a]
                            px-4
                            py-5
                            text-center
                            sm:px-6
                        "
                    >
                        <Icon
                            size={28}
                            className="mx-auto text-emerald-500"
                        />

                        <p className="mt-3 text-3xl font-bold text-white">
                            {stat.value}
                        </p>

                        <p className="mt-1 text-xs text-neutral-500 sm:text-sm">
                            {stat.label}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}