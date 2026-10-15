import { ProductCard } from "./product-card";
import { ProductsEmptyState } from "./products-empty-state";

import type { Product } from "./products-types";

interface ProductsGridProps {
  products: Product[];
  hasFilters: boolean;
  onCreate: () => void;
  onClearFilters: () => void;
  onEdit: (product: Product) => void;
  onAdjustStock: (product: Product) => void;
  onToggleActive: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductsGrid({
  products,
  hasFilters,
  onCreate,
  onClearFilters,
  onEdit,
  onAdjustStock,
  onToggleActive,
  onDelete,
}: ProductsGridProps) {
  if (products.length === 0) {
    return (
      <ProductsEmptyState
        hasFilters={hasFilters}
        onCreate={onCreate}
        onClearFilters={onClearFilters}
      />
    );
  }

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onEdit={onEdit}
          onAdjustStock={onAdjustStock}
          onToggleActive={onToggleActive}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}