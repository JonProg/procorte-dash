"use client";

import { Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export type DateFilter =
    | "all"
    | "today"
    | "yesterday"
    | "last3"
    | "last7"
    | "custom";

interface AppointmentsFiltersProps {
    dateFilter: DateFilter;
    onDateFilterChange: (value: DateFilter) => void;
    status: string;
    onStatusChange: (value: string) => void;
    search: string;
    onSearchChange: (value: string) => void;
    total: number;
}

const dateFilters: {
    label: string;
    value: DateFilter;
}[] = [
    {
        label: "Todos",
        value: "all",
    },
    {
        label: "Hoje",
        value: "today",
    },
    {
        label: "Ontem",
        value: "yesterday",
    },
    {
        label: "Últimos 3 dias",
        value: "last3",
    },
    {
        label: "Últimos 7 dias",
        value: "last7",
    },
    {
        label: "Personalizado",
        value: "custom",
    },
];

export function AppointmentsFilters({
    dateFilter,
    onDateFilterChange,
    status,
    onStatusChange,
    search,
    onSearchChange,
    total,
}: AppointmentsFiltersProps) {
    return (
        <div className="space-y-4">
            {/* Filtro de período */}
            <div className="flex gap-2 overflow-x-auto pb-1">
                {dateFilters.map((filter) => {
                    const active =
                        dateFilter === filter.value;

                    return (
                        <button
                            key={filter.value}
                            type="button"
                            onClick={() =>
                                onDateFilterChange(
                                    filter.value
                                )
                            }
                            className={`
                                shrink-0
                                rounded-full
                                border
                                px-4
                                py-2
                                text-sm
                                font-medium
                                transition
                                ${
                                    active
                                        ? "border-emerald-500 bg-emerald-500 text-black"
                                        : "border-neutral-900 bg-[#090909] text-neutral-400 hover:border-neutral-700 hover:text-white"
                                }
                            `}
                        >
                            {filter.label}
                        </button>
                    );
                })}
            </div>

            {/* Busca + Status */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative">
                        <Filter
                            size={17}
                            className="
                                pointer-events-none
                                absolute
                                left-3
                                top-1/2
                                -translate-y-1/2
                                text-neutral-500
                            "
                        />

                        <select
                            value={status}
                            onChange={(event) =>
                                onStatusChange(
                                    event.target.value
                                )
                            }
                            className="
                                h-11
                                w-full
                                appearance-none
                                rounded-xl
                                border
                                border-neutral-900
                                bg-[#0b0b0b]
                                pl-10
                                pr-10
                                text-sm
                                text-white
                                outline-none
                                transition
                                hover:border-neutral-700
                                focus:border-emerald-500/50
                                sm:w-64
                            "
                        >
                            <option value="ALL">
                                Todos os status
                            </option>

                            <option value="PENDING">
                                Pendentes
                            </option>

                            <option value="CONFIRMED">
                                Confirmados
                            </option>

                            <option value="COMPLETED">
                                Concluídos
                            </option>

                            <option value="CANCELLED">
                                Cancelados
                            </option>
                        </select>
                    </div>

                    <span className="text-sm text-neutral-500">
                        {total}{" "}
                        {total === 1
                            ? "agendamento"
                            : "agendamentos"}
                    </span>
                </div>

                <div className="relative w-full lg:max-w-87.5">
                    <Search
                        size={18}
                        className="
                            pointer-events-none
                            absolute
                            left-3
                            top-1/2
                            -translate-y-1/2
                            text-neutral-600
                        "
                    />

                    <Input
                        value={search}
                        onChange={(event) =>
                            onSearchChange(
                                event.target.value
                            )
                        }
                        placeholder="Buscar cliente, serviço..."
                        className="
                            h-11
                            border-neutral-900
                            bg-[#0b0b0b]
                            pl-10
                            text-sm
                            text-white
                            placeholder:text-neutral-600
                        "
                    />
                </div>
            </div>
        </div>
    );
}