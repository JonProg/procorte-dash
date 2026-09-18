import { AppointmentCard } from "./appointment-card";
import type { Appointment } from "./appointment-types";

interface AppointmentListProps {
    appointments: Appointment[];
    onCancel?: (
        appointment: Appointment
    ) => void | Promise<void>;
}

function groupByDate(
    appointments: Appointment[]
) {
    return appointments.reduce<
        Record<string, Appointment[]>
    >((groups, appointment) => {
        if (!groups[appointment.date]) {
            groups[appointment.date] = [];
        }

        groups[appointment.date].push(
            appointment
        );

        return groups;
    }, {});
}

export function AppointmentList({
    appointments,
    onCancel,
}: AppointmentListProps) {
    if (appointments.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-neutral-900 bg-[#090909] px-6 py-12 text-center">
                <p className="text-sm font-medium text-white">
                    Nenhum agendamento encontrado
                </p>

                <p className="mt-1 text-xs text-neutral-500">
                    Tente alterar os filtros ou criar um novo agendamento.
                </p>
            </div>
        );
    }

    const groups = groupByDate(appointments);

    return (
        <div className="space-y-8">
            {Object.entries(groups).map(
                ([date, items]) => (
                    <section key={date}>
                        <div className="mb-3 flex items-center gap-3">
                            <h2 className="shrink-0 text-sm font-semibold text-white">
                                {date}
                            </h2>

                            <div className="h-px flex-1 bg-neutral-900" />

                            <span className="shrink-0 text-xs text-neutral-500">
                                {items.length}{" "}
                                {items.length === 1
                                    ? "agendamento"
                                    : "agendamentos"}
                            </span>
                        </div>

                        <div className="space-y-3">
                            {items.map(
                                (appointment) => (
                                    <AppointmentCard
                                        key={
                                            appointment.id
                                        }
                                        appointment={
                                            appointment
                                        }
                                        onCancel={
                                            onCancel
                                        }
                                    />
                                )
                            )}
                        </div>
                    </section>
                )
            )}
        </div>
    );
}
