import type { Product } from "./products-types";

export function formatCurrency(value: number | string) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(Number(value) || 0);
}

export function getStockStatus(product: Product) {
    if (!product.trackStock) {
        return {
        label: "Sem controle",
        className: "border-border bg-secondary text-muted-foreground",
        };
    }

    if (product.stockQuantity === 0) {
        return {
        label: "Sem estoque",
        className: "border-destructive/30 bg-destructive/10 text-destructive",
        };
    }

    if (product.stockQuantity <= product.minStock) {
        return {
        label: "Estoque baixo",
        className: "border-warning/30 bg-warning/10 text-warning",
        };
    }

    return {
        label: "Em estoque",
        className: "border-success/30 bg-success/10 text-success",
  };
}

export function getProductTypeLabel(type: Product["type"]) {
  return type === "RESALE" ? "Revenda" : "Consumo interno";
}

export function getProductImageUrl(path: string | null) {
    if (!path) return null;

    if (path.startsWith("https://") || path.startsWith("http://")) {
        return path;
    }

    return path.startsWith("/") ? path : `/${path}`;
}