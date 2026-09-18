"use client";

import {
    CalendarDays,
    Clock3,
    CreditCard,
    Phone,
    Scissors,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import {
    Appointment,
} from "./appointment-types";

interface AppointmentDetailsDialogProps {
    appointment:
        | Appointment
        | null;

    open: boolean;

    onOpenChange: (
        open: boolean
    ) => void;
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
}: AppointmentDetailsDialogProps) {
    if (!appointment) {
        return null;
    }

    const status =
        statusConfig[
            appointment.status
        ];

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
                    overflow-y-auto
                    border-neutral-800
                    bg-[#0b0b0b]
                    text-white
                "
            >
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">
                        Detalhes do agendamento
                    </DialogTitle>

                    <DialogDescription className="text-neutral-500">
                        Informações completas sobre este atendimento.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-5 pt-2">
                    {/* Cliente */}
                    <div className="rounded-xl border border-neutral-800 bg-[#101010] p-4">
                        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-neutral-500">
                            Cliente
                        </p>

                        <div className="flex items-center gap-3">
                            <div
                                className="
                                    flex
                                    h-11
                                    w-11
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-emerald-950/50
                                    font-semibold
                                    text-emerald-400
                                "
                            >
                                {appointment.customerName
                                    .charAt(0)
                                    .toUpperCase()}
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-white">
                                    {appointment.customerName}
                                </p>

                                <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
                                    <Phone size={13} />

                                    {
                                        appointment.customerPhone
                                    }
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Data */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-neutral-800 bg-[#101010] p-4">
                            <div className="flex items-center gap-2 text-xs text-neutral-500">
                                <CalendarDays
                                    size={15}
                                />

                                Data
                            </div>

                            <p className="mt-2 text-sm font-semibold text-white">
                                {
                                    appointment.date
                                }
                            </p>
                        </div>

                        <div className="rounded-xl border border-neutral-800 bg-[#101010] p-4">
                            <div className="flex items-center gap-2 text-xs text-neutral-500">
                                <Clock3
                                    size={15}
                                />

                                Horário
                            </div>

                            <p className="mt-2 text-sm font-semibold text-white">
                                {
                                    appointment.time
                                }{" "}
                                -{" "}
                                {new Intl.DateTimeFormat(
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
                                )}
                            </p>
                        </div>
                    </div>

                    {/* Serviços */}
                    <div className="rounded-xl border border-neutral-800 bg-[#101010] p-4">
                        <div className="mb-4 flex items-center gap-2">
                            <Scissors
                                size={16}
                                className="text-emerald-500"
                            />

                            <p className="text-sm font-semibold text-white">
                                Serviços
                            </p>
                        </div>

                        <div className="space-y-3">
                            {appointment.services.map(
                                (service) => (
                                    <div
                                        key={
                                            service.id
                                        }
                                        className="flex items-center justify-between gap-4 border-b border-neutral-800 pb-3 last:border-0 last:pb-0"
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

                        <div className="mt-4 flex items-center justify-between border-t border-neutral-800 pt-4">
                            <span className="text-sm text-neutral-500">
                                Total
                            </span>

                            <span className="text-lg font-bold text-emerald-400">
                                R${" "}
                                {appointment.price
                                    .toFixed(2)
                                    .replace(
                                        ".",
                                        ","
                                    )}
                            </span>
                        </div>
                    </div>

                    {/* Informações */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-neutral-800 bg-[#101010] p-4">
                            <div className="flex items-center gap-2 text-xs text-neutral-500">
                                <Clock3
                                    size={14}
                                />

                                Duração
                            </div>

                            <p className="mt-2 text-sm font-semibold text-white">
                                {
                                    appointment.duration
                                }{" "}
                                minutos
                            </p>
                        </div>

                        <div className="rounded-xl border border-neutral-800 bg-[#101010] p-4">
                            <div className="flex items-center gap-2 text-xs text-neutral-500">
                                <CreditCard
                                    size={14}
                                />

                                Pagamento
                            </div>

                            <p className="mt-2 text-sm font-semibold text-white">
                                {getPaymentMethodLabel(
                                    appointment.paymentMethod
                                )}
                            </p>
                        </div>
                    </div>

                    {/* Status */}
                    <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-[#101010] p-4">
                        <span className="text-sm text-neutral-500">
                            Status
                        </span>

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
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}