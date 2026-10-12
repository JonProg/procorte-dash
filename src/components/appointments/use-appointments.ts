
"use client";

import {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";

import { toast } from "sonner";
import { api } from "@/lib/api";

import type {
    Appointment,
    AppointmentStatus,
} from "./appointment-types";

import {
    type ApiAppointment,
    formatDate,
    formatTime,
    getDateKey,
    getTodayKey,
    shiftDateKey,
} from "./appointment-utils";

import type { DateFilter } from "./appointments-filters";

interface UseAppointmentsParams {
    dateFilter: DateFilter;
    status: string;
    search: string;
}

function normalizeAppointment(
    appointment: ApiAppointment
): Appointment {
    const services = appointment.services.map((service) => ({
        id: service.id,
        serviceId: service.serviceId,
        name: service.serviceNameSnapshot,
        price: Number(service.servicePriceSnapshot),
        duration: service.durationMinutesSnapshot,
    }));

    const totalDuration = services.reduce(
        (total, service) => total + service.duration,
        0
    );

    const totalPrice = services.reduce(
        (total, service) => total + service.price,
        0
    );

    return {
        id: appointment.id,
        customerName: appointment.customer.name,
        customerPhone: appointment.customer.phone,
        date: formatDate(appointment.startAt),
        dateKey: getDateKey(appointment.startAt),
        time: formatTime(appointment.startAt),
        startAt: appointment.startAt,
        endAt: appointment.endAt,
        serviceName: services
            .map((service) => service.name)
            .join(" + "),
        duration: totalDuration,
        price: totalPrice,
        status: appointment.status,
        paymentMethod: appointment.paymentMethod ?? undefined,
        services,
    };
}

function compareStartTime(
    a: Appointment,
    b: Appointment
): number {
    return (
        new Date(a.startAt).getTime() -
        new Date(b.startAt).getTime()
    );
}

export function useAppointments({
    dateFilter,
    status,
    search,
}: UseAppointmentsParams) {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);

    /**
     * Carrega os agendamentos e mantém a ordem cronológica.
     */
    const loadAppointments = useCallback(async () => {
        try {
            setLoading(true);

            const response = await api.get<ApiAppointment[]>(
                "/appointments"
            );

            const normalized = response.data
                .map(normalizeAppointment)
                .sort(compareStartTime);

            setAppointments(normalized);
        } catch (error) {
            console.error(
                "Erro ao carregar agendamentos:",
                error
            );

            toast.error("Não foi possível carregar os agendamentos.");
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Exclui um agendamento.
     */
    const handleDelete = useCallback(
        async (appointment: Appointment) => {
            try {
                await api.delete(`/appointments/${appointment.id}`);

                setAppointments((current) =>
                    current.filter(
                        (item) => item.id !== appointment.id
                    )
                );

                toast.success("Agendamento excluído");
            } catch (error) {
                console.error(
                    "Erro ao excluir agendamento:",
                    error
                );

                toast.error(
                    "Não foi possível excluir o agendamento."
                );

                throw error;
            }
        },
        []
    );

    /**
     * Carregamento inicial e atualização periódica.
     */
    useEffect(() => {
        const initialLoad = window.setTimeout(() => {
            void loadAppointments();
        }, 0);

        const interval = window.setInterval(() => {
            void loadAppointments();
        }, 30_000);

        return () => {
            window.clearTimeout(initialLoad);
            window.clearInterval(interval);
        };
    }, [loadAppointments]);

    /**
     * Filtra por data, status e pesquisa.
     * Os resultados continuam ordenados por horário de início.
     */
    const filteredAppointments = useMemo(() => {
        const term = search.trim().toLowerCase();

        const today = getTodayKey();
        const yesterday = shiftDateKey(today, -1);
        const last3DaysStart = shiftDateKey(today, -2);
        const last7DaysStart = shiftDateKey(today, -6);

        return appointments
            .filter((appointment) => {
                const matchesStatus =
                    status === "ALL" ||
                    appointment.status === status;

                const matchesSearch =
                    !term ||
                    appointment.customerName
                        .toLowerCase()
                        .includes(term) ||
                    appointment.serviceName
                        .toLowerCase()
                        .includes(term) ||
                    appointment.customerPhone.includes(term);

                let matchesDate = true;

                switch (dateFilter) {
                    case "today":
                        matchesDate =
                            appointment.dateKey === today;
                        break;

                    case "yesterday":
                        matchesDate =
                            appointment.dateKey === yesterday;
                        break;

                    case "last3":
                        matchesDate =
                            appointment.dateKey >= last3DaysStart &&
                            appointment.dateKey <= today;
                        break;

                    case "last7":
                        matchesDate =
                            appointment.dateKey >= last7DaysStart &&
                            appointment.dateKey <= today;
                        break;

                    case "custom":
                        // Mantém o comportamento atual do filtro personalizado.
                        matchesDate = true;
                        break;

                    case "all":
                    default:
                        matchesDate = true;
                        break;
                }

                return (
                    matchesStatus &&
                    matchesSearch &&
                    matchesDate
                );
            })
            .sort(compareStartTime);
    }, [appointments, dateFilter, search, status]);

    /**
     * Estatísticas: total de hoje e status do mês atual.
     */
    const todayKey = getTodayKey();
    const currentMonthPrefix = todayKey.slice(0, 7);

    const stats = useMemo(() => {
        const today = appointments.filter(
            (appointment) =>
                appointment.dateKey === todayKey &&
                appointment.status !== "CANCELLED"
        ).length;

        const confirmed = appointments.filter(
            (appointment) =>
                appointment.dateKey.startsWith(currentMonthPrefix) &&
                appointment.status === "CONFIRMED"
        ).length;

        const pending = appointments.filter(
            (appointment) =>
                appointment.dateKey.startsWith(currentMonthPrefix) &&
                appointment.status === "PENDING"
        ).length;

        const cancelled = appointments.filter(
            (appointment) =>
                appointment.dateKey.startsWith(currentMonthPrefix) &&
                appointment.status === "CANCELLED"
        ).length;

        return {
            today,
            confirmed,
            pending,
            cancelled,
        };
    }, [appointments, currentMonthPrefix, todayKey]);

    /**
     * Atualiza o status de um agendamento.
     */
    const handleStatusChange = useCallback(
        async (
            appointmentId: string,
            newStatus: AppointmentStatus
        ) => {
            try {
                await api.patch(
                    `/appointments/${appointmentId}/status`,
                    { status: newStatus }
                );

                setAppointments((current) =>
                    current.map((appointment) =>
                        appointment.id === appointmentId
                            ? {
                                ...appointment,
                                status: newStatus,
                            }
                            : appointment
                    )
                );

                const messages: Record<
                    AppointmentStatus,
                    string
                > = {
                    PENDING: "Agendamento voltou para pendente.",
                    CONFIRMED: "Agendamento confirmado com sucesso.",
                    CANCELLED: "Agendamento cancelado com sucesso.",
                    COMPLETED: "Agendamento marcado como concluído.",
                };

                toast.success("Status atualizado", {
                    description: messages[newStatus],
                });
            } catch (error) {
                console.error(
                    "Erro ao atualizar status do agendamento:",
                    error
                );

                toast.error(
                    "Não foi possível atualizar o status.",
                    {
                        description: "Tente novamente.",
                    }
                );

                throw error;
            }
        },
        []
    );

    /**
     * Cancela usando a mesma lógica de atualização de status.
     */
    const handleCancel = useCallback(
        async (appointment: Appointment) => {
            await handleStatusChange(
                appointment.id,
                "CANCELLED"
            );
        },
        [handleStatusChange]
    );

    return {
        appointments,
        filteredAppointments,
        stats,
        loading,
        reload: loadAppointments,
        handleCancel,
        handleStatusChange,
        handleDelete,
    };
}
