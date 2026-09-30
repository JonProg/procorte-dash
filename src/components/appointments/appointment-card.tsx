"use client";

import { useState } from "react";

import {
    CalendarDays,
    Clock3,
    Eye,
    MoreHorizontal,
    Phone,
    Trash2,
    Check,
    Loader2,
    X,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";

import { AppointmentDetailsDialog } from "./appointment-details-dialog";

import type {
    Appointment,
    AppointmentStatus,
} from "./appointment-types";

interface AppointmentCardProps {
    appointment: Appointment;

    onCancel?: (
        appointment: Appointment,
    ) => void | Promise<void>;

    onDelete?: (
        appointment: Appointment,
    ) => void | Promise<void>;

    onStatusChange?: (
        appointmentId: string,
        status: AppointmentStatus,
    ) => void | Promise<void>;
}

const statusConfig = {
    PENDING: {
        label: "Pendente",
        className:
            "border-yellow-500/20 bg-yellow-500/5 text-yellow-400",
    },

    CONFIRMED: {
        label: "Confirmado",
        className:
            "border-blue-500/20 bg-blue-500/5 text-blue-400",
    },

    COMPLETED: {
        label: "Concluído",
        className:
            "border-emerald-500/30 bg-emerald-500/5 text-emerald-400",
    },

    CANCELLED: {
        label: "Cancelado",
        className:
            "border-red-500/20 bg-red-500/5 text-red-400",
    },
};

function getPaymentMethodLabel(
    paymentMethod?: string,
) {
    switch (paymentMethod) {
        case "PIX":
            return "Pix";

        case "CARD":
            return "Cartão";

        case "CASH":
            return "Dinheiro";

        default:
            return paymentMethod;
    }
}

export function AppointmentCard({
    appointment,
    onCancel,
    onDelete,
    onStatusChange,
}: AppointmentCardProps) {
    const [
        cancelDialogOpen,
        setCancelDialogOpen,
    ] = useState(false);

    const [
        deleteDialogOpen,
        setDeleteDialogOpen,
    ] = useState(false);

    const [
        cancelling,
        setCancelling,
    ] = useState(false);

    const [
        deleting,
        setDeleting,
    ] = useState(false);

    const [
        detailsDialogOpen,
        setDetailsDialogOpen,
    ] = useState(false);

    const [confirming, setConfirming] = useState(false);

    const status = statusConfig[appointment.status];

    const initial =
        appointment.customerName
            .charAt(0)
            .toUpperCase();

    const canCancel =
        appointment.status ===
            "PENDING" ||
        appointment.status ===
            "CONFIRMED";

    async function handleCancel() {
        if (!onCancel || cancelling) {
            return;
        }

        try {
            setCancelling(true);

            await onCancel(
                appointment,
            );

            setCancelDialogOpen(false);
        } finally {
            setCancelling(false);
        }
    }

    async function handleDelete() {
        if (!onDelete || deleting) {
            return;
        }

        try {
            setDeleting(true);

            await onDelete(
                appointment,
            );

            setDeleteDialogOpen(false);
        } finally {
            setDeleting(false);
        }
    }

    async function handleConfirm() {
        if (!onStatusChange || appointment.status !== "PENDING") {
            return;
        }

        try {
            setConfirming(true);

            await onStatusChange(
                appointment.id,
                "CONFIRMED",
            );
        } finally {
            setConfirming(false);
        }
    }

    return (
        <>
            <div
                className="
                    rounded-2xl
                    border
                    border-neutral-900
                    bg-[#090909]
                    p-4
                    transition
                    hover:border-emerald-500/30
                    sm:p-5
                "
            >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
                    {/* Cliente */}
                    <div className="flex min-w-0 items-center gap-3 lg:w-[27%]">
                        <div
                            className="
                                flex
                                h-11
                                w-11
                                shrink-0
                                items-center
                                justify-center
                                rounded-full
                                bg-emerald-950/50
                                text-sm
                                font-semibold
                                text-emerald-400
                            "
                        >
                            {initial}
                        </div>

                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-white">
                                {
                                    appointment.customerName
                                }
                            </p>

                            <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
                                <Phone size={13} />

                                <span className="truncate">
                                    {
                                        appointment.customerPhone
                                    }
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Data e horário */}
                    <div className="flex items-center gap-5 lg:w-[17%]">
                        <div>
                            <div className="flex items-center gap-2 text-xs text-neutral-500">
                                <CalendarDays
                                    size={15}
                                />

                                {appointment.date}
                            </div>

                            <div className="mt-1 flex items-center gap-2">
                                <Clock3
                                    size={16}
                                    className="text-emerald-500"
                                />

                                <span className="text-lg font-bold text-white">
                                    {
                                        appointment.time
                                    }
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Serviço */}
                    <div className="min-w-0 lg:w-[25%]">
                        <p className="truncate text-sm font-semibold text-white">
                            {
                                appointment.serviceName
                            }
                        </p>

                        <div className="mt-1 flex items-center gap-2 text-xs">
                            <span className="text-neutral-500">
                                {
                                    appointment.duration
                                }{" "}
                                min
                            </span>

                            <span className="text-neutral-700">
                                •
                            </span>

                            <span className="font-semibold text-emerald-400">
                                R${" "}
                                {appointment.price
                                    .toFixed(2)
                                    .replace(
                                        ".",
                                        ",",
                                    )}
                            </span>
                        </div>
                    </div>

                    {/* Status */}
                    <div className="flex items-center gap-3 lg:ml-auto">
                        <div className="space-y-1.5">
                            <div
                                className={`
                                    inline-flex
                                    items-center
                                    gap-2
                                    rounded-full
                                    border
                                    px-3
                                    py-1.5
                                    text-xs
                                    font-semibold
                                    ${status.className}
                                `}
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-current" />

                                {status.label}
                            </div>

                            {appointment.paymentMethod && (
                                <div className="flex items-center gap-1.5 text-[11px] text-neutral-500">
                                    <span>
                                        {getPaymentMethodLabel(
                                            appointment.paymentMethod,
                                        )}
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Ações */}
                        <div className="ml-auto flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() =>
                                    setDetailsDialogOpen(
                                        true,
                                    )
                                }
                                className="
                                    inline-flex
                                    h-10
                                    w-34
                                    items-center
                                    justify-center
                                    gap-2
                                    rounded-xl
                                    border
                                    border-neutral-800
                                    bg-black
                                    px-4
                                    mx-4
                                    text-sm
                                    font-medium
                                    text-white
                                    transition
                                    hover:border-neutral-700
                                "
                            >
                                <Eye size={16} />

                                <span className="text-[12px]">
                                    Ver detalhes
                                </span>
                            </button>

                            {appointment.status === "PENDING" && onStatusChange && (
                                <Button
                                    type="button"
                                    onClick={handleConfirm}
                                    disabled={confirming}
                                    className="
                                        gap-2
                                        bg-emerald-500
                                        text-black
                                        hover:bg-emerald-400
                                        disabled:cursor-not-allowed
                                        disabled:opacity-60
                                    "
                                >
                                    {confirming ? (
                                        <>
                                            <Loader2
                                                size={16}
                                                className="animate-spin"
                                            />
                                            Aceitando...
                                        </>
                                    ) : (
                                        <>
                                            <Check size={16} />
                                            Aceitar
                                        </>
                                    )}
                                </Button>
                            )}

                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    className="
                                        flex
                                        h-10
                                        w-10
                                        items-center
                                        justify-center
                                        rounded-xl
                                        text-neutral-500
                                        transition
                                        hover:bg-neutral-900
                                        hover:text-white
                                    "
                                >
                                    <MoreHorizontal size={18} />
                                </DropdownMenuTrigger>

                                <DropdownMenuContent
                                    align="end"
                                    className="
                                        w-48
                                        border-neutral-800
                                        bg-[#101010]
                                        text-white
                                    "
                                >
                                    {onDelete && (
                                        <DropdownMenuItem
                                            onClick={() =>
                                                setDeleteDialogOpen(
                                                    true,
                                                )
                                            }
                                            className="
                                                cursor-pointer
                                                text-red-400
                                                focus:bg-red-500/10
                                                focus:text-red-400
                                            "
                                        >
                                            <Trash2
                                                size={16}
                                            />
                                            Excluir
                                        </DropdownMenuItem>
                                    )}

                                    {canCancel &&
                                        onCancel && (
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    setCancelDialogOpen(
                                                        true,
                                                    )
                                                }
                                                className="
                                                    cursor-pointer
                                                    text-orange-400
                                                    focus:bg-orange-500/10
                                                    focus:text-orange-400
                                                "
                                            >
                                                <X
                                                    size={16}
                                                />
                                                Cancelar
                                            </DropdownMenuItem>
                                        )}

                                    {!canCancel && (
                                        <DropdownMenuItem
                                            disabled
                                            className="text-neutral-600"
                                        >
                                            Agendamento encerrado
                                        </DropdownMenuItem>
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </div>

            {/* Dialog cancelar */}
            <Dialog
                open={cancelDialogOpen}
                onOpenChange={
                    setCancelDialogOpen
                }
            >
                <DialogContent
                    className="
                        w-[calc(100%-2rem)]
                        sm:max-w-110
                        max-w-md
                        p-8
                        border
                        border-neutral-800
                        bg-[#0b0b0b]
                        text-white
                    "
                >
                    <DialogHeader>
                        <DialogTitle className="text-[16px] font-medium">
                            Cancelar agendamento?
                        </DialogTitle>

                        <DialogDescription className="pt-2 text-sm leading-6 text-neutral-400">
                            O agendamento de{" "}
                            {
                                appointment.customerName
                            }{" "}
                            será cancelado e o cliente poderá ser notificado pelo WhatsApp.
                        </DialogDescription>
                    </DialogHeader>

                    <DialogFooter className="gap-2">
                        <Button
                            type="button"
                            variant="default"
                            disabled={
                                cancelling
                            }
                            onClick={() =>
                                setCancelDialogOpen(
                                    false,
                                )
                            }
                            className="
                                text-white
                                hover:bg-neutral-900
                                hover:text-white
                                font-medium
                                text-[13px]
                                p-5
                            "
                        >
                            Voltar
                        </Button>

                        <Button
                            type="button"
                            disabled={
                                cancelling
                            }
                            onClick={
                                handleCancel
                            }
                            className="
                                bg-red-500
                                text-white
                                hover:bg-red-600
                                font-medium
                                text-[13px]
                                p-5
                            "
                        >
                            {cancelling
                                ? "Cancelando..."
                                : "Cancelar agendamento"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Dialog excluir */}
            <Dialog
                open={deleteDialogOpen}
                onOpenChange={
                    setDeleteDialogOpen
                }
            >
                <DialogContent
                    className="
                        w-[calc(100%-2rem)]
                        max-w-md
                        border
                        border-neutral-800
                        bg-[#0b0b0b]
                        text-white
                    "
                >
                    <DialogHeader>
                        <DialogTitle className="text-base font-semibold">
                            Excluir agendamento?
                        </DialogTitle>

                        <DialogDescription className="pt-2 text-sm leading-6 text-neutral-400">
                            Esta ação removerá definitivamente o agendamento de{" "}
                            <span className="font-medium text-white">
                                {
                                    appointment.customerName
                                }
                            </span>
                            . Essa ação não pode ser desfeita.
                        </DialogDescription>
                    </DialogHeader>

                    <DialogFooter className="gap-2">
                        <Button
                            type="button"
                            variant="ghost"
                            disabled={deleting}
                            onClick={() =>
                                setDeleteDialogOpen(
                                    false,
                                )
                            }
                            className="
                                h-11
                                px-5
                                text-sm
                                text-neutral-400
                                hover:bg-neutral-900
                                hover:text-white
                            "
                        >
                            Voltar
                        </Button>

                        <Button
                            type="button"
                            disabled={deleting}
                            onClick={
                                handleDelete
                            }
                            className="
                                h-11
                                bg-red-500
                                px-5
                                text-sm
                                font-semibold
                                text-white
                                hover:bg-red-600
                            "
                        >
                            {deleting
                                ? "Excluindo..."
                                : "Excluir agendamento"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Detalhes */}
            <AppointmentDetailsDialog
                appointment={appointment}
                open={detailsDialogOpen}
                onOpenChange={
                    setDetailsDialogOpen
                }
                onStatusChange={
                    onStatusChange
                }
            />
        </>
    );
}