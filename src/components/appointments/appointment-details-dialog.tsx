"use client";

import {
    CalendarDays,
    Clock3,
    CreditCard,
    Phone,
    Scissors,
} from "lucide-react";

import { useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import type {
    Appointment,
    AppointmentStatus,
} from "./appointment-types";

import {
    AppointmentStatusSelect,
} from "./appointment-status-select";

interface AppointmentDetailsDialogProps {
    appointment: Appointment | null;
    open: boolean;
    onOpenChange: (
        open: boolean
    ) => void;
    onStatusChange?: (
        appointmentId: string,
        status: AppointmentStatus
    ) => void | Promise<void>;
}

const statusConfig: Record<
    AppointmentStatus,
    {
        label: string;
        dot: string;
        text: string;
        bg: string;
        border: string;
    }
> = {
    PENDING: {
        label: "Pendente",
        dot: "bg-amber-400",
        text: "text-amber-300",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20",
    },

    CONFIRMED: {
        label: "Confirmado",
        dot: "bg-emerald-400",
        text: "text-emerald-300",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20",
    },

    COMPLETED: {
        label: "Concluído",
        dot: "bg-blue-400",
        text: "text-blue-300",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20",
    },

    CANCELLED: {
        label: "Cancelado",
        dot: "bg-red-400",
        text: "text-red-300",
        bg: "bg-red-500/10",
        border: "border-red-500/20",
    },
};

function getPaymentMethodLabel(
    paymentMethod?: string
) {
    switch (paymentMethod) {
        case "PIX":
            return "Pix";

        case "CARD":
            return "Cartão";

        case "CASH":
            return "Dinheiro";

        default:
            return "Não informado";
    }
}

export function AppointmentDetailsDialog({
    appointment,
    open,
    onOpenChange,
    onStatusChange,
}: AppointmentDetailsDialogProps) {
    const [status, setStatus] =
        useState<AppointmentStatus>(
            appointment?.status ?? "PENDING"
        );


    const [saving, setSaving] = useState(false);

    if (!appointment) {
        return null;
    }

    const appointmentId = appointment.id;

    const currentStatus =
        statusConfig[status];

    const statusChanged =
        status !== appointment.status;

    const canEditStatus =
        appointment.status !== "CANCELLED" &&
        appointment.status !== "COMPLETED";

    const endTime =
        new Intl.DateTimeFormat(
            "pt-BR",
            {
                timeZone:
                    "America/Fortaleza",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
            }
        ).format(
            new Date(
                appointment.endAt
            )
        );

    async function handleSaveStatus() {
        if (
            !onStatusChange ||
            !statusChanged ||
            saving
        ) {
            return;
        }

        try {
            setSaving(true);

            await onStatusChange(appointmentId, status);

            onOpenChange(false);
        } finally {
            setSaving(false);
        }
    }

    return (
        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >
            <DialogContent
                className="
                    max-h-[90vh]
                    w-[calc(100%-2rem)]
                    max-w-lg
                    overflow-hidden
                    border-neutral-800
                    bg-[#0b0b0b]
                    p-0
                    text-white
                "
            >
                <div className="flex max-h-[90vh] flex-col">
                    {/* Header */}
                    <DialogHeader className="border-b border-neutral-800 px-6 py-5">
                        <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                                <DialogTitle className="text-xl font-bold">
                                    Detalhes do agendamento
                                </DialogTitle>

                                <DialogDescription className="mt-1 text-sm text-neutral-500">
                                    Informações completas sobre este atendimento.
                                </DialogDescription>
                            </div>

                            <div
                                className="
                                    inline-flex
                                    shrink-0
                                    items-center
                                    gap-2
                                    rounded-full
                                    border
                                    px-3
                                    py-1.5
                                    text-xs
                                    font-semibold
                                "
                                style={{
                                    borderColor:
                                        "transparent",
                                }}
                            >
                                <span
                                    className={`h-2 w-2 rounded-full ${currentStatus.dot}`}
                                />

                                <span
                                    className={`${currentStatus.text}`}
                                >
                                    {
                                        currentStatus.label
                                    }
                                </span>
                            </div>
                        </div>
                    </DialogHeader>

                    {/* Conteúdo */}
                    <div className="overflow-y-auto px-6 py-6">
                        <div className="space-y-5">
                            {/* Cliente */}
                            <div className="rounded-2xl border border-neutral-800 bg-[#101010] p-5">
                                <p className="mb-4 text-xs font-medium uppercase tracking-wide text-neutral-500">
                                    Cliente
                                </p>

                                <div className="flex items-center gap-3">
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
                                            font-semibold
                                            text-emerald-400
                                        "
                                    >
                                        {appointment.customerName
                                            .charAt(
                                                0
                                            )
                                            .toUpperCase()}
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-white">
                                            {
                                                appointment.customerName
                                            }
                                        </p>

                                        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-500">
                                            <Phone size={13} />

                                            {
                                                appointment.customerPhone
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Data / horário */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="rounded-2xl border border-neutral-800 bg-[#101010] p-5">
                                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                                        <CalendarDays
                                            size={15}
                                        />

                                        Data
                                    </div>

                                    <p className="mt-3 text-sm font-semibold text-white">
                                        {
                                            appointment.date
                                        }
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-neutral-800 bg-[#101010] p-5">
                                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                                        <Clock3
                                            size={15}
                                        />

                                        Horário
                                    </div>

                                    <p className="mt-3 text-sm font-semibold text-white">
                                        {
                                            appointment.time
                                        }{" "}
                                        -{" "}
                                        {
                                            endTime
                                        }
                                    </p>
                                </div>
                            </div>

                            {/* Serviços */}
                            <div className="rounded-2xl border border-neutral-800 bg-[#101010] p-5">
                                <div className="mb-5 flex items-center gap-2">
                                    <Scissors
                                        size={16}
                                        className="text-emerald-500"
                                    />

                                    <p className="text-sm font-semibold text-white">
                                        Serviços
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    {appointment.services.map(
                                        (
                                            service
                                        ) => (
                                            <div
                                                key={
                                                    service.id
                                                }
                                                className="
                                                    flex
                                                    items-center
                                                    justify-between
                                                    gap-4
                                                    border-b
                                                    border-neutral-800
                                                    pb-4
                                                    last:border-0
                                                    last:pb-0
                                                "
                                            >
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-medium text-white">
                                                        {
                                                            service.name
                                                        }
                                                    </p>

                                                    <p className="mt-1 text-xs text-neutral-500">
                                                        {
                                                            service.duration
                                                        }{" "}
                                                        min
                                                    </p>
                                                </div>

                                                <span className="shrink-0 text-sm font-semibold text-emerald-400">
                                                    R${" "}
                                                    {service.price
                                                        .toFixed(
                                                            2
                                                        )
                                                        .replace(
                                                            ".",
                                                            ","
                                                        )}
                                                </span>
                                            </div>
                                        )
                                    )}
                                </div>

                                <div className="mt-5 flex items-center justify-between border-t border-neutral-800 pt-5">
                                    <span className="text-sm text-neutral-500">
                                        Total
                                    </span>

                                    <span className="text-lg font-bold text-emerald-400">
                                        R${" "}
                                        {appointment.price
                                            .toFixed(
                                                2
                                            )
                                            .replace(
                                                ".",
                                                ","
                                            )}
                                    </span>
                                </div>
                            </div>

                            {/* Informações */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="rounded-2xl border border-neutral-800 bg-[#101010] p-5">
                                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                                        <Clock3
                                            size={14}
                                        />

                                        Duração
                                    </div>

                                    <p className="mt-3 text-sm font-semibold text-white">
                                        {
                                            appointment.duration
                                        }{" "}
                                        minutos
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-neutral-800 bg-[#101010] p-5">
                                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                                        <CreditCard
                                            size={14}
                                        />

                                        Pagamento
                                    </div>

                                    <p className="mt-3 text-sm font-semibold text-white">
                                        {getPaymentMethodLabel(
                                            appointment.paymentMethod
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* Status */}
                            <div className="rounded-2xl border border-neutral-800 bg-[#101010] p-5">
                                <div className="mb-5">
                                    <h3 className="text-sm font-semibold text-white">
                                        Status do agendamento
                                    </h3>

                                    <p className="mt-1 text-xs leading-5 text-neutral-500">
                                        Atualize o status deste horário.
                                    </p>
                                </div>

                                <AppointmentStatusSelect
                                    value={status}
                                    onChange={
                                        setStatus
                                    }
                                    disabled={
                                        !canEditStatus
                                    }
                                />

                                {!canEditStatus && (
                                    <p className="mt-3 text-xs leading-5 text-neutral-600">
                                        Agendamentos concluídos
                                        ou cancelados não
                                        podem mais ser
                                        alterados.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <DialogFooter className="border-t border-neutral-800 bg-[#0d0d0d] px-6 py-4">
                        <div className="flex w-full items-center justify-end gap-3">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() =>
                                    onOpenChange(
                                        false
                                    )
                                }
                                disabled={
                                    saving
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
                                Fechar
                            </Button>

                            <Button
                                type="button"
                                onClick={
                                    handleSaveStatus
                                }
                                disabled={
                                    saving ||
                                    !statusChanged ||
                                    !canEditStatus
                                }
                                className="
                                    h-11
                                    bg-emerald-500
                                    px-5
                                    text-sm
                                    font-semibold
                                    text-black
                                    hover:bg-emerald-400
                                    disabled:cursor-not-allowed
                                    disabled:opacity-40
                                "
                            >
                                {saving
                                    ? "Salvando..."
                                    : "Salvar alterações"}
                            </Button>
                        </div>
                    </DialogFooter>
                </div>
            </DialogContent>
        </Dialog>
    );
}