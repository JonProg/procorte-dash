"use client";

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    CalendarDays,
    CircleDollarSign,
    Clock3,
    TrendingUp,
    Wallet,
} from "lucide-react";

import { toast } from "sonner";

import { api } from "@/lib/api";

interface AppointmentService {
    id: string;
    appointmentId: string;
    serviceId: string;
    serviceNameSnapshot: string;
    servicePriceSnapshot: string;
    durationMinutesSnapshot: number;
}

type AppointmentStatus =
    | "PENDING"
    | "CONFIRMED"
    | "CANCELLED"
    | "COMPLETED";

type PaymentMethod =
    | "PIX"
    | "CARD"
    | "CASH"
    | null;

interface Appointment {
    id: string;
    barbershopId: string;
    customerId: string;
    startAt: string;
    endAt: string;
    status: AppointmentStatus;
    paymentMethod: PaymentMethod;
    createdAt: string;

    customer: {
        id: string;
        barbershopId: string;
        name: string;
        phone: string;
        active: boolean;
        createdAt: string;
    };

    services: AppointmentService[];
}

function formatCurrency(value: number) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(value);
}

function formatDate(date: string) {
    return new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
    }).format(new Date(date));
}

function formatTime(date: string) {
    return new Intl.DateTimeFormat("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(date));
}

function getAppointmentValue(
    appointment: Appointment,
) {
    return appointment.services.reduce(
        (total, service) =>
            total +
            Number(service.servicePriceSnapshot),
        0,
    );
}

function getServiceNames(
    appointment: Appointment,
) {
    return appointment.services
        .map(
            (service) =>
                service.serviceNameSnapshot,
        )
        .join(" + ");
}

function getStatusLabel(
    status: AppointmentStatus,
) {
    switch (status) {
        case "COMPLETED":
            return "Concluído";

        case "CONFIRMED":
            return "Confirmado";

        case "CANCELLED":
            return "Cancelado";

        case "PENDING":
            return "Pendente";
    }
}

function getPaymentLabel(
    paymentMethod: PaymentMethod,
) {
    switch (paymentMethod) {
        case "PIX":
            return "PIX";

        case "CARD":
            return "Cartão";

        case "CASH":
            return "Dinheiro";

        default:
            return "Não informado";
    }
}

function getStatusClassName(
    status: AppointmentStatus,
) {
    switch (status) {
        case "COMPLETED":
            return "border-success/30 bg-success/10 text-success";

        case "CONFIRMED":
            return "border-primary/30 bg-primary/10 text-primary";

        case "CANCELLED":
            return "border-destructive/30 bg-destructive/10 text-destructive";

        case "PENDING":
            return "border-warning/30 bg-warning/10 text-warning";
    }
}

interface MetricCardProps {
    icon: React.ComponentType<{
        size?: number;
        strokeWidth?: number;
    }>;
    label: string;
    value: string;
    description: string;
}

function MetricCard({
    icon: Icon,
    label,
    value,
    description,
}: MetricCardProps) {
    return (
        <div
            className="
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
            "
        >
            <div className="mb-4 flex items-start justify-between">
                <div
                    className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        bg-primary/10
                        text-primary
                        transition-colors
                        group-hover:bg-primary/15
                    "
                >
                    <Icon
                        size={19}
                        strokeWidth={1.8}
                    />
                </div>
            </div>

            <p className="text-xs text-muted-foreground">
                {label}
            </p>

            <p
                className="
                    mt-1
                    text-2xl
                    font-semibold
                    tracking-tight
                    text-foreground
                "
            >
                {value}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
                {description}
            </p>
        </div>
    );
}

export default function FinancePage() {
    const [
        appointments,
        setAppointments,
    ] = useState<Appointment[]>([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        async function loadAppointments() {
            try {
                setLoading(true);

                const response =
                    await api.get<Appointment[]>(
                        "/appointments",
                    );

                if (!cancelled) {
                    setAppointments(response.data);
                }
            } catch (error) {
                console.error(
                    "Erro ao carregar financeiro:",
                    error,
                );

                if (!cancelled) {
                    toast.error(
                        "Não foi possível carregar o financeiro.",
                        {
                            description:
                                "Tente novamente em alguns instantes.",
                        },
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadAppointments();

        return () => {
            cancelled = true;
        };
    }, []);

    const completedAppointments =
        useMemo(() => {
            return appointments.filter(
                (appointment) =>
                    appointment.status ===
                    "COMPLETED",
            );
        }, [appointments]);

    const openAppointments =
        useMemo(() => {
            return appointments.filter(
                (appointment) =>
                    appointment.status ===
                        "PENDING" ||
                    appointment.status ===
                        "CONFIRMED",
            );
        }, [appointments]);

    const completedRevenue =
        useMemo(() => {
            return completedAppointments.reduce(
                (total, appointment) =>
                    total +
                    getAppointmentValue(
                        appointment,
                    ),
                0,
            );
        }, [completedAppointments]);

    const expectedRevenue =
        useMemo(() => {
            return openAppointments.reduce(
                (total, appointment) =>
                    total +
                    getAppointmentValue(
                        appointment,
                    ),
                0,
            );
        }, [openAppointments]);

    const averageTicket =
        completedAppointments.length > 0
            ? completedRevenue /
              completedAppointments.length
            : 0;

    const recentAppointments =
        useMemo(() => {
            return [...appointments]
                .filter(
                    (appointment) =>
                        appointment.status !==
                        "CANCELLED",
                )
                .sort(
                    (a, b) =>
                        new Date(
                            b.startAt,
                        ).getTime() -
                        new Date(
                            a.startAt,
                        ).getTime(),
                )
                .slice(0, 8);
        }, [appointments]);

    const dailyRevenue = useMemo(() => {
        const days = Array.from(
            { length: 7 },
            (_, index) => {
                const date = new Date();

                date.setHours(
                    0,
                    0,
                    0,
                    0,
                );

                date.setDate(
                    date.getDate() -
                        (6 - index),
                );

                return date;
            },
        );

        return days.map((date) => {
            const revenue =
                completedAppointments
                    .filter(
                        (appointment) => {
                            const appointmentDate =
                                new Date(
                                    appointment.startAt,
                                );

                            return (
                                appointmentDate.getFullYear() ===
                                    date.getFullYear() &&
                                appointmentDate.getMonth() ===
                                    date.getMonth() &&
                                appointmentDate.getDate() ===
                                    date.getDate()
                            );
                        },
                    )
                    .reduce(
                        (
                            total,
                            appointment,
                        ) =>
                            total +
                            getAppointmentValue(
                                appointment,
                            ),
                        0,
                    );

            return {
                date,
                revenue,
            };
        });
    }, [completedAppointments]);

    const maxRevenue = Math.max(
        ...dailyRevenue.map(
            (item) => item.revenue,
        ),
        1,
    );

    if (loading) {
        return (
            <div
                className="
                    flex
                    min-h-[60vh]
                    items-center
                    justify-center
                    bg-transparent
                    text-sm
                    text-muted-foreground
                "
            >
                Carregando financeiro...
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Cabeçalho */}

            <header
                className="
                    flex
                    items-center
                    gap-3
                    border-b
                    border-border
                    pb-5
                "
            >
                <div
                    className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        bg-primary/10
                        text-primary
                    "
                >
                    <Wallet
                        size={20}
                        strokeWidth={1.8}
                    />
                </div>

                <div>
                    <h1
                        className="
                            text-2xl
                            font-semibold
                            tracking-tight
                            text-foreground
                        "
                    >
                        Financeiro
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Acompanhe as receitas dos seus
                        agendamentos.
                    </p>
                </div>
            </header>

            {/* Métricas */}

            <section
                className="
                    grid
                    gap-4
                    sm:grid-cols-2
                    xl:grid-cols-4
                "
            >
                <MetricCard
                    icon={CircleDollarSign}
                    label="Receita realizada"
                    value={formatCurrency(
                        completedRevenue,
                    )}
                    description="Agendamentos concluídos"
                />

                <MetricCard
                    icon={TrendingUp}
                    label="Receita prevista"
                    value={formatCurrency(
                        expectedRevenue,
                    )}
                    description="Pendentes e confirmados"
                />

                <MetricCard
                    icon={Wallet}
                    label="Ticket médio"
                    value={formatCurrency(
                        averageTicket,
                    )}
                    description="Por atendimento concluído"
                />

                <MetricCard
                    icon={CalendarDays}
                    label="Serviços realizados"
                    value={String(
                        completedAppointments.length,
                    )}
                    description="Atendimentos concluídos"
                />
            </section>

            {/* Gráfico */}

            <section
                className="
                    rounded-2xl
                    border
                    border-border
                    bg-card
                    p-5
                    transition-colors
                    sm:p-6
                "
            >
                <div
                    className="
                        mb-6
                        flex
                        items-start
                        justify-between
                        gap-4
                    "
                >
                    <div>
                        <h2 className="text-sm font-medium text-foreground">
                            Receita dos últimos 7 dias
                        </h2>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Considerando apenas agendamentos
                            concluídos.
                        </p>
                    </div>

                    <div
                        className="
                            flex
                            h-8
                            w-8
                            items-center
                            justify-center
                            rounded-lg
                            bg-primary/10
                            text-primary
                        "
                    >
                        <TrendingUp size={16} />
                    </div>
                </div>

                <div
                    className="
                        flex
                        h-56
                        items-end
                        gap-2
                        sm:gap-4
                    "
                >
                    {dailyRevenue.map(
                        ({ date, revenue }) => {
                            const height =
                                revenue > 0
                                    ? Math.max(
                                          (revenue /
                                              maxRevenue) *
                                              100,
                                          8,
                                      )
                                    : 3;

                            return (
                                <div
                                    key={date.toISOString()}
                                    className="
                                        flex
                                        h-full
                                        min-w-0
                                        flex-1
                                        flex-col
                                        items-center
                                        justify-end
                                    "
                                >
                                    <div
                                        className="
                                            mb-2
                                            h-5
                                            text-center
                                            text-[10px]
                                            text-muted-foreground
                                        "
                                    >
                                        {revenue > 0
                                            ? formatCurrency(
                                                  revenue,
                                              )
                                            : ""}
                                    </div>

                                    <div
                                        className="
                                            flex
                                            w-full
                                            flex-1
                                            items-end
                                            justify-center
                                        "
                                    >
                                        <div
                                            className="
                                                w-full
                                                max-w-12
                                                rounded-t-lg
                                                bg-primary
                                                transition-all
                                                duration-300
                                                hover:bg-primary-hover
                                            "
                                            style={{
                                                height: `${height}%`,
                                            }}
                                        />
                                    </div>

                                    <span
                                        className="
                                            mt-2
                                            text-[10px]
                                            capitalize
                                            text-muted-foreground
                                        "
                                    >
                                        {date.toLocaleDateString(
                                            "pt-BR",
                                            {
                                                weekday:
                                                    "short",
                                            },
                                        )}
                                    </span>
                                </div>
                            );
                        },
                    )}
                </div>
            </section>

            {/* Últimos agendamentos */}

            <section
                className="
                    overflow-hidden
                    rounded-2xl
                    border
                    border-border
                    bg-card
                "
            >
                <div
                    className="
                        border-b
                        border-border
                        px-5
                        py-4
                        sm:px-6
                    "
                >
                    <div>
                        <h2 className="text-sm font-medium text-foreground">
                            Últimos agendamentos
                        </h2>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Histórico dos serviços da sua
                            barbearia.
                        </p>
                    </div>
                </div>

                {recentAppointments.length === 0 ? (
                    <div
                        className="
                            px-5
                            py-12
                            text-center
                            sm:px-6
                        "
                    >
                        <div
                            className="
                                mx-auto
                                flex
                                h-10
                                w-10
                                items-center
                                justify-center
                                rounded-xl
                                bg-secondary
                                text-muted-foreground
                            "
                        >
                            <CalendarDays size={18} />
                        </div>

                        <p
                            className="
                                mt-3
                                text-sm
                                font-medium
                                text-foreground
                            "
                        >
                            Nenhum agendamento encontrado
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Os atendimentos aparecerão aqui.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-border">
                        {recentAppointments.map(
                            (appointment) => {
                                const value =
                                    getAppointmentValue(
                                        appointment,
                                    );

                                const services =
                                    getServiceNames(
                                        appointment,
                                    );

                                return (
                                    <div
                                        key={
                                            appointment.id
                                        }
                                        className="
                                            flex
                                            flex-col
                                            gap-3
                                            px-5
                                            py-4
                                            transition-colors
                                            hover:bg-card-hover
                                            sm:flex-row
                                            sm:items-center
                                            sm:px-6
                                        "
                                    >
                                        {/* Cliente */}

                                        <div
                                            className="
                                                flex
                                                min-w-0
                                                flex-1
                                                items-center
                                                gap-3
                                            "
                                        >
                                            <div
                                                className="
                                                    flex
                                                    h-10
                                                    w-10
                                                    shrink-0
                                                    items-center
                                                    justify-center
                                                    rounded-xl
                                                    border
                                                    border-border
                                                    bg-secondary
                                                    text-sm
                                                    font-medium
                                                    text-primary
                                                "
                                            >
                                                {appointment
                                                    .customer.name
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>

                                            <div className="min-w-0">
                                                <p
                                                    className="
                                                        truncate
                                                        text-sm
                                                        font-medium
                                                        text-foreground
                                                    "
                                                >
                                                    {
                                                        appointment
                                                            .customer
                                                            .name
                                                    }
                                                </p>

                                                <div
                                                    className="
                                                        mt-1
                                                        flex
                                                        flex-wrap
                                                        items-center
                                                        gap-x-2
                                                        gap-y-1
                                                        text-xs
                                                        text-muted-foreground
                                                    "
                                                >
                                                    <span className="truncate">
                                                        {services}
                                                    </span>

                                                    <span className="text-border">
                                                        •
                                                    </span>

                                                    <span className="whitespace-nowrap">
                                                        {formatDate(
                                                            appointment.startAt,
                                                        )}{" "}
                                                        às{" "}
                                                        {formatTime(
                                                            appointment.startAt,
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Pagamento */}

                                        <div
                                            className="
                                                flex
                                                items-center
                                                gap-2
                                                text-xs
                                                text-muted-foreground
                                                sm:w-28
                                            "
                                        >
                                            <Clock3 size={14} />

                                            <span>
                                                {getPaymentLabel(
                                                    appointment.paymentMethod,
                                                )}
                                            </span>
                                        </div>

                                        {/* Valor + status */}

                                        <div
                                            className="
                                                flex
                                                items-center
                                                justify-between
                                                gap-4
                                                sm:min-w-44
                                                sm:justify-end
                                            "
                                        >
                                            <div>
                                                <p
                                                    className="
                                                        text-sm
                                                        font-semibold
                                                        text-foreground
                                                    "
                                                >
                                                    {formatCurrency(
                                                        value,
                                                    )}
                                                </p>

                                                <span
                                                    className={`
                                                        mt-1
                                                        inline-flex
                                                        rounded-full
                                                        border
                                                        px-2
                                                        py-0.5
                                                        text-[10px]
                                                        font-medium
                                                        ${getStatusClassName(
                                                            appointment.status,
                                                        )}
                                                    `}
                                                >
                                                    {getStatusLabel(
                                                        appointment.status,
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            },
                        )}
                    </div>
                )}
            </section>
        </div>
    );
}