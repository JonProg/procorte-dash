"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

import type { WorkingDay } from "./settings-types";

interface SettingsScheduleProps {
    workingDays: WorkingDay[];
    breakStart?: string | null;
    breakEnd?: string | null;
    onUpdated: () => Promise<void>;
}

const DAYS = [
    { value: 0, label: "Domingo" },
    { value: 1, label: "Segunda-feira" },
    { value: 2, label: "Terça-feira" },
    { value: 3, label: "Quarta-feira" },
    { value: 4, label: "Quinta-feira" },
    { value: 5, label: "Sexta-feira" },
    { value: 6, label: "Sábado" },
];

const DEFAULT_DAYS: WorkingDay[] = [
    {
        dayOfWeek: 0,
        openingTime: "09:00",
        closingTime: "18:00",
        active: false,
    },
    {
        dayOfWeek: 1,
        openingTime: "09:00",
        closingTime: "18:00",
        active: true,
    },
    {
        dayOfWeek: 2,
        openingTime: "09:00",
        closingTime: "18:00",
        active: true,
    },
    {
        dayOfWeek: 3,
        openingTime: "09:00",
        closingTime: "18:00",
        active: true,
    },
    {
        dayOfWeek: 4,
        openingTime: "09:00",
        closingTime: "18:00",
        active: true,
    },
    {
        dayOfWeek: 5,
        openingTime: "09:00",
        closingTime: "18:00",
        active: true,
    },
    {
        dayOfWeek: 6,
        openingTime: "09:00",
        closingTime: "18:00",
        active: false,
    },
];


function createInitialDays(
    workingDays: WorkingDay[],
): WorkingDay[] {
    return DAYS.map((dayInfo) => {
        const existingDay = workingDays.find(
            (day) =>
                day.dayOfWeek === dayInfo.value,
        );

        if (existingDay) {
            return existingDay;
        }

        const defaultDay = DEFAULT_DAYS.find(
            (day) =>
                day.dayOfWeek === dayInfo.value,
        );

        return (
            defaultDay ?? {
                dayOfWeek: dayInfo.value,
                openingTime: "09:00",
                closingTime: "18:00",
                active: false,
            }
        );
    });
}

