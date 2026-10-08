"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

import {
    Copy,
    ExternalLink,
} from "lucide-react";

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

import { Button } from "@/components/ui/button";

interface BarbershopProfile {
    id: string;
    slug: string;
    name: string;
}

export default function HomePage() {
    const { user } = useAuth();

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

    const [
        copying,
        setCopying,
    ] = useState(false);

    useEffect(() => {
        if (!user) {
            return;
        }

        let cancelled = false;

        async function loadBarbershop() {
            try {
                setBarbershopLoading(true);

                const response =
                    await api.get<BarbershopProfile>(
                        "/barbershops/profile",
                    );

                if (!cancelled) {
                    setBarbershop(
                        response.data,
                    );
                }
            } catch (error) {
                if (
                    isAxiosError(error) &&
                    error.response?.status === 404
                ) {
                    router.replace("/setup");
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
    }, [router, user]);

    async function handleCopyLink() {
        if (!barbershop) {
            return;
        }

        const publicUrl =
            typeof window !== "undefined"
                ? `${window.location.origin}/${barbershop.slug}`
                : `/${barbershop.slug}`;

        try {
            setCopying(true);

            await navigator.clipboard.writeText(
                publicUrl,
            );

            toast.success("Link copiado", {
                description:
                    "O link público da sua barbearia foi copiado.",
            });
        } catch {
            toast.error(
                "Não foi possível copiar o link",
            );
        } finally {
            setCopying(false);
        }
    }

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

                toast.success(
                    "Serviço atualizado",
                );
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

                toast.success(
                    "Serviço criado",
                );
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

    if (barbershopLoading) {
        return (
            <div
                className="
                    flex
                    min-h-screen
                    items-center
                    justify-center
                    bg-background
                    text-foreground
                "
            >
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
                {/* Desktop */}
                <DashboardHeader
                    publicUrl={publicUrl}
                />

                {/* Mobile */}
                <div className="grid grid-cols-2 gap-2 md:hidden">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={
                            handleCopyLink
                        }
                        disabled={copying}
                        className="
                            h-10
                            w-full
                            gap-2
                            border-border
                            bg-card
                            px-3
                            text-xs
                            font-medium
                            text-foreground
                            hover:bg-card-hover
                            hover:text-foreground
                        "
                    >
                        <Copy size={15} />

                        {copying
                            ? "Copiando..."
                            : "Copiar link"}
                    </Button>

                    <a
                        href={publicUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            inline-flex
                            h-10
                            w-full
                            items-center
                            justify-center
                            gap-2
                            rounded-md
                            bg-primary
                            px-3
                            text-xs
                            font-semibold
                            text-primary-foreground
                            transition-colors
                            hover:bg-primary-hover
                        "
                    >
                        <ExternalLink
                            size={20}
                        />

                        Ver Meu Site
                    </a>
                </div>

                <WelcomeCard
                    name={user.name}
                />

                <section>
                    <QuickActions
                        onNewAppointment={() =>
                            setAppointmentDialogOpen(
                                true,
                            )
                        }
                        onNewService={() => {
                            setSelectedService(
                                null,
                            );

                            setServiceDialogOpen(
                                true,
                            );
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
                open={
                    appointmentDialogOpen
                }
                onOpenChange={
                    setAppointmentDialogOpen
                }
            />

            <ServiceFormDialog
                open={serviceDialogOpen}
                onOpenChange={(open) => {
                    setServiceDialogOpen(
                        open,
                    );

                    if (!open) {
                        setSelectedService(
                            null,
                        );
                    }
                }}
                service={selectedService}
                onSubmit={
                    handleSubmitService
                }
            />
        </>
    );
}