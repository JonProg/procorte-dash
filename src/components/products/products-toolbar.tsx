import { Search, SlidersHorizontal, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import type { ProductFilters } from "./products-types";

interface ProductsToolbarProps {
  filters: ProductFilters;
  onChange: (filters: ProductFilters) => void;
  resultCount: number;
}

export function ProductsToolbar({
  filters,
  onChange,
  resultCount,
}: ProductsToolbarProps) {
  const hasFilters =
    filters.search !== "" ||
    filters.type !== "ALL" ||
    filters.status !== "ALL" ||
    filters.stock !== "ALL";

  function update<K extends keyof ProductFilters>(
    key: K,
    value: ProductFilters[K],
  ) {
    onChange({ ...filters, [key]: value });
  }

  function clearFilters() {
    onChange({
      search: "",
      type: "ALL",
      status: "ALL",
      stock: "ALL",
    });
  }

  const selectClass =
    "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-ring sm:w-auto";

  return (
    <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <SlidersHorizontal size={16} className="text-muted-foreground" />
        <h2 className="text-sm font-medium text-foreground">
          Produtos cadastrados
        </h2>
        <span className="rounded-md bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
          {resultCount}
        </span>
      </div>

      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />

          <Input
            value={filters.search}
            onChange={(event) => update("search", event.target.value)}
            placeholder="Buscar por nome ou descrição..."
            className="h-10 border-input bg-background pl-9"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:flex">
          <select
            value={filters.type}
            onChange={(event) =>
              update("type", event.target.value as ProductFilters["type"])
            }
            className={selectClass}
            aria-label="Filtrar por tipo"
          >
            <option value="ALL">Todos os tipos</option>
            <option value="RESALE">Revenda</option>
            <option value="CONSUMPTION">Consumo interno</option>
          </select>

          <select
            value={filters.status}
            onChange={(event) =>
              update("status", event.target.value as ProductFilters["status"])
            }
            className={selectClass}
            aria-label="Filtrar por status"
          >
            <option value="ALL">Todos os status</option>
            <option value="ACTIVE">Ativos</option>
            <option value="INACTIVE">Inativos</option>
          </select>

          <select
            value={filters.stock}
            onChange={(event) =>
              update("stock", event.target.value as ProductFilters["stock"])
            }
            className={selectClass}
            aria-label="Filtrar por estoque"
          >
            <option value="ALL">Todo o estoque</option>
            <option value="LOW">Estoque baixo</option>
            <option value="WITHOUT_STOCK">Sem estoque</option>
          </select>
        </div>
      </div>

      {hasFilters && (
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="gap-1.5 text-muted-foreground"
          >
            <X size={14} />
            Limpar filtros
          </Button>
        </div>
      )}
    </section>
  );
}