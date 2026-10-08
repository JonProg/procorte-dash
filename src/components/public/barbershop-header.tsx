"use client";

import Image from "next/image";
import {
    Clock3,
} from "lucide-react";
import type {
    PublicBarbershop,
} from "@/types/public";

interface BarbershopHeaderProps {
    barbershop: PublicBarbershop;
}

function getInitials(name: string) {
    const parts = name.trim().split(/\s+/);

    if (parts.length === 1) {
        return parts[0].slice(0, 2).toUpperCase();
    }

    return (
        parts[0][0] +
        parts[parts.length - 1][0]
    ).toUpperCase();
}

function getCurrentDay(timezone: string) {
    const weekday = new Intl.DateTimeFormat(
        "en-US",
        {
            timeZone: timezone,
            weekday: "short",
        },
    ).format(new Date());

    const days: Record<string, number> = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
    };

    return days[weekday];
}

function getCurrentMinutes(timezone: string) {
    const value = new Intl.DateTimeFormat(
        "en-US",
        {
            timeZone: timezone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
        },
    ).format(new Date());

    const [hour, minute] = value
        .split(":")
        .map(Number);

    return hour * 60 + minute;
}

function timeToMinutes(value: string) {
    const [hour, minute] = value
        .split(":")
        .map(Number);

    return hour * 60 + minute;
}

function getTodayWorkingDay(
    barbershop: PublicBarbershop,
) {
    const day = getCurrentDay(
        barbershop.timezone,
    );

    return barbershop.workingDays.find(
        (item) =>
            item.dayOfWeek === day &&
            item.active,
    );
}

function getNextWorkingDay(
    barbershop: PublicBarbershop,
) {
    const currentDay = getCurrentDay(
        barbershop.timezone,
    );

    for (let offset = 1; offset <= 7; offset++) {
        const day =
            (currentDay + offset) % 7;

        const workingDay =
            barbershop.workingDays.find(
                (item) =>
                    item.dayOfWeek === day &&
                    item.active,
            );

        if (workingDay) {
            return {
                workingDay,
                offset,
            };
        }
    }

    return null;
}

function getStatusInfo(
    barbershop: PublicBarbershop,
) {
    const workingDay =
        getTodayWorkingDay(barbershop);

    if (!workingDay) {
        const next =
            getNextWorkingDay(barbershop);

        if (!next) {
            return {
                open: false,
                title: "Fechado hoje",
                description: null,
            };
        }

        return {
            open: false,
            title: "Fechado hoje",
            description: `Abre às ${next.workingDay.openingTime}`,
        };
    }

    const now = getCurrentMinutes(
        barbershop.timezone,
    );

    const opening = timeToMinutes(
        workingDay.openingTime,
    );

    const closing = timeToMinutes(
        workingDay.closingTime,
    );

    const breakStart =
        barbershop.breakStart
            ? timeToMinutes(
                barbershop.breakStart,
            )
            : null;

    const breakEnd =
        barbershop.breakEnd
            ? timeToMinutes(
                barbershop.breakEnd,
            )
            : null;

    const isOnBreak =
        breakStart !== null &&
        breakEnd !== null &&
        now >= breakStart &&
        now < breakEnd;

    const isOpen =
        now >= opening &&
        now < closing &&
        !isOnBreak;

    if (isOpen) {
        return {
            open: true,
            description: `Fecha hoje às ${workingDay.closingTime}`,
        };
    }

    if (isOnBreak) {
        return {
            open: false,
            title: "Fechado agora",
            description: `Retorna às ${workingDay.active ? workingDay.closingTime : "horário de fechamento"}`,
        };
    }

    if (now < opening) {
        return {
            open: false,
            title: "Fechado agora",
            description: `Abre hoje às ${workingDay.openingTime}`,
        };
    }

    const next =
        getNextWorkingDay(barbershop);

    return {
        open: false,
        title: "Fechado agora",
        description: next
            ? `Abre ${next.offset === 1 ? "amanhã" : "no próximo dia"} às ${next.workingDay.openingTime}`
            : null,
    };
}

