"use client";

import {
    Clock3,
} from "lucide-react";

import {
    Check,
} from "lucide-react";

import {
    Input,
} from "@/components/ui/input";

import {
    DAYS,
} from "./setup-constants";

import type {
    WorkingDay,
} from "./setup-types";

interface SetupScheduleStepProps {
    workingDays: WorkingDay[];

    hasBreak: boolean;

    breakStart: string;
    breakEnd: string;

    saving: boolean;

    onToggleDay: (
        dayOfWeek: number,
    ) => void;

    onUpdateDay: (
        dayOfWeek: number,
        field:
            | "openingTime"
            | "closingTime",
        value: string,
    ) => void;

    onToggleBreak: () => void;

    onBreakStartChange: (
        value: string,
    ) => void;

    onBreakEndChange: (
        value: string,
    ) => void;
}

export function SetupScheduleStep({
    workingDays,
    hasBreak,
    breakStart,
    breakEnd,
    saving,
    onToggleDay,
    onUpdateDay,
    onToggleBreak,
    onBreakStartChange,
    onBreakEndChange,
}: SetupScheduleStepProps) {
    return (
        <div className="space-y-7">
            <div>
                <h2 className="text-lg font-semibold text-white">
                    Horários e pausa
                </h2>

                <p className="mt-1 text-sm text-neutral-500">
                    Defina quando você atende e seu intervalo durante o expediente.
                </p>
            </div>

            {/* Dias */}
            <div className="space-y-3">
                {DAYS.map((day) => {
                    const current =
                        workingDays.find(
                            (item) =>
                                item.dayOfWeek ===
                                day.dayOfWeek,
                        );

                    if (!current) {
                        return null;
                    }

                    return (
                        <div
                            key={
                                day.dayOfWeek
                            }
                            className="
                                rounded-2xl
                                border
                                border-neutral-900
                                bg-neutral-950
                                p-4
                            "
                        >
                            <div className="flex items-center justify-between gap-4">
                                <button
                                    type="button"
                                    onClick={() =>
                                        onToggleDay(
                                            day.dayOfWeek,
                                        )
                                    }
                                    disabled={
                                        saving
                                    }
                                    className="flex items-center gap-3"
                                >
                                    <span
                                        className={`
                                            flex
                                            h-5
                                            w-5
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-md
                                            border
                                            ${
                                                current.active
                                                    ? "border-emerald-500 bg-emerald-500 text-black"
                                                    : "border-neutral-700"
                                            }
                                        `}
                                    >
                                        {current.active && (
                                            <Check
                                                size={
                                                    13
                                                }
                                            />
                                        )}
                                    </span>

                                    <span className="text-sm font-medium text-white">
                                        {
                                            day.label
                                        }
                                    </span>
                                </button>

                                {!current.active && (
                                    <span className="text-xs text-neutral-700">
                                        Fechado
                                    </span>
                                )}
                            </div>

                            {current.active && (
                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    <div className="space-y-1.5">
                                        <span className="text-[11px] text-neutral-600">
                                            Abertura
                                        </span>

                                        <Input
                                            type="time"
                                            value={
                                                current.openingTime
                                            }
                                            onChange={(
                                                event,
                                            ) =>
                                                onUpdateDay(
                                                    day.dayOfWeek,
                                                    "openingTime",
                                                    event
                                                        .target
                                                        .value,
                                                )
                                            }
                                            disabled={
                                                saving
                                            }
                                            className="
                                                h-10
                                                border-neutral-800
                                                bg-[#0b0b0b]
                                                text-white
                                                scheme-dark
                                            "
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <span className="text-[11px] text-neutral-600">
                                            Fechamento
                                        </span>

                                        <Input
                                            type="time"
                                            value={
                                                current.closingTime
                                            }
                                            onChange={(
                                                event,
                                            ) =>
                                                onUpdateDay(
                                                    day.dayOfWeek,
                                                    "closingTime",
                                                    event
                                                        .target
                                                        .value,
                                                )
                                            }
                                            disabled={
                                                saving
                                            }
                                            className="
                                                h-10
                                                border-neutral-800
                                                bg-[#0b0b0b]
                                                text-white
                                                scheme-dark
                                            "
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Pausa */}
            <div className="border-t border-neutral-900 pt-6">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-900 text-neutral-500">
                            <Clock3 size={18} />
                        </div>

                        <div>
                            <p className="text-sm font-medium text-white">
                                Horário de pausa
                            </p>

                            <p className="mt-0.5 text-xs text-neutral-600">
                                Ex.: horário de almoço
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={
                            onToggleBreak
                        }
                        disabled={saving}
                        aria-label="Ativar horário de pausa"
                        className={`
                            relative
                            h-6
                            w-11
                            shrink-0
                            rounded-full
                            transition
                            ${
                                hasBreak
                                    ? "bg-emerald-500"
                                    : "bg-neutral-800"
                            }
                        `}
                    >
                        <span
                            className={`
                                absolute
                                top-1
                                h-4
                                w-4
                                rounded-full
                                bg-white
                                transition
                                ${
                                    hasBreak
                                        ? "left-6"
                                        : "left-1"
                                }
                            `}
                        />
                    </button>
                </div>

                {hasBreak && (
                    <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <span className="text-[11px] text-neutral-600">
                                Início
                            </span>

                            <Input
                                type="time"
                                value={
                                    breakStart
                                }
                                onChange={(
                                    event,
                                ) =>
                                    onBreakStartChange(
                                        event
                                            .target
                                            .value,
                                    )
                                }
                                disabled={
                                    saving
                                }
                                className="
                                    h-11
                                    border-neutral-800
                                    bg-[#0b0b0b]
                                    text-white
                                    scheme-dark
                                "
                            />
                        </div>

                        <div className="space-y-1.5">
                            <span className="text-[11px] text-neutral-600">
                                Fim
                            </span>

                            <Input
                                type="time"
                                value={
                                    breakEnd
                                }
                                onChange={(
                                    event,
                                ) =>
                                    onBreakEndChange(
                                        event
                                            .target
                                            .value,
                                    )
                                }
                                disabled={
                                    saving
                                }
                                className="
                                    h-11
                                    border-neutral-800
                                    bg-[#0b0b0b]
                                    text-white
                                    scheme-dark
                                "
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}