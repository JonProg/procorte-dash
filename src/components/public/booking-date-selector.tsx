"use client";

import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import {
    useMemo,
    useState,
} from "react";

import type {
    PublicWorkingDay,
} from "@/types/public";

interface BookingDateSelectorProps {
    timezone: string;

    workingDays: PublicWorkingDay[];

    selectedDate: string;

    onChange: (
        date: string,
    ) => void;
}

const dayNames = [
    "Domingo",
    "Segunda-Feira",
    "Terça-Feira",
    "Quarta-Feira",
    "Quinta-Feira",
    "Sexta-Feira",
    "Sábado",
];

function getTodayKey(
    timezone: string,
) {
    return new Intl.DateTimeFormat(
        "en-CA",
        {
            timeZone: timezone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        },
    ).format(new Date());
}

function addDays(
    dateKey: string,
    days: number,
) {
    const [year, month, day] =
        dateKey
            .split("-")
            .map(Number);

    const date = new Date(
        Date.UTC(
            year,
            month - 1,
            day,
        ),
    );

    date.setUTCDate(
        date.getUTCDate() + days,
    );

    return date
        .toISOString()
        .slice(0, 10);
}

function getDayOfWeek(
    dateKey: string,
) {
    const [year, month, day] =
        dateKey
            .split("-")
            .map(Number);

    return new Date(
        Date.UTC(
            year,
            month - 1,
            day,
        ),
    ).getUTCDay();
}

function formatDate(
    dateKey: string,
) {
    const [year, month, day] =
        dateKey
            .split("-")
            .map(Number);

    return new Intl.DateTimeFormat(
        "pt-BR",
        {
            day: "numeric",
            month: "long",
            timeZone: "UTC",
        },
    ).format(
        new Date(
            Date.UTC(
                year,
                month - 1,
                day,
            ),
        ),
    );
}

export function BookingDateSelector({
    timezone,
    workingDays,
    selectedDate,
    onChange,
}: BookingDateSelectorProps) {
    const today =
        getTodayKey(timezone);

    const [
        weekStart,
        setWeekStart,
    ] = useState(today);

    const dates = useMemo(
        () =>
            Array.from(
                { length: 7 },
                (_, index) =>
                    addDays(
                        weekStart,
                        index,
                    ),
            ),
        [weekStart],
    );

    function canGoPrevious() {
        return weekStart > today;
    }

    function previousWeek() {
        if (
            !canGoPrevious()
        ) {
            return;
        }

        const newStart =
            addDays(
                weekStart,
                -7,
            );

        setWeekStart(
            newStart < today
                ? today
                : newStart,
        );
    }

    function nextWeek() {
        setWeekStart(
            addDays(
                weekStart,
                7,
            ),
        );
    }

    return (
        <section>
            <div className="mb-4 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-950/60 text-emerald-400">
                    <CalendarDays
                        size={17}
                    />
                </div>

                <div>
                    <h2 className="text-sm font-semibold text-white">
                        Escolha a data
                    </h2>

                    <p className="text-xs text-neutral-500">
                        Selecione o dia do atendimento
                    </p>
                </div>
            </div>

            <div className="rounded-2xl border border-neutral-900 bg-[#090909] p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between">
                    <button
                        type="button"
                        onClick={
                            previousWeek
                        }
                        disabled={
                            !canGoPrevious()
                        }
                        className="
                            flex
                            h-10
                            w-10
                            items-center
                            justify-center
                            rounded-xl
                            bg-neutral-900
                            text-neutral-400
                            transition
                            hover:text-white
                            disabled:cursor-not-allowed
                            disabled:opacity-30
                        "
                    >
                        <ChevronLeft
                            size={18}
                        />
                    </button>

                    <div className="text-center">
                        <p className="text-sm font-semibold text-white">
                            {formatMonth(
                                weekStart,
                            )}
                        </p>

                        <p className="mt-0.5 text-xs text-neutral-600">
                            Use as setas para outras semanas
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={
                            nextWeek
                        }
                        className="
                            flex
                            h-10
                            w-10
                            items-center
                            justify-center
                            rounded-xl
                            bg-neutral-900
                            text-neutral-400
                            transition
                            hover:text-white
                        "
                    >
                        <ChevronRight
                            size={18}
                        />
                    </button>
                </div>

                <div className="space-y-2">
                    {dates.map(
                        (dateKey) => {
                            const day =
                                getDayOfWeek(
                                    dateKey,
                                );

                            const workingDay =
                                workingDays.find(
                                    (
                                        item,
                                    ) =>
                                        item.dayOfWeek ===
                                            day &&
                                        item.active,
                                );

                            const selected =
                                selectedDate ===
                                dateKey;

                            const available =
                                Boolean(
                                    workingDay,
                                );

                            const parts =
                                dateKey
                                    .split(
                                        "-",
                                    );

                            const dayNumber =
                                Number(
                                    parts[2],
                                );

                            return (
                                <button
                                    key={
                                        dateKey
                                    }
                                    type="button"
                                    disabled={
                                        !available
                                    }
                                    onClick={() =>
                                        onChange(
                                            dateKey,
                                        )
                                    }
                                    className={`
                                        flex
                                        w-full
                                        items-center
                                        gap-4
                                        rounded-2xl
                                        border
                                        p-3
                                        text-left
                                        transition
                                        sm:p-4
                                        ${
                                            selected
                                                ? "border-emerald-500 bg-emerald-500 text-black"
                                                : available
                                                    ? "border-neutral-900 bg-black text-white hover:border-neutral-800"
                                                    : "cursor-not-allowed border-neutral-900 bg-black/50 text-neutral-700"
                                        }
                                    `}
                                >
                                    <div
                                        className={`
                                            flex
                                            h-11
                                            w-11
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-xl
                                            text-sm
                                            font-bold
                                            ${
                                                selected
                                                    ? "bg-white/20"
                                                    : "bg-neutral-900"
                                            }
                                        `}
                                    >
                                        {
                                            dayNumber
                                        }
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold">
                                            {
                                                dayNames[
                                                    day
                                                ]
                                            }
                                        </p>

                                        <p
                                            className={`
                                                text-xs
                                                ${
                                                    selected
                                                        ? "text-black/70"
                                                        : "text-neutral-600"
                                                }
                                            `}
                                        >
                                            {formatDate(
                                                dateKey,
                                            )}
                                        </p>
                                    </div>

                                    {dateKey ===
                                        today && (
                                        <span
                                            className={`
                                                ml-auto
                                                rounded-full
                                                px-2.5
                                                py-1
                                                text-[11px]
                                                font-semibold
                                                ${
                                                    selected
                                                        ? "bg-white/20"
                                                        : "bg-emerald-500/10 text-emerald-400"
                                                }
                                            `}
                                        >
                                            Hoje
                                        </span>
                                    )}
                                </button>
                            );
                        },
                    )}
                </div>
            </div>
        </section>
    );
}

function formatMonth(
    dateKey: string,
) {
    const [year, month, day] =
        dateKey
            .split("-")
            .map(Number);

    return new Intl.DateTimeFormat(
        "pt-BR",
        {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
        },
    ).format(
        new Date(
            Date.UTC(
                year,
                month - 1,
                day,
            ),
        ),
    );
}