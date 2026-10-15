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
            "border-warning/30 bg-warning/10 text-warning",
    },

    CONFIRMED: {
        label: "Confirmado",
        className:
            "border-primary/30 bg-primary/10 text-primary",
    },

    COMPLETED: {
        label: "Concluído",
        className:
            "border-success/30 bg-success/10 text-success",
    },

    CANCELLED: {
        label: "Cancelado",
        className:
            "border-destructive/30 bg-destructive/10 text-destructive",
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
    const [cancelDialogOpen, setCancelDialogOpen] =
        useState(false);

    const [deleteDialogOpen, setDeleteDialogOpen] =
        useState(false);

    const [detailsDialogOpen, setDetailsDialogOpen] =
        useState(false);

    const [cancelling, setCancelling] =
        useState(false);

    const [deleting, setDeleting] =
        useState(false);

    const [confirming, setConfirming] =
        useState(false);

    const status = statusConfig[appointment.status];

    const initial =
        appointment.customerName
            .charAt(0)
            .toUpperCase();

    const canCancel =
        appointment.status === "PENDING" ||
        appointment.status === "CONFIRMED";

    async function handleCancel() {
        if (!onCancel || cancelling) {
            return;
        }

        try {
            setCancelling(true);

            await onCancel(appointment);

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

            await onDelete(appointment);

            setDeleteDialogOpen(false);
        } finally {
            setDeleting(false);
        }
    }

    async function handleConfirm() {
        if (
            !onStatusChange ||
            appointment.status !== "PENDING"
        ) {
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
                    overflow-hidden
                    rounded-2xl
                    border
                    border-border
                    bg-card
                    transition-all
                    duration-200
                    hover:border-primary
                    hover:bg-card-hover
                "
            >
                {/* ================================================= */}
                {/* MOBILE */}
                {/* ================================================= */}

                <div className="p-4 md:hidden">
                    {/* Cliente + data/horário */}

                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">

                        {/* Cliente */}

                        <div className="flex min-w-0 items-center gap-3">
                            <div
                                className="
                                    flex
                                    h-10
                                    w-10
                                    shrink-0
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-primary/10
                                    text-sm
                                    font-semibold
                                    text-primary
                                "
                            >
                                {initial}
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-foreground">
                                    {appointment.customerName}
                                </p>

                                <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <Phone size={12} />

                                    <span className="truncate">
                                        {appointment.customerPhone}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Data / horário */}

                        <div className="shrink-0 text-right">
                            <div className="flex items-center justify-end gap-1.5 text-[11px] text-muted-foreground">
                                <CalendarDays size={13} />

                                <span>
                                    {appointment.date}
                                </span>
                            </div>

                            <div className="mt-1 flex items-center justify-end gap-1.5">
                                <Clock3
                                    size={14}
                                    className="text-primary"
                                />

                                <span className="text-base font-bold text-foreground">
                                    {appointment.time}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Serviço */}

                    <div className="mt-5 min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                            {appointment.serviceName}
                        </p>

                        <div className="mt-1 flex items-center gap-2 text-xs">
                            <span className="text-muted-foreground">
                                {appointment.duration} min
                            </span>

                            <span className="text-border">
                                •
                            </span>

                            <span className="font-semibold text-[13px] text-white">
                                R${" "}
                                {appointment.price
                                    .toFixed(2)
                                    .replace(".", ",")}
                            </span>
                        </div>
                    </div>

                    {/* Status + ações */}

                    <div
                        className="
                            mt-5
                            flex
                            items-center
                            justify-between
                            gap-3
                            border-t
                            border-border
                            pt-3
                        "
                    >
                        {/* Status / pagamento */}

                        <div className="min-w-0">
                            <div
                                className={`
                                    inline-flex
                                    items-center
                                    gap-2
                                    rounded-full
                                    border
                                    px-3
                                    py-1.5
                                    text-[11px]
                                    font-semibold
                                    ${status.className}
                                `}
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-current" />

                                {status.label}
                            </div>

                            {appointment.paymentMethod && (
                                <p className="mt-1.5 text-[11px] text-muted-foreground">
                                    {getPaymentMethodLabel(
                                        appointment.paymentMethod,
                                    )}
                                </p>
                            )}
                        </div>

                        {/* Ações */}

                        <div className="flex shrink-0 items-center gap-2">
                            <button
                                type="button"
                                onClick={() =>
                                    setDetailsDialogOpen(true)
                                }
                                className="
                                    inline-flex
                                    h-9
                                    items-center
                                    justify-center
                                    gap-2
                                    rounded-xl
                                    border
                                    border-border
                                    bg-secondary
                                    px-3
                                    text-xs
                                    font-semibold
                                    text-foreground
                                    transition-all
                                    duration-200
                                    hover:border-primary
                                    hover:bg-card-hover
                                "
                            >
                                <Eye size={15} />

                                <span>
                                    Detalhes
                                </span>
                            </button>

                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    className="
                                        flex
                                        h-9
                                        w-9
                                        items-center
                                        justify-center
                                        rounded-xl
                                        text-muted-foreground
                                        outline-none
                                        transition-colors
                                        hover:bg-card-hover
                                        hover:text-foreground
                                    "
                                >
                                    <MoreHorizontal size={17} />
                                </DropdownMenuTrigger>

                                <DropdownMenuContent
                                    align="end"
                                    className="
                                        w-48
                                        border-border
                                        bg-card
                                        text-foreground
                                    "
                                >
                                    {onDelete && (
                                        <DropdownMenuItem
                                            onClick={() =>
                                                setDeleteDialogOpen(true)
                                            }
                                            className="
                                                cursor-pointer
                                                text-destructive
                                                focus:bg-destructive/10
                                                focus:text-destructive
                                            "
                                        >
                                            <Trash2 size={16} />

                                            Excluir
                                        </DropdownMenuItem>
                                    )}

                                    {canCancel &&
                                        onCancel && (
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    setCancelDialogOpen(true)
                                                }
                                                className="
                                                    cursor-pointer
                                                    text-warning
                                                    focus:bg-warning/10
                                                    focus:text-warning
                                                "
                                            >
                                                <X size={16} />

                                                Cancelar
                                            </DropdownMenuItem>
                                        )}

                                    {!canCancel && (
                                        <DropdownMenuItem
                                            disabled
                                            className="text-muted-foreground"
                                        >
                                            Agendamento encerrado
                                        </DropdownMenuItem>
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>

                {/* ================================================= */}
                {/* DESKTOP */}
                {/* ================================================= */}

                <div className="hidden p-4 md:block sm:p-5">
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
                                    bg-primary/10
                                    text-sm
                                    font-semibold
                                    text-primary
                                "
                            >
                                {initial}
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-foreground">
                                    {appointment.customerName}
                                </p>

                                <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <Phone size={13} />

                                    <span className="truncate">
                                        {appointment.customerPhone}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Data e horário */}

                        <div className="flex items-center gap-5 lg:w-[17%]">
                            <div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <CalendarDays size={15} />

                                    {appointment.date}
                                </div>

                                <div className="mt-1 flex items-center gap-2">
                                    <Clock3
                                        size={16}
                                        className="text-primary"
                                    />

                                    <span className="text-lg font-bold text-foreground">
                                        {appointment.time}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Serviço */}

                        <div className="min-w-0 lg:w-[25%]">
                            <p className="truncate text-sm font-semibold text-foreground">
                                {appointment.serviceName}
                            </p>

                            <div className="mt-1 flex items-center gap-2 text-xs">
                                <span className="text-muted-foreground">
                                    {appointment.duration} min
                                </span>

                                <span className="text-border">
                                    •
                                </span>

                                <span className="font-semibold text-[13px] text-white">
                                    R${" "}
                                    {appointment.price
                                        .toFixed(2)
                                        .replace(".", ",")}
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
                                    <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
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
                                        setDetailsDialogOpen(true)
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
                                        border-border
                                        bg-secondary
                                        px-4
                                        text-sm
                                        font-medium
                                        text-foreground
                                        transition-all
                                        duration-200
                                        hover:border-primary
                                        hover:bg-card-hover
                                    "
                                >
                                    <Eye size={16} />

                                    <span className="text-[12px]">
                                        Ver detalhes
                                    </span>
                                </button>

                                {appointment.status === "PENDING" &&
                                    onStatusChange && (
                                        <Button
                                            type="button"
                                            onClick={handleConfirm}
                                            disabled={confirming}
                                            className="
                                                gap-2
                                                bg-primary
                                                text-primary-foreground
                                                hover:bg-primary-hover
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
                                            text-muted-foreground
                                            outline-none
                                            transition-colors
                                            hover:bg-card-hover
                                            hover:text-foreground
                                        "
                                    >
                                        <MoreHorizontal size={18} />
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent
                                        align="end"
                                        className="
                                            w-48
                                            border-border
                                            bg-card
                                            text-foreground
                                        "
                                    >
                                        {onDelete && (
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    setDeleteDialogOpen(true)
                                                }
                                                className="
                                                    cursor-pointer
                                                    text-destructive
                                                    focus:bg-destructive/10
                                                    focus:text-destructive
                                                "
                                            >
                                                <Trash2 size={16} />

                                                Excluir
                                            </DropdownMenuItem>
                                        )}

                                        {canCancel &&
                                            onCancel && (
                                                <DropdownMenuItem
                                                    onClick={() =>
                                                        setCancelDialogOpen(true)
                                                    }
                                                    className="
                                                        cursor-pointer
                                                        text-warning
                                                        focus:bg-warning/10
                                                        focus:text-warning
                                                    "
                                                >
                                                    <X size={16} />

                                                    Cancelar
                                                </DropdownMenuItem>
                                            )}

                                        {!canCancel && (
                                            <DropdownMenuItem
                                                disabled
                                                className="text-muted-foreground"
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
            </div>

            {/* ================================================= */}
            {/* DIALOG CANCELAR */}
            {/* ================================================= */}

            {cancelDialogOpen && (
                <Dialog
                    open={cancelDialogOpen}
                    onOpenChange={setCancelDialogOpen}
                >
                    <DialogContent
                        className="
                            w-[calc(100%-2rem)]
                            max-w-md
                            border
                            border-border
                            bg-card
                            p-8
                            text-foreground
                        "
                    >
                        <DialogHeader>
                            <DialogTitle className="text-[16px] font-medium">
                                Cancelar agendamento?
                            </DialogTitle>

                            <DialogDescription className="pt-2 text-sm leading-6 text-muted-foreground">
                                O agendamento de{" "}
                                {appointment.customerName} será
                                cancelado e o cliente poderá ser
                                notificado pelo WhatsApp.
                            </DialogDescription>
                        </DialogHeader>

                        <DialogFooter className="gap-2">
                            <Button
                                type="button"
                                variant="ghost"
                                disabled={cancelling}
                                onClick={() =>
                                    setCancelDialogOpen(false)
                                }
                                className="
                                    h-10
                                    px-5
                                    text-[13px]
                                    font-medium
                                    text-muted-foreground
                                    hover:bg-card-hover
                                    hover:text-foreground
                                "
                            >
                                Voltar
                            </Button>

                            <Button
                                type="button"
                                disabled={cancelling}
                                onClick={handleCancel}
                                className="
                                    bg-destructive
                                    px-5
                                    text-[13px]
                                    font-medium
                                    text-white
                                    hover:bg-destructive/90
                                "
                            >
                                {cancelling
                                    ? "Cancelando..."
                                    : "Cancelar agendamento"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )}

            {/* ================================================= */}
            {/* DIALOG EXCLUIR */}
            {/* ================================================= */}

            {deleteDialogOpen && (
                <Dialog
                    open={deleteDialogOpen}
                    onOpenChange={setDeleteDialogOpen}
                >
                    <DialogContent
                        className="
                            w-[calc(100%-2rem)]
                            p-10
                            max-w-md
                            border
                            border-border
                            bg-card
                            text-foreground
                        "
                    >
                        <DialogHeader>
                            <DialogTitle className="text-base font-semibold">
                                Excluir agendamento?
                            </DialogTitle>

                            <DialogDescription className="pt-2 text-sm leading-6 text-muted-foreground">
                                Esta ação removerá definitivamente
                                o agendamento de{" "}
                                <span className="font-medium text-foreground">
                                    {appointment.customerName}
                                </span>
                                . Essa ação não pode ser desfeita.
                            </DialogDescription>
                        </DialogHeader>

                        <DialogFooter className="flex-row justify-end space-x-4">
                            <Button
                                type="button"
                                disabled={deleting}
                                onClick={() =>
                                    setDeleteDialogOpen(false)
                                }
                                className="
                                    h-11
                                    px-5
                                    text-sm
                                    text-white/70
                                    hover:bg-card-hover
                                    hover:text-foreground
                                "
                            >
                                Voltar
                            </Button>

                            <Button
                                type="button"
                                disabled={deleting}
                                onClick={handleDelete}
                                className="
                                    h-11
                                    bg-destructive
                                    px-5
                                    text-sm
                                    font-semibold
                                    text-white
                                    hover:bg-destructive/90
                                "
                            >
                                {deleting
                                    ? "Excluindo..."
                                    : "Excluir agendamento"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )}

            {/* ================================================= */}
            {/* DIALOG DETALHES */}
            {/* ================================================= */}

            {detailsDialogOpen && (
                <AppointmentDetailsDialog
                    appointment={appointment}
                    open={detailsDialogOpen}
                    onOpenChange={setDetailsDialogOpen}
                    onStatusChange={onStatusChange}
                />
            )}
        </>
    );
}