"use client";

import {
  Plus,
  Scissors,
} from "lucide-react";

import {
  useState,
} from "react";

import { Button } from "@/components/ui/button";

import { DashboardSidebar } from "@/components/dashboard/sidebar";

import {
    ServiceCard,
} from "@/components/services/service-card";

import {
    ServiceFormDialog,
} from "@/components/services/service-form-dialog";

import {
    DeleteServiceDialog,
} from "@/components/services/delete-service-dialog";

import type {
    Service,
} from "@/components/services/service-types";

import {
    useServices,
} from "@/components/services/use-services";

import { toast } from "sonner";

export default function ServicesPage() {
    const {
        services,
        loading,
        createService,
        updateService,
        deleteService,
    } = useServices();

    const [
        formOpen,
        setFormOpen,
    ] = useState(false);

    const [
        editingService,
        setEditingService,
    ] = useState<Service | null>(
        null,
    );

    const [
        deletingService,
        setDeletingService,
    ] = useState<Service | null>(
        null,
    );

    function handleNewService() {
        setEditingService(
        null,
        );

        setFormOpen(true);
    }

    function handleEditService(
        service: Service,
    ) {
        setEditingService(
        service,
        );

        setFormOpen(true);
    }

    async function handleSubmit(
        formData: FormData,
    ) {
        if (editingService) {
        await updateService(
            editingService.id,
            formData,
        );

        return;
        }

        await createService(
        formData,
        );
    }

    async function handleDelete(
        service: Service,
    ) {
        try {
            await deleteService(
                service.id,
            );

            setDeletingService(null);

            toast.success(
                "Serviço excluído com sucesso.",
                {
                    description: `"${service.name}" foi removido da sua barbearia.`,
                },
            );
        } catch (error) {
            console.error(
                "Erro ao excluir serviço:",
                error,
            );

            toast.error(
                "Não foi possível excluir o serviço.",
                {
                    description:
                        "Tente novamente em alguns instantes.",
                },
            );
        }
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
            {/* Header */}
            <header
                className="
                flex
                flex-col
                gap-4
                border-b
                border-neutral-900
                pb-5
                sm:flex-row
                sm:items-center
                sm:justify-between
                "
            >
                <div className="flex items-center gap-3">
                <div
                    className="
                    flex
                    h-11
                    w-11
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-emerald-950/50
                    text-emerald-400
                    "
                >
                    <Scissors
                    size={22}
                    />
                </div>

                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">
                    Serviços
                    </h1>

                    <p className="text-sm text-neutral-500">
                    Gerencie os serviços da sua barbearia
                    </p>
                </div>
                </div>

                <Button
                type="button"
                onClick={
                    handleNewService
                }
                className="
                    h-11
                    w-full
                    gap-2
                    bg-emerald-500
                    px-5
                    font-semibold
                    text-black
                    hover:bg-emerald-400
                    sm:w-auto
                "
                >
                <Plus size={18} />

                Novo serviço
                </Button>
            </header>

            {/* Conteúdo */}
            {loading ? (
                <div
                className="
                    rounded-2xl
                    border
                    border-neutral-900
                    bg-[#090909]
                    px-6
                    py-12
                    text-center
                "
                >
                <p className="text-sm text-neutral-400">
                    Carregando serviços...
                </p>
                </div>
            ) : services.length === 0 ? (
                <div
                className="
                    rounded-2xl
                    border
                    border-dashed
                    border-neutral-800
                    bg-[#090909]
                    px-6
                    py-16
                    text-center
                "
                >
                <div
                    className="
                    mx-auto
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-emerald-950/50
                    text-emerald-400
                    "
                >
                    <Scissors
                    size={25}
                    />
                </div>

                <h2 className="mt-4 text-base font-semibold text-white">
                    Nenhum serviço cadastrado
                </h2>

                <p className="mx-auto mt-1 max-w-sm text-sm text-neutral-500">
                    Cadastre os serviços que sua barbearia oferece para começar a receber agendamentos.
                </p>

                <Button
                    type="button"
                    onClick={
                    handleNewService
                    }
                    className="
                    mt-5
                    bg-emerald-500
                    font-semibold
                    text-black
                    hover:bg-emerald-400
                    "
                >
                    <Plus size={17} />
                    Criar primeiro serviço
                </Button>
                </div>
            ) : (
                <>
                <div className="flex items-center justify-between">
                    <p className="text-sm text-neutral-500">
                    {services.length}{" "}
                    {services.length === 1
                        ? "serviço"
                        : "serviços"}
                    </p>
                </div>

                <div
                    className="
                    grid
                    grid-cols-1
                    gap-4
                    sm:grid-cols-2
                    xl:grid-cols-3
                    "
                >
                    {services.map(
                    (service) => (
                        <ServiceCard
                        key={
                            service.id
                        }
                        service={
                            service
                        }
                        onEdit={
                            handleEditService
                        }
                        onDelete={
                            setDeletingService
                        }
                        />
                    ),
                    )}
                </div>
                </>
            )}

            {/* Criar / editar */}
            <ServiceFormDialog
                key={`${editingService?.id ?? "new"}-${formOpen}`}
                open={
                formOpen
                }
                onOpenChange={
                setFormOpen
                }
                service={
                editingService
                }
                onSubmit={
                handleSubmit
                }
            />

            {/* Excluir */}
            <DeleteServiceDialog
                service={
                deletingService
                }
                open={
                Boolean(
                    deletingService,
                )
                }
                onOpenChange={(
                open,
                ) => {
                if (!open) {
                    setDeletingService(
                    null,
                    );
                }
                }}
                onConfirm={
                handleDelete
                }
            />
            </div>
        </main>
        </div>
    );
}