export function SettingsSchedule({
    workingDays,
    breakStart,
    breakEnd,
    onUpdated,
}: SettingsScheduleProps) {
    const [days, setDays] = useState<WorkingDay[]>(
        createInitialDays(workingDays),
    );

    const [hasBreak, setHasBreak] =
        useState(
            Boolean(breakStart && breakEnd),
        );

    const [startBreak, setStartBreak] =
        useState(
            breakStart ?? "12:00",
        );

    const [endBreak, setEndBreak] =
        useState(
            breakEnd ?? "13:00",
        );

    const [saving, setSaving] = useState(false);


    function updateDay(
        dayOfWeek: number,
        changes: Partial<WorkingDay>,
    ) {
        setDays((current) => {
            const exists = current.some(
                (day) =>
                    day.dayOfWeek === dayOfWeek,
            );

            if (!exists) {
                return [
                    ...current,
                    {
                        dayOfWeek,
                        openingTime: "09:00",
                        closingTime: "18:00",
                        active: false,
                        ...changes,
                    },
                ].sort(
                    (a, b) =>
                        a.dayOfWeek - b.dayOfWeek,
                );
            }

            return current.map((day) =>
                day.dayOfWeek === dayOfWeek
                    ? {
                        ...day,
                        ...changes,
                    }
                    : day,
            );
        });
    }

    async function handleSave() {
        const activeDays = days.filter(
            (day) => day.active,
        );

        if (activeDays.length === 0) {
            toast.error(
                "Selecione pelo menos um dia de funcionamento.",
            );
            return;
        }

        if (hasBreak) {
            if (!startBreak || !endBreak) {
                toast.error(
                    "Informe o horário da pausa.",
                );
                return;
            }

            if (startBreak >= endBreak) {
                toast.error(
                    "O início da pausa deve ser menor que o fim.",
                );
                return;
            }
        }

        for (const day of activeDays) {
            if (
                day.openingTime >=
                day.closingTime
            ) {
                toast.error(
                    `Horário inválido em ${DAYS.find((item) => item.value === day.dayOfWeek)?.label}.`,
                );
                return;
            }

            if (
                hasBreak &&
                (
                    startBreak < day.openingTime ||
                    endBreak > day.closingTime
                )
            ) {
                toast.error(
                    `A pausa precisa estar dentro do horário de funcionamento de todos os dias ativos.`,
                );
                return;
            }
        }

        try {
            setSaving(true);

            await api.patch(
                "/barbershops/profile",
                {
                    workingDays: days.map(
                        (day) => ({
                            dayOfWeek: day.dayOfWeek,
                            openingTime: day.openingTime,
                            closingTime: day.closingTime,
                            active: day.active,
                        }),
                    ),
                    breakStart: hasBreak
                        ? startBreak
                        : null,
                    breakEnd: hasBreak
                        ? endBreak
                        : null,
                },
            );

            await onUpdated();

            toast.success(
                "Horários atualizados",
                {
                    description:
                        "O horário de funcionamento foi salvo.",
                },
            );
        } catch (error) {
            console.error(error);

            toast.error(
                "Não foi possível atualizar os horários.",
            );
        } finally {
            setSaving(false);
        }
    }

    return (
        <section className="rounded-2xl border border-neutral-800 bg-[#0b0b0b]">
            <div className="border-b border-neutral-800 px-5 py-5 md:px-6">
                <h2 className="text-base font-semibold text-white">
                    Horários de funcionamento
                </h2>

                <p className="mt-1 text-xs text-neutral-500">
                    Defina quando sua barbearia estará disponível para agendamentos.
                </p>
            </div>

            <div className="space-y-6 p-5 md:p-6">
                <div className="space-y-3">
                    {DAYS.map((dayInfo) => {
                        const day = days.find(
                            (item) =>
                                item.dayOfWeek ===
                                dayInfo.value,
                        ) ?? {
                            dayOfWeek:
                                dayInfo.value,
                            openingTime:
                                "09:00",
                            closingTime:
                                "18:00",
                            active: false,
                        };

                        return (
                            <div
                                key={
                                    dayInfo.value
                                }
                                className="
                                    rounded-xl
                                    border
                                    border-neutral-800
                                    bg-[#101010]
                                    p-4
                                "
                            >
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                    <label className="flex items-center gap-3 sm:w-40">
                                        <input
                                            type="checkbox"
                                            checked={
                                                day.active
                                            }
                                            onChange={(
                                                event,
                                            ) =>
                                                updateDay(
                                                    dayInfo.value,
                                                    {
                                                        active: event
                                                            .target
                                                            .checked,
                                                    },
                                                )
                                            }
                                            className="
                                                h-4
                                                w-4
                                                accent-emerald-500
                                            "
                                        />

                                        <span className="text-sm font-medium text-white">
                                            {
                                                dayInfo.label
                                            }
                                        </span>
                                    </label>

                                    <div className="grid flex-1 grid-cols-2 gap-3 sm:max-w-sm">
                                        <div className="space-y-1.5">
                                            <label className="text-[11px] text-neutral-500">
                                                Abertura
                                            </label>

                                            <input
                                                type="time"
                                                value={
                                                    day.openingTime
                                                }
                                                disabled={
                                                    !day.active
                                                }
                                                onChange={(
                                                    event,
                                                ) =>
                                                    updateDay(
                                                        dayInfo.value,
                                                        {
                                                            openingTime:
                                                                event
                                                                    .target
                                                                    .value,
                                                        },
                                                    )
                                                }
                                                className="
                                                    h-10
                                                    w-full
                                                    rounded-md
                                                    border
                                                    border-neutral-800
                                                    bg-[#0b0b0b]
                                                    px-3
                                                    text-sm
                                                    text-white
                                                    outline-none
                                                    disabled:cursor-not-allowed
                                                    disabled:opacity-40
                                                    scheme-dark
                                                "
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="text-[11px] text-neutral-500">
                                                Fechamento
                                            </label>

                                            <input
                                                type="time"
                                                value={
                                                    day.closingTime
                                                }
                                                disabled={
                                                    !day.active
                                                }
                                                onChange={(
                                                    event,
                                                ) =>
                                                    updateDay(
                                                        dayInfo.value,
                                                        {
                                                            closingTime:
                                                                event
                                                                    .target
                                                                    .value,
                                                        },
                                                    )
                                                }
                                                className="
                                                    h-10
                                                    w-full
                                                    rounded-md
                                                    border
                                                    border-neutral-800
                                                    bg-[#0b0b0b]
                                                    px-3
                                                    text-sm
                                                    text-white
                                                    outline-none
                                                    disabled:cursor-not-allowed
                                                    disabled:opacity-40
                                                    scheme-dark
                                                "
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Pausa */}
                <div className="border-t border-neutral-800 pt-6">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <h3 className="text-sm font-medium text-white">
                                Pausa
                            </h3>

                            <p className="mt-1 text-xs text-neutral-500">
                                Defina um período em que não haverá agendamentos.
                            </p>
                        </div>

                        <button
                            type="button"
                            role="switch"
                            aria-checked={hasBreak}
                            onClick={() =>
                                setHasBreak(
                                    (current) =>
                                        !current,
                                )
                            }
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
                                        : "bg-neutral-700"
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
                        <div className="mt-4 grid grid-cols-2 gap-3 sm:max-w-sm">
                            <div className="space-y-1.5">
                                <label className="text-[11px] text-neutral-500">
                                    Início
                                </label>

                                <input
                                    type="time"
                                    value={
                                        startBreak
                                    }
                                    onChange={(
                                        event,
                                    ) =>
                                        setStartBreak(
                                            event
                                                .target
                                                .value,
                                        )
                                    }
                                    className="
                                        h-10
                                        w-full
                                        rounded-md
                                        border
                                        border-neutral-800
                                        bg-[#101010]
                                        px-3
                                        text-sm
                                        text-white
                                        outline-none
                                        scheme-dark
                                    "
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] text-neutral-500">
                                    Fim
                                </label>

                                <input
                                    type="time"
                                    value={
                                        endBreak
                                    }
                                    onChange={(
                                        event,
                                    ) =>
                                        setEndBreak(
                                            event
                                                .target
                                                .value,
                                        )
                                    }
                                    className="
                                        h-10
                                        w-full
                                        rounded-md
                                        border
                                        border-neutral-800
                                        bg-[#101010]
                                        px-3
                                        text-sm
                                        text-white
                                        outline-none
                                        scheme-dark
                                    "
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex justify-end border-t border-neutral-800 pt-5">
                    <Button
                        type="button"
                        onClick={handleSave}
                        disabled={saving}
                        className="
                            h-10
                            gap-2
                            bg-emerald-500
                            px-5
                            text-sm
                            font-semibold
                            text-black
                            hover:bg-emerald-400
                        "
                    >
                        {saving && (
                            <Loader2
                                size={16}
                                className="animate-spin"
                            />
                        )}

                        {saving
                            ? "Salvando..."
                            : "Salvar horários"}
                    </Button>
                </div>
            </div>
        </section>
    );
}