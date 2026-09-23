"use client";

import {
    Clock3,
    Scissors,
} from "lucide-react";

import type {
    PublicService,
} from "@/types/public";

interface BookingSummaryProps {
    services: PublicService[];
    selectedServiceIds: string[];
    selectedDate: string;
    selectedTime: string | null;
    onContinue: () => void;
}

export function BookingSummary({
    services,
    selectedServiceIds,
    selectedDate,
    selectedTime,
    onContinue,
}: BookingSummaryProps) {
    const selectedServices =
        services.filter((service) =>
            selectedServiceIds.includes(
                service.id,
            ),
        );

    const totalDuration =
        selectedServices.reduce(
            (total, service) =>
                total +
                service.durationMinutes,
            0,
        );

    const totalPrice =
        selectedServices.reduce(
            (total, service) =>
                total +
                Number(service.price),
            0,
        );

    const canContinue =
        Boolean(
            selectedDate &&
                selectedTime &&
                selectedServices.length,
        );

    return (
        <aside className="rounded-2xl border border-neutral-900 bg-[#090909] p-5">
            <div className="flex items-center gap-2">
                <Scissors
                    size={17}
                    className="text-emerald-400"
                />

                <h2 className="text-sm font-semibold text-white">
                    Seu agendamento
                </h2>
            </div>

            <div className="mt-4 space-y-3">
                {selectedServices.map(
                    (service) => (
                        <div
                            key={
                                service.id
                            }
                            className="flex items-center justify-between gap-4"
                        >
                            <div className="min-w-0">
                                <p className="truncate text-sm text-white">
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

            <div className="my-4 border-t border-neutral-900" />

            <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-500">
                    Duração
                </span>

                <span className="flex items-center gap-1 text-neutral-300">
                    <Clock3
                        size={12}
                    />

                    {
                        totalDuration
                    }{" "}
                    min
                </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
                <span className="text-sm text-neutral-500">
                    Total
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

            <button
                type="button"
                disabled={!canContinue}
                onClick={onContinue}
                className="
                    mt-5
                    flex
                    h-12
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-emerald-500
                    px-4
                    text-sm
                    font-semibold
                    text-black
                    transition
                    hover:bg-emerald-400
                    disabled:cursor-not-allowed
                    disabled:bg-neutral-900
                    disabled:text-neutral-600
                "
            >
                Revisar agendamento
            </button>
        </aside>
    );
}