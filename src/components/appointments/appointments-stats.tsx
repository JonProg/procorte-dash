import {
    CalendarDays,
    CheckCircle2,
    Clock3,
    XCircle,
} from "lucide-react";

const stats = [
    {
        label: "Hoje",
        value: "0",
        icon: CalendarDays,
    },
    {
        label: "Confirmados (Mês)",
        value: "2",
        icon: CheckCircle2,
    },
    {
        label: "Pendentes (Mês)",
        value: "0",
        icon: Clock3,
    },
    {
        label: "Cancelados (Mês)",
        value: "0",
        icon: XCircle,
    },
];

export function AppointmentsStats() {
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