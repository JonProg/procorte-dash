"use client";

import { useCallback, useMemo } from "react";
import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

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

const APPOINTMENTS_QUERY_KEY = ["appointments"] as const;
const FINANCE_QUERY_KEY = ["finance-summary"] as const;

function normalizeAppointment(
    appointment: ApiAppointment,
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
        0,
    );

    const totalPrice = services.reduce(
        (total, service) => total + service.price,
        0,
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
    b: Appointment,
): number {
    return (
        new Date(a.startAt).getTime() -
        new Date(b.startAt).getTime()
    );
}

async function fetchAppointments(): Promise<Appointment[]> {
    const response = await api.get<ApiAppointment[]>("/appointments");

    return response.data
        .map(normalizeAppointment)
        .sort(compareStartTime);
}

export function useAppointments({
    dateFilter,
    status,
    search,
}: UseAppointmentsParams) {
    const queryClient = useQueryClient();

    // Busca os agendamentos e mantém os dados em cache.
    const {
        data: appointments = [],
        isPending: loading,
        refetch,
    } = useQuery({
        queryKey: APPOINTMENTS_QUERY_KEY,
        queryFn: fetchAppointments,
        refetchInterval: 70_000,
        staleTime: 10_000,
        retry: 1,
    });

    // Atualiza as queries relacionadas após alterações.
    const invalidateAppointments = useCallback(async () => {
        await Promise.all([
        queryClient.invalidateQueries({
            queryKey: APPOINTMENTS_QUERY_KEY,
        }),
        queryClient.invalidateQueries({
            queryKey: FINANCE_QUERY_KEY,
        }),
        ]);
    }, [queryClient]);

    // Exclui um agendamento.
    const deleteMutation = useMutation({
        mutationFn: async (appointment: Appointment) => {
        await api.delete(`/appointments/${appointment.id}`);
        return appointment;
        },

        onSuccess: async (appointment) => {
        // Atualiza a lista imediatamente.
        queryClient.setQueryData<Appointment[]>(
            APPOINTMENTS_QUERY_KEY,
            (current = []) =>
            current.filter((item) => item.id !== appointment.id),
        );

        toast.success("Agendamento excluído");

        await invalidateAppointments();
        },

        onError: (error) => {
        console.error("Erro ao excluir agendamento:", error);

        toast.error("Não foi possível excluir o agendamento.");
        },
    });

    // Altera o status de um agendamento.
    const statusMutation = useMutation({
        mutationFn: async ({
        appointmentId,
        newStatus,
        }: {
        appointmentId: string;
        newStatus: AppointmentStatus;
        }) => {
        await api.patch(
            `/appointments/${appointmentId}/status`,
            { status: newStatus },
        );

        return { appointmentId, newStatus };
        },

        onSuccess: async ({ appointmentId, newStatus }) => {
        // Atualiza o status no cache sem esperar outra requisição.
        queryClient.setQueryData<Appointment[]>(
            APPOINTMENTS_QUERY_KEY,
            (current = []) =>
            current.map((appointment) =>
                appointment.id === appointmentId
                ? { ...appointment, status: newStatus }
                : appointment,
            ),
        );

        const messages: Record<AppointmentStatus, string> = {
            PENDING: "Agendamento voltou para pendente.",
            CONFIRMED: "Agendamento confirmado com sucesso.",
            CANCELLED: "Agendamento cancelado com sucesso.",
            COMPLETED: "Agendamento marcado como concluído.",
        };

        toast.success("Status atualizado", {
            description: messages[newStatus],
        });

        await invalidateAppointments();
        },

        onError: (error) => {
        console.error(
            "Erro ao atualizar status do agendamento:",
            error,
        );

        toast.error("Não foi possível atualizar o status.", {
            description: "Tente novamente.",
        });
        },
    });

    // Mantém a interface de callbacks usada pelo AppointmentCard.
    const handleDelete = useCallback(
        async (appointment: Appointment) => {
        await deleteMutation.mutateAsync(appointment);
        },
        [deleteMutation],
    );

    const handleStatusChange = useCallback(
        async (
        appointmentId: string,
        newStatus: AppointmentStatus,
        ) => {
        await statusMutation.mutateAsync({
            appointmentId,
            newStatus,
        });
        },
        [statusMutation],
    );

    // Cancelar utiliza a mesma lógica de atualização de status.
    const handleCancel = useCallback(
        async (appointment: Appointment) => {
        await handleStatusChange(appointment.id, "CANCELLED");
        },
        [handleStatusChange],
    );

    // Mantém a função reload para compatibilidade com os componentes.
    const reload = useCallback(async () => {
        await refetch();
    }, [refetch]);

    // Filtra por data, status e pesquisa.
    const filteredAppointments = useMemo(() => {
        const term = search.trim().toLowerCase();

        const today = getTodayKey();
        const yesterday = shiftDateKey(today, -1);
        const last3DaysStart = shiftDateKey(today, -2);
        const last7DaysStart = shiftDateKey(today, -6);

        return appointments
        .filter((appointment) => {
            const matchesStatus =
            status === "ALL" || appointment.status === status;

            const matchesSearch =
            !term ||
            appointment.customerName.toLowerCase().includes(term) ||
            appointment.serviceName.toLowerCase().includes(term) ||
            appointment.customerPhone.includes(term);

            let matchesDate = true;

            switch (dateFilter) {
            case "today":
                matchesDate = appointment.dateKey === today;
                break;

            case "yesterday":
                matchesDate = appointment.dateKey === yesterday;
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
                // Mantém o comportamento anterior.
                matchesDate = true;
                break;

            case "all":
            default:
                matchesDate = true;
                break;
            }

            return matchesStatus && matchesSearch && matchesDate;
        })
        .sort(compareStartTime);
    }, [appointments, dateFilter, search, status]);

    // Estatísticas dos agendamentos.
    const todayKey = getTodayKey();
    const currentMonthPrefix = todayKey.slice(0, 7);

    const stats = useMemo(() => {
        const today = appointments.filter(
        (appointment) =>
            appointment.dateKey === todayKey &&
            appointment.status !== "CANCELLED",
        ).length;

        const confirmed = appointments.filter(
        (appointment) =>
            appointment.dateKey.startsWith(currentMonthPrefix) &&
            appointment.status === "CONFIRMED",
        ).length;

        const pending = appointments.filter(
        (appointment) =>
            appointment.dateKey.startsWith(currentMonthPrefix) &&
            appointment.status === "PENDING",
        ).length;

        const cancelled = appointments.filter(
        (appointment) =>
            appointment.dateKey.startsWith(currentMonthPrefix) &&
            appointment.status === "CANCELLED",
        ).length;

        return {
        today,
        confirmed,
        pending,
        cancelled,
        };
    }, [appointments, currentMonthPrefix, todayKey]);

    return {
        appointments,
        filteredAppointments,
        stats,
        loading,
        reload,
        handleCancel,
        handleStatusChange,
        handleDelete,
    };
}
