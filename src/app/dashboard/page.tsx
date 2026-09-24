"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { api } from "@/lib/api";
import { useAuth } from "@/providers/auth-context";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { WelcomeCard } from "@/components/dashboard/welcome-card";
import { MetricCards } from "@/components/dashboard/metric-cards";
import { UpcomingAppointments } from "@/components/dashboard/upcoming-appointments";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { MobileBottomNav } from "@/components/dashboard/mobile-bottom-nav";
import { NewAppointmentDialog } from "@/components/dashboard/new-appointment/new-appointment-dialog";

interface BarbershopProfile {
    id: string;
    slug: string;
    name: string;
}

export default function HomePage() {
    const { user, loading: authLoading } = useAuth();

    const router = useRouter();

    const [
        appointmentDialogOpen,
        setAppointmentDialogOpen,
    ] = useState(false);

    const [
        barbershop,
        setBarbershop,
    ] = useState<BarbershopProfile | null>(null);

    const [
        barbershopLoading,
        setBarbershopLoading,
    ] = useState(true);

    useEffect(() => {
        if (authLoading || !user) {
            return;
        }

        let cancelled = false;

        async function loadBarbershop() {
            try {
                setBarbershopLoading(true);

                const response = await api.get<BarbershopProfile>(
                    "/barbershops/profile",
                );

                if (!cancelled) {
                setBarbershop(response.data);
                }
            } catch (error: unknown) {
                if (!cancelled) {
                    toast.error(
                        "Não foi possível carregar sua barbearia",
                    );
                    console.log(error)
                }
            } finally {
                if (!cancelled) {
                    setBarbershopLoading(false);
                }
            }
        }

        void loadBarbershop();

        return () => {
        cancelled = true;
        };
    }, [authLoading, user]);

    if (
        authLoading ||
        barbershopLoading
    ) {
        return (
        <div className="flex min-h-screen items-center justify-center bg-[#050505] text-white">
            Carregando...
        </div>
        );
    }

    if (!user || !barbershop) {
        return null;
    }

    const publicUrl =
        typeof window !== "undefined"
        ? `${window.location.origin}/${barbershop.slug}`
        : `/${barbershop.slug}`;

    return (
        <>
        <div className="space-y-6">
            <DashboardHeader
            publicUrl={publicUrl}
            />

            <div className="space-y-4">
            <WelcomeCard
                name={user.name}
            />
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
            onOpenChange={
            setAppointmentDialogOpen
            }
        />
        </>
    );
}