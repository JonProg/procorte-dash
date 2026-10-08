"use client";

import { Clock3, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

interface BookingTimeSlotsProps {
    slots: string[];
    selectedTime: string | null;
    onChange: (time: string) => void;
    loading: boolean;
    error: boolean;
}

const SLOTS_PER_PAGE = 12;

export function BookingTimeSlots({
    slots,
    selectedTime,
    onChange,
    loading,
    error,
}: BookingTimeSlotsProps) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.max(
        1,
        Math.ceil(slots.length / SLOTS_PER_PAGE),
    );

    const safePage = Math.min(currentPage, totalPages);

    const currentSlots = useMemo(() => {
        const start = (safePage - 1) * SLOTS_PER_PAGE;
        const end = start + SLOTS_PER_PAGE;

        return slots.slice(start, end);
    }, [slots, safePage]);


    const hasPreviousPage = safePage > 1;
    const hasNextPage = safePage < totalPages;

    function handlePreviousPage() {
        if (!hasPreviousPage) return;

        setCurrentPage((page) => Math.max(1, page - 1));
    }

    function handleNextPage() {
        if (!hasNextPage) return;

        setCurrentPage((page) =>
            Math.min(totalPages, page + 1),
        );
    }

    return (
        <section>
            <div className="mb-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-950/60 text-emerald-400">
                        <Clock3 size={17} />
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
                    <div className="grid grid-cols-3 gap-2">
                        {Array.from({ length: SLOTS_PER_PAGE }).map(
                            (_, index) => (
                                <div
                                    key={index}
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
                    <>
                        {/* Cabeçalho da paginação */}
                        <div className="mb-3 flex items-center justify-between gap-3">
                            <div>
                                <p className="text-xs font-medium text-neutral-400">
                                    Horários Disponíveis
                                </p>

                                {totalPages > 1 && (
                                    <p className="mt-0.5 text-[11px] text-neutral-600">
                                        Página {safePage} de {totalPages}
                                    </p>
                                )}
                            </div>

                            {totalPages > 1 && (
                                <div className="text-[11px] text-neutral-600">
                                    {hasNextPage
                                        ? "Há mais horários"
                                        : "Últimos horários"}
                                </div>
                            )}
                        </div>

                        {/* Horários */}
                        <div className="grid grid-cols-3 gap-2">
                            {currentSlots.map((slot) => {
                                const selected =
                                    selectedTime === slot;

                                return (
                                    <button
                                        key={slot}
                                        type="button"
                                        onClick={() => onChange(slot)}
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
                                        {slot}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Paginação */}
                        {totalPages > 1 && (
                            <div className="mt-4 border-t border-neutral-900 pt-4">
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={handlePreviousPage}
                                        disabled={!hasPreviousPage}
                                        className="
                                            flex h-11 w-11 shrink-0
                                            items-center justify-center
                                            rounded-xl
                                            border border-neutral-800
                                            bg-black
                                            text-neutral-400
                                            transition
                                            hover:border-neutral-700
                                            hover:text-white
                                            disabled:cursor-not-allowed
                                            disabled:opacity-30
                                        "
                                        aria-label="Horários anteriores"
                                    >
                                        <ChevronLeft size={18} />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleNextPage}
                                        disabled={!hasNextPage}
                                        className={`
                                            flex h-11 flex-1 items-center
                                            justify-center gap-2 rounded-xl
                                            border text-sm font-semibold
                                            transition
                                            ${
                                                hasNextPage
                                                    ? "border-neutral-800 bg-black text-white hover:border-emerald-500/50 hover:text-emerald-400"
                                                    : "cursor-not-allowed border-neutral-900 bg-neutral-950 text-neutral-700"
                                            }
                                        `}
                                    >
                                        {hasNextPage ? (
                                            <>
                                                Próximos horários
                                                <ChevronRight size={17} />
                                            </>
                                        ) : (
                                            <>
                                                Últimos horários
                                            </>
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleNextPage}
                                        disabled={!hasNextPage}
                                        className="
                                            flex h-11 w-11 shrink-0
                                            items-center justify-center
                                            rounded-xl
                                            border border-neutral-800
                                            bg-black
                                            text-neutral-400
                                            transition
                                            hover:border-neutral-700
                                            hover:text-white
                                            disabled:cursor-not-allowed
                                            disabled:opacity-30
                                        "
                                        aria-label="Próximos horários"
                                    >
                                        <ChevronRight size={18} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}