"use client";

import type {
    AppointmentStatus,
} from "./appointment-types";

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
    CANCELLED: {
        label: "Cancelado",
        dot: "bg-red-400",
        text: "text-red-300",
        bg: "bg-red-500/10",
        border: "border-red-500/20",
    },
    COMPLETED: {
        label: "Concluído",
        dot: "bg-blue-400",
        text: "text-blue-300",
        bg: "bg-blue-500/10",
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
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${config.dot}`}
        />

        <span
            className={`text-sm font-medium ${config.text}`}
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
            onChange(
            newValue as AppointmentStatus,
            )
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
            focus:ring-0
            `}
        >
            <StatusContent status={value} />
        </SelectTrigger>

        <SelectContent className="border-neutral-800 bg-[#0b0b0b] p-2 text-white">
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
                    focus:bg-neutral-900
                    "
                >
                    <div className="flex items-center gap-3">
                    <span
                        className={`h-2.5 w-2.5 rounded-full ${item.dot}`}
                    />

                    <div className="flex flex-col gap-0.5">
                        <span
                        className={`text-sm font-medium ${item.text}`}
                        >
                        {item.label}
                        </span>
                    </div>
                    </div>
                </SelectItem>
                );
            },
            )}
        </SelectContent>
        </Select>
    );
}