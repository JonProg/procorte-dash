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

import { NewAppointmentDialog } from "@/components/dashboard/new-appointment/new-appointment-dialog";
import { ServiceFormDialog } from "@/components/services/service-form-dialog";

import type { Service } from "@/components/services/service-types";
import { isAxiosError } from "axios";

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
        serviceDialogOpen,
        setServiceDialogOpen,
    ] = useState(false);

    const [
        selectedService,
        setSelectedService,
    ] = useState<Service | null>(null);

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
            } catch (error) {
                if (
                    isAxiosError(error) &&
                    error.response?.status === 404
                ) {
                    router.replace("/setup",);

                    return;
                }

                if (!cancelled) {
                    toast.error(
                        "Não foi possível carregar sua barbearia",
                    );

                    console.error(error);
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
    }, [authLoading, router, user]);

    async function handleSubmitService(
        formData: FormData,
    ) {
        try {
            if (selectedService) {
                await api.patch(
                    `/services/${selectedService.id}`,
                    formData,
                    {
                        headers: {
                            "Content-Type":
                                "multipart/form-data",
                        },
                    },
                );

                toast.success("Serviço atualizado");
            } else {
                await api.post(
                    "/services",
                    formData,
                    {
                        headers: {
                            "Content-Type":
                                "multipart/form-data",
                        },
                    },
                );

                toast.success("Serviço criado");
            }

            setServiceDialogOpen(false);
            setSelectedService(null);
        } catch (error) {
            console.error(
                "Erro ao salvar serviço:",
                error,
            );

            toast.error(
                "Não foi possível salvar o serviço.",
            );

            throw error;
        }
    }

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
                <div className="hidden md:block">
                    <DashboardHeader
                        publicUrl={publicUrl}
                    />
                </div>

                <WelcomeCard
                    name={user.name}
                />

                <section>
                    <QuickActions
                        onNewAppointment={() =>
                            setAppointmentDialogOpen(true)
                        }
                        onNewService={() => {
                            setSelectedService(null);
                            setServiceDialogOpen(true);
                        }}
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

            <NewAppointmentDialog
                open={appointmentDialogOpen}
                onOpenChange={
                    setAppointmentDialogOpen
                }
            />

            <ServiceFormDialog
                open={serviceDialogOpen}
                onOpenChange={(open) => {
                    setServiceDialogOpen(open);

                    if (!open) {
                        setSelectedService(null);
                    }
                }}
                service={selectedService}
                onSubmit={handleSubmitService}
            />
        </>
    );
}