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

            {/* ================================================= */}
            {/* FILTRO DE PERÍODO */}
            {/* ================================================= */}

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
                                    filter.value,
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
                                transition-all
                                duration-200

                                ${
                                    active
                                        ? `
                                            border-primary
                                            bg-primary
                                            text-primary-foreground
                                        `
                                        : `
                                            border-border
                                            bg-card
                                            text-muted-foreground
                                            hover:border-primary
                                            hover:bg-card-hover
                                            hover:text-foreground
                                        `
                                }
                            `}
                        >
                            {filter.label}
                        </button>
                    );
                })}
            </div>

            {/* ================================================= */}
            {/* BUSCA + STATUS */}
            {/* ================================================= */}

            <div
                className="
                    flex
                    flex-col
                    gap-3
                    lg:flex-row
                    lg:items-center
                    lg:justify-between
                "
            >
                <div
                    className="
                        flex
                        flex-col
                        gap-3
                        sm:flex-row
                        sm:items-center
                    "
                >

                    {/* Status */}

                    <div className="relative">
                        <Filter
                            size={17}
                            className="
                                pointer-events-none
                                absolute
                                left-3
                                top-1/2
                                -translate-y-1/2
                                text-muted-foreground
                            "
                        />

                        <select
                            value={status}
                            onChange={(event) =>
                                onStatusChange(
                                    event.target.value,
                                )
                            }
                            className="
                                h-11
                                w-full
                                appearance-none
                                rounded-xl
                                border
                                border-border
                                bg-card
                                pl-10
                                pr-10
                                text-sm
                                text-foreground
                                outline-none
                                transition-all
                                duration-200
                                hover:border-primary
                                focus:border-primary
                                focus:ring-1
                                focus:ring-primary/30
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

                    {/* Total */}

                    <span
                        className="
                            text-sm
                            text-muted-foreground
                        "
                    >
                        {total}{" "}
                        {total === 1
                            ? "agendamento"
                            : "agendamentos"}
                    </span>
                </div>

                {/* Busca */}

                <div
                    className="
                        relative
                        w-full
                        lg:max-w-87.5
                    "
                >
                    <Search
                        size={18}
                        className="
                            pointer-events-none
                            absolute
                            left-3
                            top-1/2
                            -translate-y-1/2
                            text-muted-foreground
                        "
                    />

                    <Input
                        value={search}
                        onChange={(event) =>
                            onSearchChange(
                                event.target.value,
                            )
                        }
                        placeholder="Buscar cliente, serviço..."
                        className="
                            h-11
                            border-border
                            bg-card
                            pl-10
                            text-sm
                            text-foreground
                            placeholder:text-muted-foreground
                            transition-colors
                            hover:border-primary
                            focus:border-primary
                            focus:ring-primary/30
                        "
                    />
                </div>
            </div>
        </div>
    );
}