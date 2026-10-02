import { AppointmentCard } from "./appointment-card";

import type {
    Appointment,
    AppointmentStatus,
} from "./appointment-types";


interface AppointmentListProps {
    appointments: Appointment[];

    onCancel?: (
        appointment: Appointment,
    ) => void | Promise<void>;

    onStatusChange?: (
        appointmentId: string,
        status: AppointmentStatus,
    ) => void | Promise<void>;

    onDelete?: (
        appointment: Appointment,
    ) => void | Promise<void>;
}

function groupByDate(
    appointments: Appointment[],
) {
    return appointments.reduce<
        Record<string, Appointment[]>
    >((groups, appointment) => {
        const key = appointment.dateKey;

        if (!groups[key]) {
            groups[key] = [];
        }

        groups[key].push(appointment);

        return groups;
    }, {});
}

function formatDateLabel(
    dateKey: string,
) {
    const [year, month, day] =
        dateKey.split("-").map(Number);

    const date = new Date(
        year,
        month - 1,
        day,
    );

    return new Intl.DateTimeFormat(
        "pt-BR",
        {
            day: "2-digit",
            month: "long",
        },
    ).format(date);
}

export function AppointmentList({
    appointments,
    onCancel,
    onStatusChange,
    onDelete,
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


    const sortedGroups = Object.entries(groups).sort(
            ([dateA], [dateB]) =>
                dateB.localeCompare(dateA),
        );

    return (
        <div className="space-y-8">
            {sortedGroups.map(
                ([dateKey, items]) => (
                    <section key={dateKey}>
                        <div className="mb-3 flex min-w-0 items-center gap-2 sm:gap-3">
                            <h2
                                className="
                                    min-w-0
                                    flex-1
                                    truncate
                                    text-sm
                                    font-semibold
                                    capitalize
                                    text-white
                                "
                            >
                                {formatDateLabel(dateKey)}
                            </h2>

                            <div className="hidden h-px flex-1 bg-neutral-900 sm:block" />

                            <span className="shrink-0 whitespace-nowrap text-xs text-neutral-500">
                                {items.length}{" "}
                                {items.length === 1
                                    ? "agendamento"
                                    : "agendamentos"}
                            </span>
                        </div>

                        <div className="space-y-3">
                            {items.map((appointment) => (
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
                                        onStatusChange={
                                            onStatusChange
                                        }
                                        onDelete={
                                            onDelete
                                        }
                                    />
                                ),
                            )}
                        </div>
                    </section>
                ),
            )}
        </div>
    );
}