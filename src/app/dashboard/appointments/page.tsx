"use client";

import { useMemo, useState } from "react";

import {
    AppointmentsHeader,
} from "@/components/appointments/appointments-header";

import {
    AppointmentsStats,
} from "@/components/appointments/appointments-stats";

import {
    AppointmentsFilters,
    DateFilter,
} from "@/components/appointments/appointments-filters";

import {
    Appointment,
} from "@/components/appointments/appointment-card";

import {
    AppointmentList,
} from "@/components/appointments/appointment-list";

import { DashboardSidebar } from "@/components/dashboard/sidebar";

const appointments: Appointment[] = [
    {
        id: "1",
        customerName: "Dia de Vacinação",
        customerPhone: "34534534543",
        date: "11/09",
        time: "15:45",
        serviceName: "Corte + Barba",
        duration: 45,
        price: 45,
        status: "COMPLETED",
        paymentMethod: "Auto",
    },
    {
        id: "2",
        customerName: "Dia de Vacinação",
        customerPhone: "34534534543",
        date: "09/09",
        time: "15:00",
        serviceName: "Corte + Barba",
        duration: 45,
        price: 45,
        status: "COMPLETED",
        paymentMethod: "Auto",
    },
];

export default function AppointmentsPage() {
    const [dateFilter, setDateFilter] =
        useState<DateFilter>("all");

    const [status, setStatus] =
        useState("ALL");

    const [search, setSearch] =
        useState("");

    const filteredAppointments = useMemo(() => {
        const term = search
            .trim()
            .toLowerCase();

        return appointments.filter(
            (appointment) => {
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
                    appointment.customerPhone
                        .includes(term);

                return (
                    matchesStatus &&
                    matchesSearch
                );
            }
        );
    }, [search, status]);

    function handleNewAppointment() {
        console.log("Novo agendamento");
    }

    return (
        <div className="min-h-screen bg-[#050505] text-white">
            <DashboardSidebar />
            <main className="md:ml-64">
                <div
                    className="
                        mx-auto
                        max-w-7xl
                        space-y-6
                        px-4
                        py-5
                        md:px-8
                        md:py-8
                    "
                >
                    <AppointmentsHeader
                        onNewAppointment={
                            handleNewAppointment
                        }
                    />

                    <AppointmentsStats />

                    <AppointmentsFilters
                        dateFilter={dateFilter}
                        onDateFilterChange={
                            setDateFilter
                        }
                        status={status}
                        onStatusChange={
                            setStatus
                        }
                        search={search}
                        onSearchChange={
                            setSearch
                        }
                        total={
                            filteredAppointments.length
                        }
                    />

                    <AppointmentList
                        appointments={
                            filteredAppointments
                        }
                    />
                </div>
            </main>
        </div>
    );
}