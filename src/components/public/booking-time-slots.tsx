"use client";

import {
    Clock3,
} from "lucide-react";

interface BookingTimeSlotsProps {
    slots: string[];

    selectedTime: string | null;

    onChange: (
        time: string,
    ) => void;

    loading: boolean;

    error: boolean;
}

export function BookingTimeSlots({
    slots,
    selectedTime,
    onChange,
    loading,
    error,
}: BookingTimeSlotsProps) {
    return (
        <section>
            <div className="mb-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-950/60 text-emerald-400">
                        <Clock3
                            size={17}
                        />
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold text-white">
                            Selecione o horário
                        </h2>

                        <p className="text-xs text-neutral-500">
                            Escolha um horário disponível
                        </p>
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-neutral-900 bg-[#090909] p-4 sm:p-5">
                {loading ? (
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                        {Array.from({
                            length: 10,
                        }).map(
                            (_, index) => (
                                <div
                                    key={
                                        index
                                    }
                                    className="h-11 animate-pulse rounded-xl bg-neutral-900"
                                />
                            ),
                        )}
                    </div>
                ) : error ? (
                    <div className="py-10 text-center">
                        <p className="text-sm font-medium text-red-400">
                            Não foi possível carregar os horários.
                        </p>

                        <p className="mt-1 text-xs text-neutral-600">
                            Tente novamente.
                        </p>
                    </div>
                ) : slots.length === 0 ? (
                    <div className="py-10 text-center">
                        <Clock3
                            size={34}
                            className="mx-auto text-neutral-700"
                        />

                        <p className="mt-4 text-sm font-medium text-neutral-400">
                            Nenhum horário disponível para esta data.
                        </p>

                        <p className="mt-1 text-xs text-neutral-600">
                            Tente selecionar outra data.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                        {slots.map(
                            (slot) => {
                                const selected =
                                    selectedTime ===
                                    slot;

                                return (
                                    <button
                                        key={
                                            slot
                                        }
                                        type="button"
                                        onClick={() =>
                                            onChange(
                                                slot,
                                            )
                                        }
                                        className={`
                                            h-11
                                            rounded-xl
                                            border
                                            text-sm
                                            font-semibold
                                            transition
                                            ${
                                                selected
                                                    ? "border-emerald-500 bg-emerald-500 text-black"
                                                    : "border-neutral-800 bg-black text-neutral-300 hover:border-emerald-500/50 hover:text-white"
                                            }
                                        `}
                                    >
                                        {
                                            slot
                                        }
                                    </button>
                                );
                            },
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}