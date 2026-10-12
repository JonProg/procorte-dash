
"use client";

import { useEffect, useState } from "react";

import { Clock3 } from "lucide-react";

import { AppointmentCard } from "./appointment-card";

import type {
    Appointment,
    AppointmentStatus,
} from "./appointment-types";

interface AppointmentListProps {
    appointments: Appointment[];

    onCancel?: (
        appointment: Appointment
    ) => void | Promise<void>;

    onStatusChange?: (
        appointmentId: string,
        status: AppointmentStatus
    ) => void | Promise<void>;

    onDelete?: (
        appointment: Appointment
    ) => void | Promise<void>;
}

function groupByDate(appointments: Appointment[]) {
    return appointments.reduce<Record<string, Appointment[]>>(
        (groups, appointment) => {
            const key = appointment.dateKey;

            if (!groups[key]) {
                groups[key] = [];
            }

            groups[key].push(appointment);

            return groups;
        },
        {}
    );
}

function formatDateLabel(dateKey: string) {
    const [year, month, day] = dateKey.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    return new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "long",
    }).format(date);
}

function getLocalDateKey(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getNextAppointment(
    appointments: Appointment[],
    now: Date
): string | null {
    const todayKey = getLocalDateKey(now);
    const nowTimestamp = now.getTime();

    const upcoming = appointments
        .filter((appointment) => {
            if (appointment.dateKey !== todayKey) {
                return false;
            }

            if (
                appointment.status === "CANCELLED" ||
                appointment.status === "COMPLETED"
            ) {
                return false;
            }

            const startTimestamp = new Date(
                appointment.startAt
            ).getTime();

            return startTimestamp >= nowTimestamp;
        })
        .sort(
            (a, b) =>
                new Date(a.startAt).getTime() -
                new Date(b.startAt).getTime()
        );

    return upcoming[0]?.id ?? null;
}

export function AppointmentList({
    appointments,
    onCancel,
    onStatusChange,
    onDelete,
}: AppointmentListProps) {
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        const updateNow = () => setNow(new Date());

        updateNow();

        const interval = window.setInterval(updateNow, 30_000);

        return () => window.clearInterval(interval);
    }, []);

    if (appointments.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
                <p className="text-sm font-medium text-foreground">
                    Nenhum agendamento encontrado
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                    Tente alterar os filtros ou criar um novo agendamento.
                </p>
            </div>
        );
    }

    const groups = groupByDate(appointments);

    const sortedGroups = Object.entries(groups)
        .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
        .map(([dateKey, items]) => ({
            dateKey,
            items: [...items].sort(
                (a, b) =>
                    new Date(a.startAt).getTime() -
                    new Date(b.startAt).getTime()
            ),
        }));

    const nextAppointmentId = now
        ? getNextAppointment(appointments, now)
        : null;

    return (
        <div className="space-y-8">
            {sortedGroups.map(({ dateKey, items }) => (
                <section key={dateKey}>
                    <div className="mb-3 flex min-w-0 items-center gap-2 sm:gap-3">
                        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold capitalize text-foreground">
                            {formatDateLabel(dateKey)}
                        </h2>

                        <div className="hidden h-px flex-1 bg-border sm:block" />

                        <span className="shrink-0 whitespace-nowrap text-xs text-muted-foreground">
                            {items.length}{" "}
                            {items.length === 1
                                ? "agendamento"
                                : "agendamentos"}
                        </span>
                    </div>

                    <div className="space-y-3">
                        {items.map((appointment) => {
                            const isNext =
                                appointment.id === nextAppointmentId;

                            return (
                                <div
                                    key={appointment.id}
                                    className={
                                        isNext
                                            ? "rounded-2xl border border-primary/60 bg-primary/4 p-1"
                                            : ""
                                    }
                                >
                                    {isNext && (
                                        <div className="flex items-center gap-2 px-3 pb-2 pt-1.5 text-xs font-semibold text-primary">
                                            <Clock3 size={14} />
                                            Próximo cliente
                                        </div>
                                    )}

                                    <AppointmentCard
                                        appointment={appointment}
                                        onCancel={onCancel}
                                        onStatusChange={onStatusChange}
                                        onDelete={onDelete}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </section>
            ))}
        </div>
    );
}
