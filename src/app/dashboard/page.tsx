"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { useAuth } from "@/providers/auth-context";

import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { WelcomeCard } from "@/components/dashboard/welcome-card";
import { WhatsAppCard } from "@/components/dashboard/whatsapp-card";
import { MetricCards } from "@/components/dashboard/metric-cards";
import { UpcomingAppointments } from "@/components/dashboard/upcoming-appointments";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { MobileBottomNav } from "@/components/dashboard/mobile-bottom-nav";
import { NewAppointmentDialog } from "@/components/dashboard/new-appointment/new-appointment-dialog";

export default function HomePage() {
    const {
        user,
        loading,
    } = useAuth();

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
        <div className="min-h-screen bg-[#050505] text-white">

            <DashboardSidebar />

            <main className="md:ml-64">
                <div className="mx-auto max-w-6xl px-4 py-5 pb-28 md:px-8 md:py-8 md:pb-8">

                    <DashboardHeader />

                    <div className="space-y-4">
                        <WelcomeCard
                            name={user.name}
                        />

                        <WhatsAppCard />
                    </div>

                    <section className="mt-6">
                        <QuickActions
                            onNewAppointment={() =>
                                setAppointmentDialogOpen(true)
                            }
                            onViewAppointments={() =>
                                router.push(
                                    "/dashboard/appointments"
                                )
                            }
                        />
                    </section>

                    <section className="mt-6">
                        <UpcomingAppointments />
                    </section>

                    <section className="mt-6">
                        <MetricCards />
                    </section>
                </div>
            </main>

            <MobileBottomNav
                onNewAppointment={() =>
                    setAppointmentDialogOpen(true)
                }
            />

            <NewAppointmentDialog
                open={appointmentDialogOpen}
                onOpenChange={
                    setAppointmentDialogOpen
                }
            />
        </div>
    );
}