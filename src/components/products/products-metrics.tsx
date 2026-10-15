
import {
  Package,
  PackageCheck,
  AlertTriangle,
  Wallet,
} from "lucide-react";

import type { Product } from "./products-types";

interface ProductsMetricsProps {
  products: Product[];
}

export function ProductsMetrics({
  products,
}: ProductsMetricsProps) {
  const totalProducts = products.length;

  const activeProducts = products.filter(
    (product) => product.active,
  ).length;

  const lowStockProducts = products.filter(
    (product) =>
      product.stockQuantity <= (product.minStock ?? 0),
  ).length;

  const inventoryValue = products.reduce(
    (total, product) =>
      total + product.costPrice * product.stockQuantity,
    0,
  );

  const metrics = [
    {
      title: "Total de produtos",
      value: totalProducts.toLocaleString("pt-BR"),
      description: "Produtos cadastrados",
      icon: Package,
    },
    {
      title: "Produtos ativos",
      value: activeProducts.toLocaleString("pt-BR"),
      description: "Disponíveis no sistema",
      icon: PackageCheck,
    },
    {
      title: "Estoque baixo",
      value: lowStockProducts.toLocaleString("pt-BR"),
      description: "No limite ou abaixo do mínimo",
      icon: AlertTriangle,
    },
    {
      title: "Valor em estoque",
      value: inventoryValue.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
      description: "Calculado pelo preço de venda",
      icon: Wallet,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;

        return (
          <div
            key={metric.title}
            className="rounded-2xl border border-neutral-800 bg-card p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm text-neutral-400">
                  {metric.title}
                </p>
                <p className="mt-3 wrap-break-word text-2xl font-semibold tracking-tight text-white">
                  {metric.value}
                </p>
              </div>

              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900">
                <Icon
                  size={19}
                  className={
                    metric.title === "Estoque baixo"
                      ? "text-amber-400"
                      : "text-emerald-400"
                  }
                />
              </div>
            </div>

            <p className="mt-3 text-xs text-neutral-500">
              {metric.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
