"use client";

import { useQuery } from "@tanstack/react-query";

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

const METRICS_QUERY_KEY = ["dashboard-metrics"] as const;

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

function getAppointmentValue(appointment: Appointment) {
    return appointment.services.reduce(
        (total, service) =>
        total + Number(service.servicePriceSnapshot),
        0,
    );
}

async function fetchDashboardMetrics(): Promise<Metric[]> {
    const [
        appointmentsResponse,
        customersResponse,
        servicesResponse,
    ] = await Promise.all([
        api.get<Appointment[]>("/appointments"),
        api.get<Customer[]>("/customers"),
        api.get<Service[]>("/services"),
    ]);

    const appointments = appointmentsResponse.data;
    const customers = customersResponse.data;
    const services = servicesResponse.data;

    const todayAppointments = appointments.filter(
        (appointment) =>
        isToday(appointment.startAt) &&
        appointment.status !== "CANCELLED",
    );

    const todayRevenue = appointments
        .filter(
        (appointment) =>
            isToday(appointment.startAt) &&
            appointment.status === "COMPLETED",
        )
        .reduce(
        (total, appointment) =>
            total + getAppointmentValue(appointment),
        0,
        );

    const activeServices = services.filter(
        (service) => service.active,
    );

    return [
        {
        label: "Agendamentos",
        value: String(todayAppointments.length),
        description: "Hoje",
        icon: CalendarDays,
        },
        {
        label: "Clientes",
        value: String(customers.length),
        description: "Cadastrados",
        icon: Users,
        },
        {
        label: "Faturamento",
        value: formatCurrency(todayRevenue),
        description: "Hoje",
        icon: Wallet,
        },
        {
        label: "Serviços",
        value: String(activeServices.length),
        description: "Ativos",
        icon: Scissors,
        },
    ];
}

export function MetricCards() {
    const {
        data: metrics,
        isPending,
    } = useQuery({
        queryKey: METRICS_QUERY_KEY,
        queryFn: fetchDashboardMetrics,

        // Os dados ficam frescos por 50 segundos.
        staleTime: 50_000,

        // Mantém o cache por 30 minutos após deixar de ser usado.
        gcTime: 30 * 60 * 1000,

        // Evita tentativas excessivas em caso de erro.
        retry: 1,
    });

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

    // Se houver cache, mostra os dados existentes durante a atualização.
    const displayedMetrics = metrics ?? fallback;

    return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
    {displayedMetrics.map((metric) => {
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
                {isPending && !metrics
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
    )
}