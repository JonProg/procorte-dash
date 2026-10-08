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
            iconClass: "text-primary",
            iconBg: "bg-primary/10",
        },
        {
            label: "Confirmados (Mês)",
            value: confirmed,
            icon: CheckCircle2,
            iconClass: "text-success",
            iconBg: "bg-success/10",
        },
        {
            label: "Pendentes (Mês)",
            value: pending,
            icon: Clock3,
            iconClass: "text-warning",
            iconBg: "bg-warning/10",
        },
        {
            label: "Cancelados (Mês)",
            value: cancelled,
            icon: XCircle,
            iconClass: "text-destructive",
            iconBg: "bg-destructive/10",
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
                            group
                            rounded-2xl
                            border
                            border-border
                            bg-card
                            px-4
                            py-5
                            text-center
                            transition-all
                            duration-200
                            hover:border-primary
                            hover:bg-card-hover
                            sm:px-6
                        "
                    >
                        <div
                            className={`
                                mx-auto
                                flex
                                h-11
                                w-11
                                items-center
                                justify-center
                                rounded-xl
                                ${stat.iconBg}
                                ${stat.iconClass}
                                transition-transform
                                duration-200
                                group-hover:scale-105
                            `}
                        >
                            <Icon size={22} />
                        </div>

                        <p
                            className="
                                mt-3
                                text-3xl
                                font-semibold
                                tracking-tight
                                text-foreground
                            "
                        >
                            {stat.value}
                        </p>

                        <p
                            className="
                                mt-1
                                text-xs
                                text-muted-foreground
                                sm:text-sm
                            "
                        >
                            {stat.label}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}