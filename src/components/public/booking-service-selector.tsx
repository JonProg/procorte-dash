"use client";

import {
    Check,
    ChevronDown,
    Clock3,
    Plus,
    Scissors,
} from "lucide-react";
import type { PublicService } from "@/types/public";
import Image from "next/image";

interface BookingServiceSelectorProps {
    services: PublicService[];
    selectedServiceIds: string[];
    onChange: (serviceIds: string[]) => void;
}

export function BookingServiceSelector({
    services,
    selectedServiceIds,
    onChange,
}: BookingServiceSelectorProps) {
    function toggleService(serviceId: string) {
        const selected =
            selectedServiceIds.includes(serviceId);

        if (selected) {
            // Mantém pelo menos um serviço selecionado.
            if (selectedServiceIds.length === 1) {
                return;
            }

            onChange(
                selectedServiceIds.filter(
                    (id) => id !== serviceId,
                ),
            );

            return;
        }

        onChange([
            ...selectedServiceIds,
            serviceId,
        ]);
    }

    const hasManyServices = services.length > 5;

    return (
        <section>
            {/* Cabeçalho */}
            <div className="mb-4 flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-950/60 text-emerald-400">
                        <Scissors size={17} />
                    </div>

                    <div className="min-w-0">
                        <h2 className="text-sm font-semibold text-white">
                            Escolha os serviços
                        </h2>

                        <p className="text-xs text-neutral-500">
                            Você pode selecionar mais de um
                        </p>
                    </div>
                </div>

                {/* Contador */}
                {selectedServiceIds.length > 0 && (
                    <div className="shrink-0 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400">
                        {selectedServiceIds.length}{" "}
                        {selectedServiceIds.length === 1
                            ? "selecionado"
                            : "selecionados"}
                    </div>
                )}
            </div>

            {/* Lista de serviços */}
            <div
                className={`
                    relative
                    ${
                        hasManyServices
                            ? "max-h-[52vh] overflow-y-auto pr-1 sm:max-h-none sm:overflow-visible sm:pr-0"
                            : ""
                    }
                `}
            >
                <div className="grid gap-3">
                    {services.map((service) => {
                        const selected =
                            selectedServiceIds.includes(
                                service.id,
                            );

                        return (
                            <button
                                key={service.id}
                                type="button"
                                onClick={() =>
                                    toggleService(service.id)
                                }
                                aria-pressed={selected}
                                className={`
                                    group
                                    flex
                                    w-full
                                    items-center
                                    gap-3
                                    rounded-2xl
                                    border
                                    p-3
                                    text-left
                                    transition-all
                                    duration-150
                                    active:scale-[0.99]
                                    sm:gap-4
                                    sm:p-4
                                    ${
                                        selected
                                            ? "border-emerald-500 bg-emerald-500/5"
                                            : "border-neutral-900 bg-[#090909] hover:border-neutral-800"
                                    }
                                `}
                            >
                                {/* Imagem */}
                                <div
                                    className={`
                                        relative
                                        h-16
                                        w-16
                                        shrink-0
                                        overflow-hidden
                                        rounded-xl
                                        bg-neutral-950
                                        sm:h-18
                                        sm:w-18
                                        ${
                                            selected
                                                ? "ring-1 ring-emerald-500/30"
                                                : ""
                                        }
                                    `}
                                >
                                    {service.imageUrl ? (
                                        <Image
                                            src={service.imageUrl}
                                            alt={service.name}
                                            fill
                                            sizes="72px"
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center">
                                            <Scissors
                                                size={21}
                                                className="text-neutral-700"
                                            />
                                        </div>
                                    )}
                                </div>

                                {/* Informações */}
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold text-white">
                                        {service.name}
                                    </p>

                                    {service.description && (
                                        <p className="mt-1 line-clamp-2 text-xs leading-4 text-neutral-500">
                                            {service.description}
                                        </p>
                                    )}

                                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                                        <span className="flex items-center gap-1 text-neutral-500">
                                            <Clock3 size={12} />
                                            {service.durationMinutes} min
                                        </span>

                                        <span className="font-semibold text-emerald-400">
                                            {Number(
                                                service.price,
                                            ).toLocaleString(
                                                "pt-BR",
                                                {
                                                    style: "currency",
                                                    currency: "BRL",
                                                },
                                            )}
                                        </span>
                                    </div>
                                </div>

                                {/* Indicador de seleção */}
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
                                        transition-all
                                        duration-150
                                        ${
                                            selected
                                                ? "border-emerald-500 bg-emerald-500 text-black"
                                                : "border-neutral-800 text-neutral-700 group-hover:border-neutral-700 group-hover:text-neutral-500"
                                        }
                                    `}
                                >
                                    {selected ? (
                                        <Check
                                            size={16}
                                            strokeWidth={2.5}
                                        />
                                    ) : (
                                        <Plus size={16} />
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Indicador de que existe mais conteúdo */}
                {hasManyServices && (
                    <div className="pointer-events-none sticky bottom-0 flex h-12 items-end justify-center bg-linear-to-t from-black via-black/80 to-transparent pb-1 sm:hidden">
                        <div className="flex items-center gap-1 text-[11px] text-neutral-500">
                            <span>Deslize para ver mais</span>
                            <ChevronDown
                                size={13}
                                className="animate-bounce"
                            />
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}