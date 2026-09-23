"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { useAuth } from "@/providers/auth-context";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { WelcomeCard } from "@/components/dashboard/welcome-card";
import { MetricCards } from "@/components/dashboard/metric-cards";
import { UpcomingAppointments } from "@/components/dashboard/upcoming-appointments";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { MobileBottomNav } from "@/components/dashboard/mobile-bottom-nav";
import { NewAppointmentDialog } from "@/components/dashboard/new-appointment/new-appointment-dialog";

export default function HomePage() {
    const { user, loading } = useAuth();

    const [appointmentDialogOpen, setAppointmentDialogOpen] =
        useState(false);

    const router = useRouter();

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#050505] text-white">
                Carregando...
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <>
            <div className="space-y-6">
                <DashboardHeader />

                <div className="space-y-4">
                    <WelcomeCard name={user.name} />
                </div>

                <section>
                    <QuickActions
                        onNewAppointment={() =>
                            setAppointmentDialogOpen(true)
                        }
                        onViewAppointments={() =>
                            router.push(
                                "/dashboard/appointments",
                            )
                        }
                    />
                </section>

                <section>
                    <UpcomingAppointments />
                </section>

                <section>
                    <MetricCards />
                </section>
            </div>

            <MobileBottomNav
                onNewAppointment={() =>
                    setAppointmentDialogOpen(true)
                }
            />

            <NewAppointmentDialog
                open={appointmentDialogOpen}
                onOpenChange={setAppointmentDialogOpen}
            />
        </>
    );
}