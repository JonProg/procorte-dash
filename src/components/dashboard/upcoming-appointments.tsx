"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

import { api } from "@/lib/api";
import Link from "next/link";

interface AppointmentService {
    id: string;
    serviceNameSnapshot: string;
    servicePriceSnapshot: string;
    durationMinutesSnapshot: number;
}

interface Appointment {
    id: string;
    startAt: string;
    endAt: string;
    status:
        | "PENDING"
        | "CONFIRMED"
        | "CANCELLED"
        | "COMPLETED";
    customer: {
        id: string;
        name: string;
        phone: string;
    };
    services: AppointmentService[];
}

function formatTime(date: string) {
    return new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Fortaleza",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(new Date(date));
}

function getDateInTimezone(date: string) {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Fortaleza",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date(date));
}

function getTodayInTimezone() {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Fortaleza",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date());
}

function getStatusLabel(status: Appointment["status"]) {
    switch (status) {
        case "CONFIRMED":
            return "Confirmado";

        case "PENDING":
            return "Pendente";

        case "CANCELLED":
            return "Cancelado";

        case "COMPLETED":
            return "Concluído";

        default:
            return status;
    }
}

function getStatusClass(status: Appointment["status"]) {
    switch (status) {
        case "CONFIRMED":
            return `
                border-success/30
                bg-success/10
                text-success
                hover:bg-success/10
            `;

        case "PENDING":
            return `
                border-warning/30
                bg-warning/10
                text-warning
                hover:bg-warning/10
            `;

        case "CANCELLED":
            return `
                border-destructive/30
                bg-destructive/10
                text-destructive
                hover:bg-destructive/10
            `;

        case "COMPLETED":
            return `
                border-border
                bg-secondary
                text-muted-foreground
                hover:bg-secondary
            `;

        default:
            return `
                border-border
                bg-secondary
                text-muted-foreground
            `;
    }
}

export function UpcomingAppointments() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadAppointments() {
            try {
                const response =
                    await api.get<Appointment[]>("/appointments");

                const today = getTodayInTimezone();

                const todayAppointments = response.data
                    .filter(
                        (appointment) =>
                            getDateInTimezone(
                                appointment.startAt,
                            ) === today &&
                            appointment.status !== "CANCELLED",
                    )
                    .sort(
                        (a, b) =>
                            new Date(a.startAt).getTime() -
                            new Date(b.startAt).getTime(),
                    )
                    .slice(0, 4);

                setAppointments(todayAppointments);
            } catch (error) {
                console.error(
                    "Erro ao carregar agendamentos:",
                    error,
                );
            } finally {
                setLoading(false);
            }
        }

        void loadAppointments();

        const interval = setInterval(() => {
            void loadAppointments();
        }, 30_000);

        return () => clearInterval(interval);
    }, []);

    return (
        <Card className="border-border bg-card">
            <CardHeader
                className="
                    flex
                    flex-row
                    items-center
                    justify-between
                    border-b
                    border-border
                    px-5
                    py-4
                    md:px-6
                "
            >
                <div>
                    <CardTitle className="text-base text-foreground">
                        Próximos horários
                    </CardTitle>

                    <CardDescription className="mt-1">
                        Agendamentos de hoje
                    </CardDescription>
                </div>

                <Link
                    href="/dashboard/appointments"
                    className="
                        text-xs
                        font-medium
                        text-muted-foreground
                        transition-colors
                        hover:text-primary
                    "
                >
                    Ver todos
                </Link>
            </CardHeader>

            <CardContent className="p-0">
                {loading ? (
                    <div className="p-6 text-center text-sm text-muted-foreground">
                        Carregando agendamentos...
                    </div>
                ) : appointments.length === 0 ? (
                    <div className="p-6 text-center text-sm text-muted-foreground">
                        Nenhum agendamento para hoje.
                    </div>
                ) : (
                    <div className="divide-y divide-border">
                        {appointments.map((appointment) => (
                            <div
                                key={appointment.id}
                                className="
                                    flex
                                    items-center
                                    gap-4
                                    p-4
                                    text-foreground
                                    transition-colors
                                    hover:bg-card-hover
                                "
                            >
                                {/* Horário */}
                                <div
                                    className="
                                        flex
                                        shrink-0
                                        items-center
                                        gap-1.5
                                        text-sm
                                        font-bold
                                        text-foreground
                                    "
                                >
                                    <Clock3
                                        size={15}
                                        className="text-primary"
                                    />

                                    {formatTime(
                                        appointment.startAt,
                                    )}
                                </div>

                                {/* Cliente / Serviço */}
                                <div className="min-w-0 flex-1">
                                    <p
                                        className="
                                            truncate
                                            text-sm
                                            font-semibold
                                            text-foreground
                                        "
                                    >
                                        {appointment.customer.name}
                                    </p>

                                    <p
                                        className="
                                            mt-0.5
                                            truncate
                                            text-xs
                                            text-muted-foreground
                                        "
                                    >
                                        {appointment.services
                                            .map(
                                                (service) =>
                                                    service.serviceNameSnapshot,
                                            )
                                            .join(" + ")}
                                    </p>
                                </div>

                                {/* Status */}
                                <Badge
                                    variant="default"
                                    className={getStatusClass(
                                        appointment.status,
                                    )}
                                >
                                    {getStatusLabel(
                                        appointment.status,
                                    )}
                                </Badge>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}