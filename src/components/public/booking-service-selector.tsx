"use client";

import {
    Check,
    Clock3,
    Plus,
    Scissors,
} from "lucide-react";

import type {
    PublicService,
} from "@/types/public";

import Image from "next/image";

interface BookingServiceSelectorProps {
    services: PublicService[];

    selectedServiceIds: string[];

    onChange: (
        serviceIds: string[],
    ) => void;
}

export function BookingServiceSelector({
    services,
    selectedServiceIds,
    onChange,
}: BookingServiceSelectorProps) {
    function toggleService(
        serviceId: string,
    ) {
        const selected =
            selectedServiceIds.includes(
                serviceId,
            );

        if (selected) {
            if (
                selectedServiceIds.length ===
                1
            ) {
                return;
            }

            onChange(
                selectedServiceIds.filter(
                    (id) =>
                        id !==
                        serviceId,
                ),
            );

            return;
        }

        onChange([
            ...selectedServiceIds,
            serviceId,
        ]);
    }

    return (
        <section>
            <div className="mb-4 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-950/60 text-emerald-400">
                    <Scissors
                        size={17}
                    />
                </div>

                <div>
                    <h2 className="text-sm font-semibold text-white">
                        Escolha os serviços
                    </h2>

                    <p className="text-xs text-neutral-500">
                        Você pode selecionar mais de um
                    </p>
                </div>
            </div>

            <div className="grid gap-3">
                {services.map(
                    (service) => {
                        const selected =
                            selectedServiceIds.includes(
                                service.id,
                            );

                        return (
                            <button
                                key={
                                    service.id
                                }
                                type="button"
                                onClick={() =>
                                    toggleService(
                                        service.id,
                                    )
                                }
                                className={`
                                    flex
                                    items-center
                                    gap-4
                                    rounded-2xl
                                    border
                                    p-4
                                    text-left
                                    transition
                                    ${
                                        selected
                                            ? "border-emerald-500 bg-emerald-500/5"
                                            : "border-neutral-900 bg-[#090909] hover:border-neutral-800 hover:cursor-pointer"
                                    }
                                `}
                            >
                                <div
                                    className="
                                        h-16
                                        w-16
                                        shrink-0
                                        overflow-hidden
                                        rounded-xl
                                        bg-neutral-950
                                    "
                                >
                                    {service.imageUrl ? (
                                        <Image
                                            width={23}
                                            height={23}
                                            src={service.imageUrl}
                                            alt={service.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center">
                                            <Scissors
                                                size={
                                                    21
                                                }
                                                className="text-neutral-700"
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-semibold text-white">
                                        {
                                            service.name
                                        }
                                    </p>

                                    {service.description && (
                                        <p className="mt-1 line-clamp-1 text-xs text-neutral-500">
                                            {
                                                service.description
                                            }
                                        </p>
                                    )}

                                    <div className="mt-2 flex items-center gap-3 text-xs">
                                        <span className="flex items-center gap-1 text-neutral-500">
                                            <Clock3
                                                size={
                                                    12
                                                }
                                            />

                                            {
                                                service.durationMinutes
                                            }{" "}
                                            min
                                        </span>

                                        <span className="font-semibold text-emerald-400">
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
                                </div>

                                <div
                                    className={`
                                        flex
                                        h-8
                                        w-8
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-full
                                        border
                                        ${
                                            selected
                                                ? "border-emerald-500 bg-emerald-500 text-black"
                                                : "border-neutral-800 text-neutral-700"
                                        }
                                    `}
                                >
                                    {selected ? (
                                        <Check
                                            size={
                                                16
                                            }
                                        />
                                    ) : (
                                        <Plus
                                            size={
                                                16
                                            }
                                        />
                                    )}
                                </div>
                            </button>
                        );
                    },
                )}
            </div>
        </section>
    );
}