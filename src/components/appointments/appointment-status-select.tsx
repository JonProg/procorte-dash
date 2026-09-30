"use client";

import type { AppointmentStatus } from "./appointment-types";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from "@/components/ui/select";

interface AppointmentStatusSelectProps {
    value: AppointmentStatus;
    onChange: (value: AppointmentStatus) => void;
    disabled?: boolean;
}

const statusConfig: Record<
    AppointmentStatus,
    {
        label: string;
        dot: string;
        textColor: string;
        border: string;
    }
> = {
    PENDING: {
        label: "Pendente",
        dot: "#fbbf24",
        textColor: "#fcd34d",
        border: "border-amber-500/20",
    },

    CONFIRMED: {
        label: "Confirmado",
        dot: "#34d399",
        textColor: "#6ee7b7",
        border: "border-emerald-500/20",
    },

    CANCELLED: {
        label: "Cancelado",
        dot: "#f87171",
        textColor: "#fca5a5",
        border: "border-red-500/20",
    },

    COMPLETED: {
        label: "Concluído",
        dot: "#60a5fa",
        textColor: "#93c5fd",
        border: "border-blue-500/20",
    },
};

function StatusContent({
    status,
}: {
    status: AppointmentStatus;
}) {
    const config = statusConfig[status];

    return (
        <div className="flex items-center gap-2.5">
            <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{
                    backgroundColor: config.dot,
                }}
            />

            <span
                className="text-sm font-medium"
                style={{
                    color: config.textColor,
                }}
            >
                {config.label}
            </span>
        </div>
    );
}

export function AppointmentStatusSelect({
    value,
    onChange,
    disabled = false,
}: AppointmentStatusSelectProps) {
    const config = statusConfig[value];

    return (
        <Select
            value={value}
            onValueChange={(newValue) =>
                onChange(newValue as AppointmentStatus)
            }
            disabled={disabled}
        >
            <SelectTrigger
                className={`
                    h-12
                    w-full
                    border
                    bg-neutral-950
                    px-4
                    ${config.border}
                    text-white
                    focus:ring-0
                `}
            >
                <StatusContent status={value} />
            </SelectTrigger>

            <SelectContent
                className="
                    border-neutral-800
                    bg-[#0b0b0b]
                    p-2
                    text-white
                "
            >
                {(Object.keys(statusConfig) as AppointmentStatus[]).map(
                    (status) => {
                        const item = statusConfig[status];

                        return (
                            <SelectItem
                                key={status}
                                value={status}
                                className="
                                    cursor-pointer
                                    rounded-lg
                                    px-3
                                    py-3
                                    outline-none
                                    focus:bg-neutral-900
                                    data-highlighted:bg-neutral-900
                                "
                            >
                                <div className="flex items-center gap-3">
                                    <span
                                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                                        style={{
                                            backgroundColor: item.dot,
                                        }}
                                    />

                                    <span
                                        className="text-sm font-medium"
                                        style={{
                                            color: item.textColor,
                                        }}
                                    >
                                        {item.label}
                                    </span>
                                </div>
                            </SelectItem>
                        );
                    },
                )}
            </SelectContent>
        </Select>
    );
}