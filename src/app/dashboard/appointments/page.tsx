"use client";

import {
    useState,
} from "react";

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
    AppointmentList,
} from "@/components/appointments/appointment-list";

import {
    useAppointments,
} from "@/components/appointments/use-appointments";

import { DashboardSidebar } from "@/components/dashboard/sidebar";

import {
    NewAppointmentDialog,
} from "@/components/dashboard/new-appointment/new-appointment-dialog";

export default function AppointmentsPage() {
    const [
        appointmentDialogOpen,
        setAppointmentDialogOpen,
    ] = useState(false);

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
        filteredAppointments,
        stats,
        loading,
        handleCancel,
    } = useAppointments({
        dateFilter,
        status,
        search,
    });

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
                        onNewAppointment={() =>
                            setAppointmentDialogOpen(
                                true
                            )
                        }
                    />

                    <NewAppointmentDialog
                        open={
                            appointmentDialogOpen
                        }
                        onOpenChange={
                            setAppointmentDialogOpen
                        }
                    />

                    <AppointmentsStats
                        today={stats.today}
                        confirmed={
                            stats.confirmed
                        }
                        pending={
                            stats.pending
                        }
                        cancelled={
                            stats.cancelled
                        }
                    />

                    <AppointmentsFilters
                        dateFilter={
                            dateFilter
                        }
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
                            onCancel={handleCancel}
                        />
                    )}
                </div>
            </main>
        </div>
    );
}