"use client";

import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Clock3,
} from "lucide-react";

import { Card } from "@/components/ui/card";

import {
    Service,
    availableTimes,
} from "./appointment-types";

interface AppointmentScheduleStepProps {
    date: string;
    time: string;
    weekDays: Date[];
    monthLabel: string;
    weekLabel: string;
    todayKey: string;
    weekOffset: number;

    customerName: string;
    selectedServiceData: Service[];
    formattedDuration: string;

    onDateChange: (date: string) => void;
    onTimeChange: (time: string) => void;
    onPreviousWeek: () => void;
    onNextWeek: () => void;
}

const weekdayNames = [
    "Domingo",
    "Segunda-Feira",
    "Terça-Feira",
    "Quarta-Feira",
    "Quinta-Feira",
    "Sexta-Feira",
    "Sábado",
];

const monthNames = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
];

function formatDateKey(date: Date) {
    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export function AppointmentScheduleStep({
    date,
    time,
    weekDays,
    monthLabel,
    weekLabel,
    todayKey,
    customerName,
    selectedServiceData,
    formattedDuration,
    onDateChange,
    onTimeChange,
    onPreviousWeek,
    onNextWeek,
}: AppointmentScheduleStepProps) {
    return (
        <div className="space-y-4">
            {/* Calendário */}
            <div className="rounded-xl border border-neutral-800 bg-black p-3">
                {/* Header */}
                <div className="mb-3 flex items-center justify-between">
                    <button
                        type="button"
                        onClick={onPreviousWeek}
                        className="
                            flex
                            h-9
                            w-9
                            items-center
                            justify-center
                            rounded-lg
                            border
                            border-neutral-800
                            bg-neutral-900
                            text-neutral-300
                            hover:bg-neutral-800
                        "
                    >
                        <ChevronLeft size={17} />
                    </button>

                    <div className="text-center">
                        <p className="text-[9px] text-neutral-500">
                            ← Use as setas para ver outras semanas →
                        </p>

                        <h3 className="mt-2 text-sm font-bold">
                            {monthLabel}
                        </h3>

                        <p className="text-[10px] text-neutral-500">
                            {weekLabel}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onNextWeek}
                        className="
                            flex
                            h-9
                            w-9
                            items-center
                            justify-center
                            rounded-lg
                            border
                            border-neutral-800
                            bg-neutral-900
                            text-neutral-300
                            hover:bg-neutral-800
                        "
                    >
                        <ChevronRight size={17} />
                    </button>
                </div>

                {/* Dias */}
                <div className="space-y-2">
                    {weekDays.map((day) => {
                        const dayKey =
                            formatDateKey(day);

                        const selected =
                            date === dayKey;

                        const isToday =
                            dayKey === todayKey;

                        return (
                            <button
                                key={dayKey}
                                type="button"
                                onClick={() =>
                                    onDateChange(
                                        dayKey
                                    )
                                }
                                className={`
                                    flex
                                    w-full
                                    items-center
                                    rounded-xl
                                    border
                                    px-3
                                    py-2.5
                                    text-left
                                    transition
                                    ${
                                        selected
                                            ? "border-emerald-500 bg-emerald-500 text-black"
                                            : "border-neutral-800 bg-neutral-950 hover:border-neutral-700"
                                    }
                                `}
                            >
                                <div
                                    className={`
                                        flex
                                        h-9
                                        w-9
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-lg
                                        text-sm
                                        font-bold
                                        ${
                                            selected
                                                ? "bg-emerald-400 text-black"
                                                : "bg-neutral-900 text-white"
                                        }
                                    `}
                                >
                                    {day.getDate()}
                                </div>

                                <div className="ml-3">
                                    <p
                                        className={`
                                            text-xs
                                            font-semibold
                                            ${
                                                selected
                                                    ? "text-black"
                                                    : "text-white"
                                            }
                                        `}
                                    >
                                        {
                                            weekdayNames[
                                                day.getDay()
                                            ]
                                        }
                                    </p>

                                    <p
                                        className={`
                                            mt-0.5
                                            text-[10px]
                                            ${
                                                selected
                                                    ? "text-black/60"
                                                    : "text-neutral-500"
                                            }
                                        `}
                                    >
                                        {day.getDate()} de{" "}
                                        {
                                            monthNames[
                                                day.getMonth()
                                            ].toLowerCase()
                                        }
                                    </p>
                                </div>

                                {isToday && (
                                    <span
                                        className={`
                                            ml-auto
                                            text-[10px]
                                            font-semibold
                                            ${
                                                selected
                                                    ? "text-black"
                                                    : "text-emerald-400"
                                            }
                                        `}
                                    >
                                        Hoje
                                    </span>
                                )}

                                {selected && !isToday && (
                                    <span className="ml-auto rounded-full bg-white/20 px-2 py-1 text-[9px] font-semibold">
                                        ✓ Selecionado
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Legenda */}
                <div className="mt-3 flex items-center justify-center gap-4 border-t border-neutral-900 pt-3">
                    <div className="flex items-center gap-1.5 text-[9px] text-neutral-500">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Dia selecionado
                    </div>

                    <div className="flex items-center gap-1.5 text-[9px] text-neutral-500">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Selecionado
                    </div>
                </div>
            </div>

            {/* Horários */}
            {date && (
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-semibold uppercase text-neutral-500">
                                Horários disponíveis
                            </p>

                            <p className="mt-1 text-xs text-neutral-300">
                                {new Date(
                                    `${date}T00:00:00`
                                ).toLocaleDateString(
                                    "pt-BR",
                                    {
                                        day: "2-digit",
                                        month: "long",
                                    }
                                )}
                            </p>
                        </div>

                        <Clock3
                            size={16}
                            className="text-neutral-500"
                        />
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                        {availableTimes.map(
                            (availableTime) => {
                                const selected =
                                    time ===
                                    availableTime;

                                return (
                                    <button
                                        key={
                                            availableTime
                                        }
                                        type="button"
                                        onClick={() =>
                                            onTimeChange(
                                                availableTime
                                            )
                                        }
                                        className={`
                                            rounded-lg
                                            border
                                            px-2
                                            py-2.5
                                            text-xs
                                            font-semibold
                                            transition
                                            ${
                                                selected
                                                    ? "border-emerald-500 bg-emerald-500 text-black"
                                                    : "border-neutral-800 bg-neutral-950 text-neutral-300 hover:border-neutral-600"
                                            }
                                        `}
                                    >
                                        {availableTime}
                                    </button>
                                );
                            }
                        )}
                    </div>
                </div>
            )}

            {/* Resumo */}
            {date && time && (
                <Card className="border-emerald-500/30 bg-emerald-500/5 p-3">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-950/60 text-emerald-400">
                            <CalendarDays size={17} />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs font-semibold">
                                {new Date(
                                    `${date}T00:00:00`
                                ).toLocaleDateString(
                                    "pt-BR",
                                    {
                                        weekday:
                                            "long",
                                        day: "2-digit",
                                        month: "long",
                                    }
                                )}
                            </p>

                            <p className="mt-0.5 truncate text-[10px] text-neutral-500">
                                {customerName} •{" "}
                                {selectedServiceData
                                    .map(
                                        (service) =>
                                            service.name
                                    )
                                    .join(" + ")}
                            </p>
                        </div>

                        <div className="ml-auto text-right">
                            <p className="text-sm font-bold text-emerald-400">
                                {time}
                            </p>

                            <p className="mt-0.5 text-[10px] text-neutral-500">
                                {formattedDuration}
                            </p>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
}