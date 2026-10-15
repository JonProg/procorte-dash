
"use client";

import { useState } from "react";
import { PackagePlus } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { Product } from "./products-types";

export type StockMovementType = "ENTRY" | "EXIT" | "ADJUSTMENT";

export interface ProductStockFormData {
  type: StockMovementType;
  quantity: number;
  reason?: string;
}

interface ProductStockDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
  onSubmit: (data: ProductStockFormData) => Promise<void>;
}

export function ProductStockDialog({
  open,
  onOpenChange,
  product,
  onSubmit,
}: ProductStockDialogProps) {
  const [type, setType] = useState<StockMovementType>("ENTRY");
  const [quantity, setQuantity] = useState("1");
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const numericQuantity = Number(quantity);

    if (!Number.isInteger(numericQuantity) || numericQuantity < 0) {
      setError("Informe uma quantidade inteira válida.");
      return;
    }

    if (type !== "ADJUSTMENT" && numericQuantity < 1) {
      setError("Informe uma quantidade maior que zero.");
      return;
    }

    if (!product) {
      setError("Nenhum produto selecionado.");
      return;
    }

    if (
      type === "EXIT" &&
      numericQuantity > product.stockQuantity
    ) {
      setError("A quantidade de saída é maior que o estoque disponível.");
      return;
    }

    try {
      setSaving(true);

      await onSubmit({
        type,
        quantity: numericQuantity,
        ...(reason.trim() ? { reason: reason.trim() } : {}),
      });

      onOpenChange(false);
      setQuantity("1");
      setReason("");
      setType("ENTRY");
    } catch (err) {
      console.error(err);
      setError("Não foi possível registrar a movimentação.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-lg border-neutral-800 bg-[#0b0b0b] text-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <PackagePlus size={20} className="text-emerald-400" />
            Movimentar estoque
          </DialogTitle>
          <DialogDescription className="text-neutral-500">
            Registre a entrada, saída ou ajuste do produto.
          </DialogDescription>
        </DialogHeader>

        {product && (
          <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
            <p className="font-medium text-white">{product.name}</p>
            <p className="mt-1 text-sm text-neutral-500">
              Estoque atual:{" "}
              <span className="font-medium text-neutral-200">
                {product.stockQuantity} unidades
              </span>
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="stock-type" className="text-sm text-neutral-300">
              Tipo de movimentação
            </label>
            <select
              id="stock-type"
              value={type}
              onChange={(event) =>
                setType(event.target.value as StockMovementType)
              }
              className="h-11 w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 text-sm text-white outline-none focus:border-emerald-500"
            >
              <option value="IN">Entrada de estoque</option>
              <option value="OUT">Saída de estoque</option>
              <option value="ADJUSTMENT">Ajustar estoque total</option>
            </select>
            <p className="text-xs text-neutral-500">
              {type === "ADJUSTMENT"
                ? "Informe a quantidade total que deverá ficar no estoque."
                : "Informe quantas unidades serão adicionadas ou retiradas."}
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="stock-quantity" className="text-sm text-neutral-300">
              {type === "ADJUSTMENT"
                ? "Nova quantidade total"
                : "Quantidade"}
            </label>
            <Input
              id="stock-quantity"
              type="number"
              min={type === "ADJUSTMENT" ? "0" : "1"}
              step="1"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="stock-reason" className="text-sm text-neutral-300">
              Motivo (opcional)
            </label>
            <Textarea
              id="stock-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Ex.: Compra de mercadoria, venda, inventário..."
              maxLength={250}
              className="min-h-20 resize-none"
            />
          </div>

          {error && (
            <div role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              disabled={saving}
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={saving || !product}
              className="bg-emerald-500 text-black hover:bg-emerald-400"
            >
              {saving ? "Registrando..." : "Registrar movimentação"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
