"use client";

import {
    CalendarDays,
    Clock3,
    Scissors,
} from "lucide-react";

import type {
    PublicService,
} from "@/types/public";

interface BookingReviewCardProps {
    barbershopName: string;
    services: PublicService[];
    date: string;
    time: string;
    timezone: string;
}

function formatDate(
    date: string,
    timezone: string,
) {
    const [year, month, day] =
        date.split("-").map(Number);

    return new Intl.DateTimeFormat(
        "pt-BR",
        {
            timeZone: timezone,
            weekday: "long",
            day: "2-digit",
            month: "long",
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

export function BookingReviewCard({
    barbershopName,
    services,
    date,
    time,
    timezone,
}: BookingReviewCardProps) {
    const totalDuration =
        services.reduce(
            (total, service) =>
                total +
                service.durationMinutes,
            0,
        );

    const totalPrice =
        services.reduce(
            (total, service) =>
                total +
                Number(service.price),
            0,
        );

    return (
        <div className="overflow-hidden rounded-2xl border border-neutral-900 bg-[#090909]">
            {/* Barbearia */}
            <div className="border-b border-neutral-900 px-5 py-4">
                <h2 className="text-base font-semibold text-white">
                    {barbershopName}
                </h2>
            </div>

            {/* Serviços */}
            <div className="px-5">
                {services.map(
                    (service) => (
                        <div
                            key={
                                service.id
                            }
                            className="flex items-center justify-between gap-4 border-b border-neutral-900 py-4"
                        >
                            <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-950/60 text-emerald-400">
                                    <Scissors
                                        size={
                                            16
                                        }
                                    />
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-white">
                                        {
                                            service.name
                                        }
                                    </p>

                                    <p className="mt-0.5 text-xs text-neutral-600">
                                        {
                                            service.durationMinutes
                                        }{" "}
                                        min
                                    </p>
                                </div>
                            </div>

                            <span className="shrink-0 text-sm font-semibold text-emerald-400">
                                {Number(
                                    service.price,
                                ).toLocaleString(
                                    "pt-BR",
                                    {
                                        style:
                                            "currency",
                                        currency:
                                            "BRL",
                                    },
                                )}
                            </span>
                        </div>
                    ),
                )}
            </div>

            {/* Data */}
            <div className="px-5">
                <div className="flex items-center gap-3 border-b border-neutral-900 py-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-900 text-neutral-400">
                        <CalendarDays
                            size={
                                16
                            }
                        />
                    </div>

                    <div>
                        <p className="text-sm capitalize text-white">
                            {formatDate(
                                date,
                                timezone,
                            )}
                        </p>

                        <p className="mt-0.5 text-xs text-neutral-600">
                            Data do atendimento
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 py-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-900 text-neutral-400">
                        <Clock3
                            size={
                                16
                            }
                        />
                    </div>

                    <div>
                        <p className="text-sm text-white">
                            {time} •{" "}
                            {
                                totalDuration
                            }{" "}
                            min
                        </p>

                        <p className="mt-0.5 text-xs text-neutral-600">
                            Horário do atendimento
                        </p>
                    </div>
                </div>
            </div>

            {/* Total */}
            <div className="border-t border-neutral-900 px-5 py-4">
                <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-500">
                        Subtotal
                    </span>

                    <span className="text-sm text-white">
                        {totalPrice.toLocaleString(
                            "pt-BR",
                            {
                                style:
                                    "currency",
                                currency:
                                    "BRL",
                            },
                        )}
                    </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                    <span className="text-base font-semibold text-white">
                        Total Final
                    </span>

                    <span className="text-xl font-bold text-emerald-400">
                        {totalPrice.toLocaleString(
                            "pt-BR",
                            {
                                style:
                                    "currency",
                                currency:
                                    "BRL",
                            },
                        )}
                    </span>
                </div>
            </div>
        </div>
    );
}