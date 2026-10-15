import { PackageSearch, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ProductsEmptyStateProps {
  hasFilters: boolean;
  onCreate: () => void;
  onClearFilters: () => void;
}

export function ProductsEmptyState({
  hasFilters,
  onCreate,
  onClearFilters,
}: ProductsEmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card px-5 py-14 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-secondary text-muted-foreground">
        <PackageSearch size={23} />
      </div>

      <h3 className="mt-4 text-sm font-semibold text-foreground">
        {hasFilters ? "Nenhum produto encontrado" : "Sua lista está vazia"}
      </h3>

      <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-muted-foreground">
        {hasFilters
          ? "Tente alterar os filtros ou buscar por outro nome."
          : "Cadastre seus produtos para controlar preços e estoque da barbearia."}
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {hasFilters && (
          <Button variant="outline" onClick={onClearFilters}>
            Limpar filtros
          </Button>
        )}

        {!hasFilters && (
          <Button onClick={onCreate} className="gap-2">
            <Plus size={16} />
            Cadastrar produto
          </Button>
        )}
      </div>
    </div>
  );
}