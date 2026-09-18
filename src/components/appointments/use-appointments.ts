"use client";

import {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";

import { api } from "@/lib/api";

import {
    Appointment,
} from "./appointment-types";

import {
    ApiAppointment,
    formatDate,
    formatTime,
    getDateKey,
    getTodayKey,
    shiftDateKey,
} from "./appointment-utils";

import {
    DateFilter,
} from "./appointments-filters";

interface UseAppointmentsParams {
    dateFilter: DateFilter;
    status: string;
    search: string;
}

function normalizeAppointment(
    appointment: ApiAppointment
): Appointment {
    const services =
        appointment.services.map(
            (service) => ({
                id: service.id,
                serviceId: service.serviceId,
                name:
                    service.serviceNameSnapshot,
                price:
                    Number(
                        service.servicePriceSnapshot
                    ),
                duration:
                    service.durationMinutesSnapshot,
            })
        );

    const totalDuration =
        services.reduce(
            (total, service) =>
                total + service.duration,
            0
        );

    const totalPrice =
        services.reduce(
            (total, service) =>
                total + service.price,
            0
        );

    return {
        id: appointment.id,

        customerName:
            appointment.customer.name,

        customerPhone:
            appointment.customer.phone,

        date: formatDate(
            appointment.startAt
        ),

        dateKey: getDateKey(
            appointment.startAt
        ),

        time: formatTime(
            appointment.startAt
        ),

        startAt:
            appointment.startAt,

        endAt:
            appointment.endAt,

        serviceName:
            services
                .map(
                    (service) =>
                        service.name
                )
                .join(" + "),

        duration:
            totalDuration,

        price:
            totalPrice,

        status:
            appointment.status,

        paymentMethod:
            appointment.paymentMethod ??
            undefined,

        services,
    };
}

export function useAppointments({
    dateFilter,
    status,
    search,
}: UseAppointmentsParams) {
    const [
        appointments,
        setAppointments,
    ] = useState<Appointment[]>([]);

    const [
        loading,
        setLoading,
    ] = useState(true);

    const loadAppointments =
        useCallback(async () => {
            try {
                const response =
                    await api.get<
                        ApiAppointment[]
                    >("/appointments");

                const normalized =
                    response.data
                        .map(
                            normalizeAppointment
                        )
                        .sort(
                            (a, b) =>
                                new Date(
                                    a.startAt
                                ).getTime() -
                                new Date(
                                    b.startAt
                                ).getTime()
                        );

                setAppointments(
                    normalized
                );
            } catch (error) {
                console.error(
                    "Erro ao carregar agendamentos:",
                    error
                );
            } finally {
                setLoading(false);
            }
        }, []);

    useEffect(() => {
        const initialLoad =
            window.setTimeout(() => {
                void loadAppointments();
            }, 0);

        const interval =
            window.setInterval(() => {
                void loadAppointments();
            }, 30_000);

        return () => {
            window.clearTimeout(
                initialLoad
            );

            window.clearInterval(
                interval
            );
        };
    }, [loadAppointments]);

    const filteredAppointments =
        useMemo(() => {
            const term =
                search
                    .trim()
                    .toLowerCase();

            const today =
                getTodayKey();

            const yesterday =
                shiftDateKey(
                    today,
                    -1
                );

            const last3DaysStart =
                shiftDateKey(
                    today,
                    -2
                );

            const last7DaysStart =
                shiftDateKey(
                    today,
                    -6
                );

            return appointments.filter(
                (appointment) => {
                    const matchesStatus =
                        status === "ALL" ||
                        appointment.status ===
                            status;

                    const matchesSearch =
                        !term ||
                        appointment.customerName
                            .toLowerCase()
                            .includes(term) ||
                        appointment.serviceName
                            .toLowerCase()
                            .includes(term) ||
                        appointment.customerPhone
                            .includes(term);

                    let matchesDate =
                        true;

                    switch (dateFilter) {
                        case "today":
                            matchesDate =
                                appointment.dateKey ===
                                today;
                            break;

                        case "yesterday":
                            matchesDate =
                                appointment.dateKey ===
                                yesterday;
                            break;

                        case "last3":
                            matchesDate =
                                appointment.dateKey >=
                                    last3DaysStart &&
                                appointment.dateKey <=
                                    today;
                            break;

                        case "last7":
                            matchesDate =
                                appointment.dateKey >=
                                    last7DaysStart &&
                                appointment.dateKey <=
                                    today;
                            break;

                        case "custom":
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
                }
            );
        }, [
            appointments,
            dateFilter,
            search,
            status,
        ]);

    const todayKey =
        getTodayKey();

    const currentMonthPrefix =
        todayKey.slice(0, 7);

    const stats = useMemo(() => {
        const today =
            appointments.filter(
                (appointment) =>
                    appointment.dateKey ===
                        todayKey &&
                    appointment.status !==
                        "CANCELLED"
            ).length;

        const confirmed =
            appointments.filter(
                (appointment) =>
                    appointment.dateKey.startsWith(
                        currentMonthPrefix
                    ) &&
                    appointment.status ===
                        "CONFIRMED"
            ).length;

        const pending =
            appointments.filter(
                (appointment) =>
                    appointment.dateKey.startsWith(
                        currentMonthPrefix
                    ) &&
                    appointment.status ===
                        "PENDING"
            ).length;

        const cancelled =
            appointments.filter(
                (appointment) =>
                    appointment.dateKey.startsWith(
                        currentMonthPrefix
                    ) &&
                    appointment.status ===
                        "CANCELLED"
            ).length;

        return {
            today,
            confirmed,
            pending,
            cancelled,
        };
    }, [
        appointments,
        currentMonthPrefix,
        todayKey,
    ]);

    const handleCancel =
        useCallback(
            async (
                appointment: Appointment
            ) => {
                try {
                    await api.patch(
                        `/appointments/${appointment.id}/status`,
                        {
                            status: "CANCELLED",
                        }
                    );

                    setAppointments(
                        (current) =>
                            current.map(
                                (item) =>
                                    item.id ===
                                    appointment.id
                                        ? {
                                            ...item,
                                            status:
                                                "CANCELLED",
                                        }
                                    : item
                            )
                    );
                } catch (error) {
                    console.error(
                        "Erro ao cancelar agendamento:",
                        error
                    );

                    throw error;
                }
            },
            []
        );

    return {
        appointments,
        filteredAppointments,
        stats,
        loading,
        reload: loadAppointments,
        handleCancel,
    };
}