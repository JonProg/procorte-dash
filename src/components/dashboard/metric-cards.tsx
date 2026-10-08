"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    CalendarDays,
    Scissors,
    Users,
    Wallet,
    ArrowUpRight,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { api } from "@/lib/api";

interface AppointmentService {
    servicePriceSnapshot: string;
}

interface Appointment {
    id: string;
    startAt: string;
    status:
        | "PENDING"
        | "CONFIRMED"
        | "CANCELLED"
        | "COMPLETED";
    services: AppointmentService[];
}

interface Customer {
    id: string;
}

interface Service {
    id: string;
    active: boolean;
}

interface Metric {
    label: string;
    value: string;
    description: string;
    icon: typeof CalendarDays;
}

const CACHE_KEY = "meucorte-dashboard-metrics";
const CACHE_TIME = 40 * 1000;

function formatCurrency(value: number) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits: 2,
    }).format(value);
}

function isToday(date: string) {
    const value = new Date(date);
    const today = new Date();

    return (
        value.getFullYear() === today.getFullYear() &&
        value.getMonth() === today.getMonth() &&
        value.getDate() === today.getDate()
    );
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

function getInitialMetrics(): Metric[] {
    const fallback: Metric[] = [
        {
            label: "Agendamentos",
            value: "—",
            description: "Hoje",
            icon: CalendarDays,
        },
        {
            label: "Clientes",
            value: "—",
            description: "Cadastrados",
            icon: Users,
        },
        {
            label: "Faturamento",
            value: "—",
            description: "Hoje",
            icon: Wallet,
        },
        {
            label: "Serviços",
            value: "—",
            description: "Ativos",
            icon: Scissors,
        },
    ];

    if (typeof window === "undefined") {
        return fallback;
    }

    try {
        const cached =
            sessionStorage.getItem(CACHE_KEY);

        if (!cached) {
            return fallback;
        }

        const parsed = JSON.parse(cached) as {
            timestamp: number;
            metrics: {
                label: string;
                value: string;
                description: string;
            }[];
        };

        if (
            Date.now() - parsed.timestamp >
            CACHE_TIME
        ) {
            return fallback;
        }

        return [
            {
                ...fallback[0],
                ...parsed.metrics[0],
            },
            {
                ...fallback[1],
                ...parsed.metrics[1],
            },
            {
                ...fallback[2],
                ...parsed.metrics[2],
            },
            {
                ...fallback[3],
                ...parsed.metrics[3],
            },
        ];
    } catch {
        return fallback;
    }
}

export function MetricCards() {
    const [metrics, setMetrics] =
        useState<Metric[]>(
            getInitialMetrics,
        );

    const [loading, setLoading] =
        useState(() =>
            metrics.some(
                (metric) =>
                    metric.value === "—",
            ),
        );

    useEffect(() => {
        let cancelled = false;

        async function loadMetrics() {
            try {
                const [
                    appointmentsResponse,
                    customersResponse,
                    servicesResponse,
                ] = await Promise.all([
                    api.get<Appointment[]>(
                        "/appointments",
                    ),
                    api.get<Customer[]>(
                        "/customers",
                    ),
                    api.get<Service[]>(
                        "/services",
                    ),
                ]);

                if (cancelled) {
                    return;
                }

                const appointments =
                    appointmentsResponse.data;

                const customers =
                    customersResponse.data;

                const services =
                    servicesResponse.data;

                const todayAppointments =
                    appointments.filter(
                        (appointment) =>
                            isToday(
                                appointment.startAt,
                            ) &&
                            appointment.status !==
                                "CANCELLED",
                    );

                const todayRevenue =
                    appointments
                        .filter(
                            (appointment) =>
                                isToday(
                                    appointment.startAt,
                                ) &&
                                appointment.status ===
                                    "COMPLETED",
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

                const activeServices =
                    services.filter(
                        (service) =>
                            service.active,
                    );

                const nextMetrics: Metric[] = [
                    {
                        label: "Agendamentos",
                        value: String(
                            todayAppointments.length,
                        ),
                        description: "Hoje",
                        icon: CalendarDays,
                    },
                    {
                        label: "Clientes",
                        value: String(
                            customers.length,
                        ),
                        description: "Cadastrados",
                        icon: Users,
                    },
                    {
                        label: "Faturamento",
                        value:
                            formatCurrency(
                                todayRevenue,
                            ),
                        description: "Hoje",
                        icon: Wallet,
                    },
                    {
                        label: "Serviços",
                        value: String(
                            activeServices.length,
                        ),
                        description: "Ativos",
                        icon: Scissors,
                    },
                ];

                setMetrics(nextMetrics);

                sessionStorage.setItem(
                    CACHE_KEY,
                    JSON.stringify({
                        timestamp: Date.now(),
                        metrics:
                            nextMetrics.map(
                                ({
                                    label,
                                    value,
                                    description,
                                }) => ({
                                    label,
                                    value,
                                    description,
                                }),
                            ),
                    }),
                );
            } catch (error) {
                console.error(
                    "Erro ao carregar métricas:",
                    error,
                );
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadMetrics();

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {metrics.map((metric) => {
                const Icon = metric.icon;

                return (
                    <Card
                        key={metric.label}
                        className="
                            group
                            relative
                            overflow-hidden
                            border
                            border-border
                            bg-card
                            p-4
                            transition-all
                            duration-200
                            hover:border-primary-hover
                            hover:bg-card-hover
                            hover:cursor-pointer
                        "
                    >
                        <div className="flex items-start justify-between">
                            {/* Ícone */}
                            <div
                                className="
                                    flex
                                    h-9
                                    w-9
                                    items-center
                                    justify-center
                                    rounded-xl
                                    bg-primary/10
                                    text-primary
                                    transition-colors
                                    duration-200
                                    group-hover:bg-primary/15
                                "
                            >
                                <Icon size={18} />
                            </div>

                            {/* Seta */}
                            <ArrowUpRight
                                size={15}
                                className="
                                    text-muted-foreground
                                    transition-colors
                                    duration-200
                                    group-hover:text-primary
                                "
                            />
                        </div>

                        {/* Valor */}
                        <div className="mt-4">
                            <p className="text-xs font-medium text-muted-foreground">
                                {metric.label}
                            </p>

                            <p
                                className="
                                    mt-1
                                    text-2xl
                                    font-bold
                                    tracking-tight
                                    text-foreground
                                "
                            >
                                {loading &&
                                metric.value === "—"
                                    ? "..."
                                    : metric.value}
                            </p>
                        </div>

                        {/* Descrição */}
                        <div className="mt-3 flex items-center gap-1.5">
                            <span
                                className="
                                    h-1.5
                                    w-1.5
                                    rounded-full
                                    bg-primary
                                "
                            />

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