export function BarbershopHeader({
    barbershop,
}: BarbershopHeaderProps) {
    const status =
        getStatusInfo(barbershop);

    return (
        <section className="relative overflow-hidden">
            {/* Background */}
            <div
                className="
                    absolute inset-x-0 top-0 h-80
                    bg-linear-to-b
                    from-emerald-950/60
                    via-emerald-950/10
                    to-transparent
                    blur-2xl
                "
            />

            <div
                className="
                    relative mx-auto flex max-w-4xl
                    flex-col items-center
                    px-4 pb-8 pt-10
                    text-center
                    sm:pb-10 sm:pt-14
                "
            >
                {/* Foto */}
                <div
                    className="
                        relative flex h-28 w-28 shrink-0
                        items-center justify-center
                        overflow-hidden rounded-full
                        border-2 border-emerald-500
                        bg-[#111820]
                        text-2xl font-bold text-white
                        shadow-[0_0_40px_rgba(16,185,129,0.18)]
                        sm:h-32 sm:w-32
                    "
                >
                    {barbershop.profileImageUrl ? (
                        <Image
                            src={barbershop.profileImageUrl}
                            alt={`Foto da ${barbershop.name}`}
                            fill
                            priority
                            unoptimized
                            className="object-cover"
                            sizes="128px"
                        />
                    ) : (
                        <span>
                            {getInitials(
                                barbershop.name,
                            )}
                        </span>
                    )}
                </div>

                {/* Nome */}
                <h1
                    className="
                        mt-5 text-3xl font-bold
                        tracking-tight text-white
                        sm:text-4xl
                    "
                >
                    {barbershop.name}
                </h1>

                {/* Status */}
                <div
                    className={`
                        mt-4 inline-flex items-center
                        gap-2 rounded-full px-4 py-2
                        text-xs font-semibold
                        ${
                            status.open
                                ? "bg-emerald-500 text-black"
                                : "bg-red-500 text-white"
                        }
                    `}
                >
                    <span
                        className={`
                            h-1.5 w-1.5 rounded-full
                            ${
                                status.open
                                    ? "bg-black"
                                    : "bg-white"
                            }
                        `}
                    />

                    {status.open
                        ? "ABERTO"
                        : "FECHADO"}
                </div>

                {/* Informação mais importante: hoje */}
                <div className="mt-3 flex flex-col items-center">
                    <p
                        className={`
                            text-sm font-medium
                            ${
                                status.open
                                    ? "text-emerald-400"
                                    : "text-white"
                            }
                        `}
                    >
                        {status.title}
                    </p>

                    {status.description && (
                        <p className="mt-0.5 text-xs text-neutral-500">
                            {status.description}
                        </p>
                    )}
                </div>

                {/* Horários completos */}
                <div
                    className="
                        mt-5 flex max-w-full items-center
                        gap-2 overflow-hidden rounded-full
                        border border-neutral-900
                        bg-[#090909]/90 px-4 py-2.5
                        text-xs text-neutral-500
                        backdrop-blur
                    "
                >
                    <Clock3
                        size={14}
                        className="shrink-0 text-emerald-500"
                    />

                    <span className="truncate">
                        {barbershop.workingDays
                            .filter(
                                (day) =>
                                    day.active,
                            )
                            .sort(
                                (a, b) =>
                                    a.dayOfWeek -
                                    b.dayOfWeek,
                            )
                            .map(
                                (day) =>
                                    `${getDayShort(
                                        day.dayOfWeek,
                                    )}: ${day.openingTime}-${day.closingTime}`,
                            )
                            .join(" • ")}
                    </span>
                </div>
            </div>
        </section>
    );
}

function getDayShort(dayOfWeek: number) {
    const days = [
        "Dom",
        "Seg",
        "Ter",
        "Qua",
        "Qui",
        "Sex",
        "Sáb",
    ];

    return days[dayOfWeek] ?? "";
}