"use client";

import { Clock3, Check } from "lucide-react";

import { Card } from "@/components/ui/card";

import {
    services,
} from "./appointment-types";

interface AppointmentServicesStepProps {
    selectedServices: string[];
    onToggleService: (serviceId: string) => void;
}

export function AppointmentServicesStep({
    selectedServices,
    onToggleService,
}: AppointmentServicesStepProps) {
    const selectedServiceData = services.filter(
        (service) =>
            selectedServices.includes(service.id)
    );

    const totalPrice = selectedServiceData.reduce(
        (total, service) =>
            total + service.price,
        0
    );

    const totalDuration = selectedServiceData.reduce(
        (total, service) =>
            total + service.durationMinutes,
        0
    );

    const hours = Math.floor(
        totalDuration / 60
    );

    const minutes = totalDuration % 60;

    const formattedDuration =
        hours === 0
            ? `${minutes}min`
            : minutes === 0
              ? `${hours}h`
              : `${hours}h ${minutes}min`;

    return (
        <div className="space-y-4">
            <div>
                <h3 className="text-sm font-semibold">
                    Escolha os serviços
                </h3>

                <p className="mt-1 text-xs text-neutral-500">
                    Você pode selecionar mais de um serviço.
                </p>
            </div>

            <div className="space-y-2">
                {services.map((service) => {
                    const selected =
                        selectedServices.includes(
                            service.id
                        );

                    return (
                        <button
                            key={service.id}
                            type="button"
                            onClick={() =>
                                onToggleService(
                                    service.id
                                )
                            }
                            className={`
                                flex
                                w-full
                                items-center
                                gap-3
                                rounded-xl
                                border
                                p-4
                                text-left
                                transition
                                ${
                                    selected
                                        ? "border-emerald-500/60 bg-emerald-500/5"
                                        : "border-neutral-800 bg-neutral-950 hover:border-neutral-700"
                                }
                            `}
                        >
                            <div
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
                                        selected
                                            ? "border-emerald-500 bg-emerald-500 text-black"
                                            : "border-neutral-700"
                                    }
                                `}
                            >
                                {selected && (
                                    <Check size={13} />
                                )}
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold">
                                    {service.name}
                                </p>

                                <div className="mt-1 flex items-center gap-2 text-xs text-neutral-500">
                                    <span>
                                        {service.durationMinutes} min
                                    </span>

                                    <span>•</span>

                                    <span>
                                        R$ {service.price.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>

            {selectedServices.length > 0 && (
                <Card className="border-neutral-800 bg-neutral-950 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-neutral-500">
                                Selecionados
                            </p>

                            <p className="mt-1 text-sm font-semibold">
                                {selectedServices.length} serviço(s)
                            </p>
                        </div>

                        <div className="text-right">
                            <p className="text-xs text-neutral-500">
                                Total
                            </p>

                            <p className="mt-1 text-lg font-bold text-emerald-400">
                                R$ {totalPrice.toFixed(2)}
                            </p>
                        </div>
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-xs text-neutral-500">
                        <Clock3 size={14} />

                        Duração total:{" "}
                        {formattedDuration}
                    </div>
                </Card>
            )}
        </div>
    );
}