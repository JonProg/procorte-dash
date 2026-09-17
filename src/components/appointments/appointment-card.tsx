"use client";

import { useState } from "react";

import {
    CalendarDays,
    Clock3,
    Eye,
    MoreHorizontal,
    Phone,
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

export interface Appointment {
    id: string;
    customerName: string;
    customerPhone: string;
    date: string;
    time: string;
    serviceName: string;
    duration: number;
    price: number;
    status:
        | "PENDING"
        | "CONFIRMED"
        | "CANCELLED"
        | "COMPLETED";
    paymentMethod?: string;
}

interface AppointmentCardProps {
    appointment: Appointment;

    // Deixamos preparado para conectar com a API depois.
    onCancel?: (appointment: Appointment) => void;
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

export function AppointmentCard({
    appointment,
    onCancel,
}: AppointmentCardProps) {
    const [cancelDialogOpen, setCancelDialogOpen] =
        useState(false);

    const status =
        statusConfig[appointment.status];

    const initial = appointment.customerName
        .charAt(0)
        .toUpperCase();

    /*
     * Apenas agendamentos pendentes ou confirmados
     * podem ser cancelados.
     */
    const canCancel =
        appointment.status === "PENDING" ||
        appointment.status === "CONFIRMED";

    function handleCancel() {
        onCancel?.(appointment);
        setCancelDialogOpen(false);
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
                                {appointment.customerName}
                            </p>

                            <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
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
                            <div className="flex items-center gap-2 text-xs text-neutral-500">
                                <CalendarDays size={15} />

                                {appointment.date}
                            </div>

                            <div className="mt-1 flex items-center gap-2">
                                <Clock3
                                    size={16}
                                    className="text-emerald-500"
                                />

                                <span className="text-lg font-bold text-white">
                                    {appointment.time}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Serviço */}
                    <div className="min-w-0 lg:w-[25%]">
                        <p className="truncate text-sm font-semibold text-white">
                            {appointment.serviceName}
                        </p>

                        <div className="mt-1 flex items-center gap-2 text-xs">
                            <span className="text-neutral-500">
                                {appointment.duration} min
                            </span>

                            <span className="text-neutral-700">
                                •
                            </span>

                            <span className="font-semibold text-emerald-400">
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
                                <div className="flex items-center gap-1.5 text-[11px] text-neutral-500">
                                    <Clock3 size={12} />

                                    {appointment.paymentMethod}
                                </div>
                            )}
                        </div>

                        {/* Ações */}
                        <div className="ml-auto flex items-center gap-2">
                            <button
                                type="button"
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

                            {/* Menu */}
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
                                    {canCancel && (
                                        <DropdownMenuItem
                                            onClick={() =>
                                                setCancelDialogOpen(
                                                    true
                                                )
                                            }
                                            className="
                                                cursor-pointer
                                                text-red-400
                                                focus:bg-red-500/10
                                                focus:text-red-400
                                            "
                                        >
                                            <X size={16} />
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

            {/* CONFIRMAÇÃO DE CANCELAMENTO */}
            <Dialog
                open={cancelDialogOpen}
                onOpenChange={setCancelDialogOpen}
            >
                <DialogContent
                    className="
                        w-[calc(100%-2rem)]
                        max-w-md
                        border-neutral-800
                        bg-[#0b0b0b]
                        text-white
                    "
                >
                    <DialogHeader>
                        <DialogTitle className="text-lg font-bold">
                            Cancelar agendamento?
                        </DialogTitle>

                        <DialogDescription className="pt-2 text-sm leading-6 text-neutral-400">
                            O agendamento de{" "}
                            <span className="font-medium text-white">
                                {appointment.customerName}
                            </span>{" "}
                            será cancelado e o cliente poderá
                            ser notificado pelo WhatsApp.
                        </DialogDescription>
                    </DialogHeader>

                    <DialogFooter className="mt-4 gap-2">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() =>
                                setCancelDialogOpen(false)
                            }
                            className="
                                text-neutral-400
                                hover:bg-neutral-900
                                hover:text-white
                            "
                        >
                            Voltar
                        </Button>

                        <Button
                            type="button"
                            onClick={handleCancel}
                            className="
                                bg-red-500
                                font-semibold
                                text-white
                                hover:bg-red-600
                            "
                        >
                            Cancelar agendamento
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}