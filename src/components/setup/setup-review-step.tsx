"use client";

import Image from "next/image";

import {
    Clock3,
    Store,
} from "lucide-react";

import {
    DAYS,
} from "./setup-constants";

import type {
    WorkingDay,
} from "./setup-types";

interface SetupReviewStepProps {
    name: string;
    phone: string;
    address: string;

    workingDays: WorkingDay[];

    hasBreak: boolean;
    breakStart: string;
    breakEnd: string;

    preview: string | null;
}

export function SetupReviewStep({
    name,
    phone,
    address,
    workingDays,
    hasBreak,
    breakStart,
    breakEnd,
    preview,
}: SetupReviewStepProps) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-semibold text-white">
                    Confira suas informações
                </h2>

                <p className="mt-1 text-sm text-neutral-500">
                    Revise os dados antes de criar sua barbearia.
                </p>
            </div>

            {/* Identidade */}
            <div className="rounded-2xl border border-neutral-900 bg-neutral-950 p-4">
                <div className="flex items-center gap-4">
                    {preview ? (
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-neutral-800">
                            <Image
                                src={preview}
                                alt=""
                                fill
                                unoptimized
                                className="object-cover"
                            />
                        </div>
                    ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-neutral-900 text-neutral-600">
                            <Store size={22} />
                        </div>
                    )}

                    <div className="min-w-0">
                        <p className="truncate font-medium text-white">
                            {name}
                        </p>

                        <p className="mt-1 text-sm text-neutral-500">
                            {phone}
                        </p>

                        {address && (
                            <p className="mt-1 truncate text-xs text-neutral-700">
                                {address}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Funcionamento */}
            <div className="rounded-2xl border border-neutral-900 bg-neutral-950 p-4">
                <div className="mb-4 flex items-center gap-2">
                    <Clock3
                        size={16}
                        className="text-emerald-400"
                    />

                    <p className="text-sm font-medium text-white">
                        Funcionamento
                    </p>
                </div>

                <div className="space-y-2.5">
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
                                className="flex items-center justify-between gap-4"
                            >
                                <span className="text-sm text-neutral-500">
                                    {day.label}
                                </span>

                                {current.active ? (
                                    <span className="text-sm text-white">
                                        {
                                            current.openingTime
                                        }{" "}
                                        -{" "}
                                        {
                                            current.closingTime
                                        }
                                    </span>
                                ) : (
                                    <span className="text-sm text-neutral-700">
                                        Fechado
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Pausa */}
            <div className="rounded-2xl border border-neutral-900 bg-neutral-950 p-4">
                <p className="text-xs text-neutral-600">
                    Pausa
                </p>

                <p className="mt-1 text-sm text-white">
                    {hasBreak
                        ? `${breakStart} - ${breakEnd}`
                        : "Sem horário de pausa"}
                </p>
            </div>
        </div>
    );
}