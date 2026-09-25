"use client";

import {
    AppointmentsHeader,
} from "@/components/appointments/appointments-header";

import {
    AppointmentsStats,
} from "@/components/appointments/appointments-stats";

import {
    AppointmentsFilters,
    type DateFilter,
} from "@/components/appointments/appointments-filters";

import {
    AppointmentList,
} from "@/components/appointments/appointment-list";

import {
    useAppointments,
} from "@/components/appointments/use-appointments";

import {
    useDashboardAppointment,
} from "@/providers/dashboard-appointment-context";

import { useState } from "react";

export default function AppointmentsPage() {
    const [
        dateFilter,
        setDateFilter,
    ] = useState<DateFilter>("all");

    const [
        status,
        setStatus,
    ] = useState("ALL");

    const [
        search,
        setSearch,
    ] = useState("");

    const {
        openNewAppointment,
    } = useDashboardAppointment();

    const {
        filteredAppointments,
        stats,
        loading,
        handleCancel,
        handleStatusChange,
    } = useAppointments({
        dateFilter,
        status,
        search,
    });

    return (
        <div className="space-y-6">
            <div className="hidden md:block">
                <AppointmentsHeader
                    onNewAppointment={
                    openNewAppointment
                    }
                />
            </div>

            <AppointmentsStats
                today={stats.today}
                confirmed={stats.confirmed}
                pending={stats.pending}
                cancelled={stats.cancelled}
            />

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

            {loading ? (
                <div className="rounded-2xl border border-neutral-900 bg-[#090909] px-6 py-12 text-center">
                <p className="text-sm text-neutral-400">
                    Carregando agendamentos...
                </p>
                </div>
            ) : (
                <AppointmentList
                appointments={
                    filteredAppointments
                }
                onCancel={
                    handleCancel
                }
                onStatusChange={
                    handleStatusChange
                }
                />
            )}
        </div>
    );
}