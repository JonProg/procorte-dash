"use client";

import { Plus, Scissors } from "lucide-react";

import { useState } from "react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { ServiceCard } from "@/components/services/service-card";

import { ServiceFormDialog } from "@/components/services/service-form-dialog";

import { DeleteServiceDialog } from "@/components/services/delete-service-dialog";

import type { Service } from "@/components/services/service-types";

import { useServices } from "@/components/services/use-services";

export default function ServicesPage() {
    const {
        services,
        loading,
        createService,
        updateService,
        deleteService,
    } = useServices();

    const [formOpen, setFormOpen] = useState(false);

    const [editingService, setEditingService] =
        useState<Service | null>(null);

    const [deletingService, setDeletingService] =
        useState<Service | null>(null);

    function handleNewService() {
        setEditingService(null);
        setFormOpen(true);
    }

    function handleEditService(service: Service) {
        setEditingService(service);
        setFormOpen(true);
    }

    async function handleSubmit(formData: FormData) {
        if (editingService) {
            await updateService(
                editingService.id,
                formData,
            );

            return;
        }

        await createService(formData);
    }

    async function handleDelete(service: Service) {
        try {
            await deleteService(service.id);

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
        <div className="space-y-6">
            {/* ============================================ */}
            {/* HEADER DESKTOP */}
            {/* ============================================ */}

            <header
                className="
                    hidden
                    border-b
                    border-border
                    pb-5
                    md:flex
                    md:items-center
                    md:justify-between
                    md:gap-4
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
                            bg-primary/20
                            text-primary
                        "
                    >
                        <Scissors size={22} />
                    </div>

                    <div>
                        <h1
                            className="
                                text-2xl
                                font-bold
                                tracking-tight
                                text-foreground
                            "
                        >
                            Serviços
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Gerencie os serviços da sua barbearia.
                        </p>
                    </div>
                </div>

                <Button
                    type="button"
                    onClick={handleNewService}
                    className="
                        h-11
                        w-auto
                        gap-2
                        bg-primary
                        px-5
                        text-sm
                        font-medium
                        text-primary-foreground
                        transition-colors
                        hover:bg-primary-hover
                    "
                >
                    <Plus size={18} />
                    Novo serviço
                </Button>
            </header>

            {/* ============================================ */}
            {/* AÇÃO MOBILE */}
            {/* ============================================ */}

            <div className="flex justify-end md:hidden">
                <Button
                    type="button"
                    onClick={handleNewService}
                    className="
                        h-10
                        w-full
                        gap-2
                        rounded-xl
                        bg-primary
                        px-4
                        text-sm
                        font-semibold
                        text-primary-foreground
                        transition-colors
                        hover:bg-primary-hover
                    "
                >
                    <Plus size={17} />
                    Novo serviço
                </Button>
            </div>

            {/* ============================================ */}
            {/* CONTEÚDO */}
            {/* ============================================ */}

            {loading ? (
                <div
                    className="
                        rounded-2xl
                        border
                        border-border
                        bg-card
                        px-6
                        py-12
                        text-center
                    "
                >
                    <p className="text-sm text-muted-foreground">
                        Carregando serviços...
                    </p>
                </div>
            ) : services.length === 0 ? (
                <div
                    className="
                        rounded-2xl
                        border
                        border-dashed
                        border-border
                        bg-card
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
                            bg-primary/10
                            text-primary
                        "
                    >
                        <Scissors size={25} />
                    </div>

                    <h2
                        className="
                            mt-4
                            text-base
                            font-semibold
                            text-foreground
                        "
                    >
                        Nenhum serviço cadastrado
                    </h2>

                    <p
                        className="
                            mx-auto
                            mt-1
                            max-w-sm
                            text-sm
                            text-muted-foreground
                        "
                    >
                        Cadastre os serviços que sua barbearia oferece
                        para começar a receber agendamentos.
                    </p>

                    <Button
                        type="button"
                        onClick={handleNewService}
                        className="
                            mt-5
                            gap-2
                            bg-primary
                            font-semibold
                            text-primary-foreground
                            transition-colors
                            hover:bg-primary-hover
                        "
                    >
                        <Plus size={17} />
                        Criar primeiro serviço
                    </Button>
                </div>
            ) : (
                <>
                    {/* Contagem */}

                    <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                            {services.length}{" "}
                            {services.length === 1
                                ? "serviço"
                                : "serviços"}
                        </p>
                    </div>

                    {/* Grid */}

                    <div
                        className="
                            grid
                            grid-cols-1
                            gap-4
                            sm:grid-cols-2
                            xl:grid-cols-3
                        "
                    >
                        {services.map((service) => (
                            <ServiceCard
                                key={service.id}
                                service={service}
                                onEdit={handleEditService}
                                onDelete={setDeletingService}
                            />
                        ))}
                    </div>
                </>
            )}

            {/* ============================================ */}
            {/* CRIAR / EDITAR */}
            {/* ============================================ */}

            <ServiceFormDialog
                key={`${editingService?.id ?? "new"}-${formOpen}`}
                open={formOpen}
                onOpenChange={setFormOpen}
                service={editingService}
                onSubmit={handleSubmit}
            />

            {/* ============================================ */}
            {/* EXCLUIR */}
            {/* ============================================ */}

            <DeleteServiceDialog
                service={deletingService}
                open={Boolean(deletingService)}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeletingService(null);
                    }
                }}
                onConfirm={handleDelete}
            />
        </div>
    );
}