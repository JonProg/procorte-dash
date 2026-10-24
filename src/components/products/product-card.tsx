"use client";

import Image from "next/image";
import {
  ImageIcon,
  Pencil,
  PackagePlus,
  Trash2,
  AlertTriangle,
  Power,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/components/products/products-types";

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onAdjustStock: (product: Product) => void;
  onToggleActive: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductCard({
  product,
  onEdit,
  onAdjustStock,
  onToggleActive,
  onDelete,
}: ProductCardProps) {
  const minStock = product.minStock ?? 0;

  const isLowStock = product.stockQuantity <= minStock;

  const formattedPrice = Number(product.costPrice).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <article className="group overflow-hidden rounded-2xl border border-neutral-800 bg-[#0b0b0b] transition-colors hover:border-neutral-700">
      {/* Imagem do produto */}
      <div className="relative aspect-16/10 overflow-hidden bg-neutral-950">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <ImageIcon
              size={42}
              strokeWidth={1.3}
              className="text-neutral-700"
            />
          </div>
        )}

        {/* Status do produto */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span
            className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
              product.active
                ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-600"
                : "border-red-500/50 bg-red-500/20 text-red-600"
            }`}
          >
            {product.active ? "Ativo" : "Inativo"}
          </span>

          {isLowStock && (
            <span className="flex items-center gap-1 rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-400">
              <AlertTriangle size={12} />
              {product.stockQuantity <= 0
                ? "Sem estoque"
                : "Estoque baixo"}
            </span>
          )}
        </div>
      </div>

      {/* Informações do produto */}
      <div className="space-y-4 p-4">
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-white">
            {product.name}
          </h3>

          <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-neutral-500">
            {product.description || "Sem descrição"}
          </p>
        </div>

        {/* Preço e estoque */}
        <div className="flex items-end justify-between gap-3 border-t border-neutral-800 pt-4">
          <div>
            <p className="text-xs text-neutral-500">Preço de venda</p>
            <p className="mt-1 text-lg font-semibold text-white">
              {formattedPrice}
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-neutral-500">Em estoque</p>
            <p
              className={`mt-1 text-lg font-semibold ${
                isLowStock ? "text-amber-400" : "text-neutral-200"
              }`}
            >
              {product.stockQuantity}
              <span className="ml-1 text-xs font-normal text-neutral-500">
                un.
              </span>
            </p>
          </div>
        </div>

        {/* Ações principais */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onEdit(product)}
            className="border-neutral-800 bg-transparent text-neutral-200 hover:bg-neutral-900
            hover:cursor-pointer"
          >
            <Pencil size={15} className="mr-1"/>
            Editar
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => onToggleActive(product)}
            className="border-neutral-800 bg-transparent text-neutral-200 hover:bg-neutral-900
            hover:cursor-pointer"
          >
            <Power size={15} className="mr-1" />
            {product.active ? "Desativar" : "Ativar"}
          </Button>
        </div>

        {/* Ações secundárias */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onAdjustStock(product)}
            className="border-neutral-800 bg-transparent text-neutral-200
            hover:border-emerald-500/40 hover:bg-emerald-500/5 hover:text-emerald-400
            hover:cursor-pointer"
          >
            <PackagePlus size={15} className="mr-1" />
            Estoque
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => onDelete(product)}
            className="border-neutral-800 bg-transparent text-neutral-400 
            hover:border-red-500/30 hover:bg-red-500/5 hover:text-red-400
            hover:cursor-pointer"
          >
            <Trash2 size={15} className="mr-1" />
            Excluir
          </Button>
        </div>
      </div>
    </article>
  );
}
