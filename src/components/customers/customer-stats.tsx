import {
    UserRoundCheck,
    UserRoundX,
    Users,
} from "lucide-react";

type CustomerStatsProps = {
    total: number;
    newCustomers: number;
    active: number;
    inactive: number;
};

const cardClassName = `
    group
    rounded-2xl
    border
    border-border
    bg-card
    p-5
    transition-all
    duration-200
    hover:border-primary
    hover:bg-card-hover
`;

export function CustomerStats({
    total,
    newCustomers,
    active,
    inactive,
}: CustomerStatsProps) {
    const stats = [
        {
        label: "Total de clientes",
        value: total,
        icon: Users,
        iconClassName:
            "text-muted-foreground transition-colors group-hover:text-primary",
        valueClassName: "text-foreground",
        },
        {
        label: "Novos",
        value: newCustomers,
        icon: UserRoundCheck,
        iconClassName: "text-success",
        valueClassName: "text-success",
        },
        {
        label: "Ativos",
        value: active,
        icon: UserRoundCheck,
        iconClassName: "text-primary",
        valueClassName: "text-foreground",
        },
        {
        label: "Inativos",
        value: inactive,
        icon: UserRoundX,
        iconClassName: "text-muted-foreground",
        valueClassName: "text-foreground",
        },
    ];

    return (
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => {
            const Icon = stat.icon;

            return (
            <div key={stat.label} className={cardClassName}>
                <div className="flex items-start justify-between">
                <p className="text-xs text-muted-foreground">
                    {stat.label}
                </p>

                <Icon
                    size={17}
                    className={stat.iconClassName}
                />
                </div>

                <p
                className={`
                    mt-3
                    text-2xl
                    font-bold
                    tracking-tight
                    ${stat.valueClassName}
                `}
                >
                {stat.value}
                </p>
            </div>
            );
        })}
        </section>
    );
}