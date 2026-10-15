import { CalendarDays, Clock3 } from "lucide-react";
import type { Appointment } from "./finance-types";

import {
    formatCurrency,
    formatDate,
    formatTime,
    getAppointmentValue,
    getPaymentLabel,
    getServiceNames,
    getStatusClassName,
    getStatusLabel,
} from "./finance-utils";

interface FinanceAppointmentsProps {
    appointments: Appointment[];
}

export function FinanceAppointments({
    appointments,
}: FinanceAppointmentsProps) {
    return (
        <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="border-b border-border px-5 py-4 sm:px-6">
            <div>
            <h2 className="text-sm font-medium text-foreground">
                Últimos agendamentos
            </h2>

            <p className="mt-1 text-xs text-muted-foreground">
                Histórico dos serviços da sua barbearia.
            </p>
            </div>
        </div>

        {appointments.length === 0 ? (
            <div className="px-5 py-12 text-center sm:px-6">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                <CalendarDays size={18} />
            </div>

            <p className="mt-3 text-sm font-medium text-foreground">
                Nenhum agendamento encontrado
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
                Os atendimentos aparecerão aqui.
            </p>
            </div>
        ) : (
            <div className="divide-y divide-border">
            {appointments.map((appointment) => {
                const value = getAppointmentValue(appointment);
                const services = getServiceNames(appointment);

                return (
                <div
                    key={appointment.id}
                    className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-card-hover sm:flex-row sm:items-center sm:px-6"
                >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-sm font-medium text-primary">
                        {appointment.customer.name
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                        {appointment.customer.name}
                        </p>

                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                        <span className="truncate">{services}</span>

                        <span className="text-border">•</span>

                        <span className="whitespace-nowrap">
                            {formatDate(appointment.startAt)} às{" "}
                            {formatTime(appointment.startAt)}
                        </span>
                        </div>
                    </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground sm:w-28">
                    <Clock3 size={14} />
                    <span>
                        {getPaymentLabel(appointment.paymentMethod)}
                    </span>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:min-w-44 sm:justify-end">
                    <div>
                        <p className="text-sm font-semibold text-foreground">
                        {formatCurrency(value)}
                        </p>

                        <span
                        className={`mt-1 inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium ${getStatusClassName(appointment.status)}`}
                        >
                        {getStatusLabel(appointment.status)}
                        </span>
                    </div>
                    </div>
                </div>
                );
            })}
            </div>
        )}
        </section>
    );
}