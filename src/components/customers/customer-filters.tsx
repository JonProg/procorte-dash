import { Search } from "lucide-react";

export type CustomerFilter = "ALL" | "ACTIVE" | "INACTIVE";

type CustomerFiltersProps = {
  search: string;
  filter: CustomerFilter;
  total: number;
  active: number;
  inactive: number;
  onSearchChange: (value: string) => void;
  onFilterChange: (filter: CustomerFilter) => void;
};

export function CustomerFilters({
    search,
    filter,
    total,
    active,
    inactive,
    onSearchChange,
    onFilterChange,
}: CustomerFiltersProps) {
    const filters: {
        label: string;
        value: CustomerFilter;
        count: number;
    }[] = [
        { label: "Todos", value: "ALL", count: total },
        { label: "Ativos", value: "ACTIVE", count: active },
        { label: "Inativos", value: "INACTIVE", count: inactive },
    ];

    return (
        <section className="space-y-3">
        <div
            className="
            flex
            h-12
            items-center
            gap-3
            rounded-2xl
            border
            border-border
            bg-card
            px-4
            transition-colors
            focus-within:border-primary
            "
        >
            <Search
            size={18}
            className="shrink-0 text-muted-foreground"
            />

            <input
            type="text"
            value={search}
            onChange={(event) =>
                onSearchChange(event.target.value)
            }
            placeholder="Buscar por nome ou telefone..."
            className="
                h-full
                min-w-0
                flex-1
                bg-transparent
                text-sm
                text-foreground
                outline-none
                placeholder:text-muted-foreground
            "
            />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
            {filters.map((item) => {
            const selected = filter === item.value;

            return (
                <button
                key={item.value}
                type="button"
                onClick={() => onFilterChange(item.value)}
                className={`
                    shrink-0
                    rounded-full
                    border
                    px-4
                    py-2
                    text-xs
                    font-medium
                    transition-all
                    duration-200
                    ${
                    selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground hover:border-primary hover:bg-card-hover hover:text-foreground"
                    }
                `}
                >
                {item.label}

                <span className="ml-2 opacity-70">
                    {item.count}
                </span>
                </button>
            );
            })}
        </div>
        </section>
    );
}