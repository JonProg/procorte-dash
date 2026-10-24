
"use client";

import { useState, type FormEvent } from "react";
import {
    ArrowDownToLine,
    ArrowUpFromLine,
    Check,
    Package,
    PackagePlus,
    RotateCcw,
    X,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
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

interface StockFormProps {
    product: Product;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: ProductStockFormData) => Promise<void>;
}

const movementOptions = [
    {
        value: "ENTRY",
        label: "Entrada",
        description: "Adicionar unidades",
        icon: ArrowDownToLine,
        selectedClass: "border-emerald-500/60 bg-emerald-500/[0.07]",
        iconClass: "bg-emerald-500/10 text-emerald-400",
    },
    {
        value: "EXIT",
        label: "Saída",
        description: "Retirar unidades",
        icon: ArrowUpFromLine,
        selectedClass: "border-rose-500/60 bg-rose-500/[0.07]",
        iconClass: "bg-rose-500/10 text-rose-400",
    },
    {
        value: "ADJUSTMENT",
        label: "Ajuste",
        description: "Definir estoque total",
        icon: RotateCcw,
        selectedClass: "border-blue-500/60 bg-blue-500/[0.07]",
        iconClass: "bg-blue-500/10 text-blue-400",
    },
] as const;

function StockForm({
    product,
    onOpenChange,
    onSubmit,
}: StockFormProps) {
    const [type, setType] = useState<StockMovementType>("ENTRY");
    const [quantity, setQuantity] = useState("1");
    const [reason, setReason] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const currentStock = product.stockQuantity;
    const numericQuantity = Number(quantity);
    const validQuantity =
        quantity.trim() !== "" &&
        Number.isSafeInteger(numericQuantity) &&
        numericQuantity >= 0;

    const resultingStock = !validQuantity
        ? currentStock
        : type === "ENTRY"
          ? currentStock + numericQuantity
          : type === "EXIT"
            ? currentStock - numericQuantity
            : numericQuantity;

    const canSubmit =
        validQuantity &&
        (type === "ADJUSTMENT" || numericQuantity >= 1) &&
        (type !== "EXIT" || numericQuantity <= currentStock) &&
        Number.isSafeInteger(resultingStock) &&
        resultingStock >= 0 &&
        !saving;

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");

        if (!validQuantity) {
            setError("Informe uma quantidade inteira válida.");
            return;
        }

        if (type !== "ADJUSTMENT" && numericQuantity < 1) {
            setError("Informe uma quantidade maior que zero.");
            return;
        }

        if (type === "EXIT" && numericQuantity > currentStock) {
            setError("A saída não pode ser maior que o estoque disponível.");
            return;
        }

        if (!Number.isSafeInteger(resultingStock) || resultingStock < 0) {
            setError("A quantidade final do estoque é inválida.");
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
        } catch (err) {
            console.error(err);
            setError("Não foi possível registrar a movimentação.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col overflow-hidden"
        >
            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
                {/* Resumo do produto */}
                <section className="flex items-center gap-4 rounded-2xl border border-neutral-800 bg-[#101012] p-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-neutral-800 bg-[#1b1b1e] text-emerald-400">
                        <Package size={23} strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-neutral-100">
                            {product.name}
                        </p>
                        <p className="mt-1 text-sm text-neutral-500">
                            Estoque atual
                        </p>
                    </div>

                    <div className="shrink-0 text-right">
                        <p className="text-2xl font-semibold tracking-tight text-white tabular-nums">
                            {currentStock}
                        </p>
                        <p className="text-xs text-neutral-500">
                            {currentStock === 1 ? "unidade" : "unidades"}
                        </p>
                    </div>
                </section>

                {/* Tipo de movimentação */}
                <section className="space-y-3">
                    <div>
                        <label className="block text-sm font-medium text-neutral-200">
                            Tipo de movimentação
                        </label>
                        <p className="mt-1 text-xs text-neutral-500">
                            Escolha o que deseja fazer com o estoque.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {movementOptions.map((option) => {
                            const selected = type === option.value;
                            const Icon = option.icon;

                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    disabled={saving}
                                    onClick={() => {
                                        setType(option.value);
                                        setError("");
                                    }}
                                    aria-pressed={selected}
                                    className={`relative flex min-h-22 items-center gap-3 rounded-xl border p-3 text-left transition disabled:cursor-not-allowed disabled:opacity-60 sm:flex-col sm:items-start sm:gap-2 ${
                                        selected
                                            ? option.selectedClass
                                            : "border-neutral-800 bg-[#101012] hover:border-neutral-700 hover:bg-neutral-900"
                                    }`}
                                >
                                    <span
                                        className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${option.iconClass}`}
                                    >
                                        <Icon size={18} />
                                    </span>

                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-semibold text-neutral-100">
                                            {option.label}
                                        </span>
                                        <span className="mt-0.5 block text-xs leading-5 text-neutral-500">
                                            {option.description}
                                        </span>
                                    </span>

                                    {selected && (
                                        <Check
                                            size={16}
                                            className="absolute right-3 top-3 text-emerald-400 sm:right-2 sm:top-2"
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Quantidade */}
                <section className="space-y-2">
                    <label
                        htmlFor="stock-quantity"
                        className="block text-sm font-medium text-neutral-200"
                    >
                        {type === "ADJUSTMENT"
                            ? "Nova quantidade total"
                            : "Quantidade de unidades"}
                    </label>

                    <Input
                        id="stock-quantity"
                        type="number"
                        inputMode="numeric"
                        min={type === "ADJUSTMENT" ? 0 : 1}
                        max={type === "EXIT" ? currentStock : undefined}
                        step={1}
                        value={quantity}
                        disabled={saving}
                        onChange={(event) => {
                            setQuantity(event.target.value);
                            setError("");
                        }}
                        required
                        className="h-12 rounded-xl border-neutral-800 bg-[#090909] text-base text-white tabular-nums focus-visible:border-emerald-500 focus-visible:ring-emerald-500/15"
                    />

                    <p className="text-xs leading-5 text-neutral-500">
                        {type === "ENTRY"
                            ? "A quantidade informada será adicionada ao estoque atual."
                            : type === "EXIT"
                              ? "Informe quantas unidades serão retiradas."
                              : "O estoque será definido exatamente com essa quantidade."}
                    </p>
                </section>

                {/* Prévia */}
                <section className="rounded-xl border border-neutral-800 bg-[#101012] p-4">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-sm font-medium text-neutral-300">
                                Estoque após movimentação
                            </p>
                            <p className="mt-1 text-xs text-neutral-500">
                                {type === "ENTRY"
                                    ? "Saldo anterior + entrada"
                                    : type === "EXIT"
                                      ? "Saldo anterior − saída"
                                      : "Novo saldo definido"}
                            </p>
                        </div>

                        <div className="text-right">
                            <p
                                className={`text-2xl font-semibold tabular-nums ${
                                    resultingStock < 0
                                        ? "text-rose-400"
                                        : "text-white"
                                }`}
                            >
                                {validQuantity ? resultingStock : "—"}
                            </p>
                            <p className="text-xs text-neutral-500">
                                {resultingStock === 1 ? "unidade" : "unidades"}
                            </p>
                        </div>
                    </div>

                    {type === "EXIT" &&
                        validQuantity &&
                        numericQuantity > currentStock && (
                            <p className="mt-3 border-t border-neutral-800 pt-3 text-xs text-rose-400">
                                A quantidade ultrapassa o estoque disponível.
                            </p>
                        )}
                </section>

                {/* Motivo */}
                <section className="space-y-2">
                    <label
                        htmlFor="stock-reason"
                        className="block text-sm font-medium text-neutral-200"
                    >
                        Motivo{" "}
                        <span className="font-normal text-neutral-500">
                            (opcional)
                        </span>
                    </label>

                    <Textarea
                        id="stock-reason"
                        value={reason}
                        disabled={saving}
                        onChange={(event) => setReason(event.target.value)}
                        placeholder={
                            type === "ENTRY"
                                ? "Ex.: Compra de mercadoria..."
                                : type === "EXIT"
                                  ? "Ex.: Venda, perda ou consumo..."
                                  : "Ex.: Conferência de inventário..."
                        }
                        maxLength={250}
                        className="min-h-24 resize-none rounded-xl border-neutral-800 bg-[#090909] text-white placeholder:text-neutral-600 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/15"
                    />

                    <p className="text-right text-xs text-neutral-600">
                        {reason.length}/250
                    </p>
                </section>

                {error && (
                    <div
                        role="alert"
                        className="rounded-xl border border-rose-500/20 bg-rose-500/[0.07] px-4 py-3 text-sm text-rose-400"
                    >
                        {error}
                    </div>
                )}
            </div>

            {/* Rodapé fixo */}
            <footer className="flex shrink-0 flex-col-reverse gap-3 border-t border-neutral-800 bg-[#171719] px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
                <Button
                    type="button"
                    variant="outline"
                    disabled={saving}
                    onClick={() => onOpenChange(false)}
                    className="h-11 rounded-xl border-neutral-800 bg-[#090909] px-6 text-white hover:bg-neutral-900 hover:text-white"
                >
                    Cancelar
                </Button>

                <Button
                    type="submit"
                    disabled={!canSubmit}
                    className="h-11 rounded-xl bg-emerald-500 px-6 font-medium text-black hover:bg-emerald-400 disabled:opacity-50"
                >
                    {saving ? (
                        <>
                            <RotateCcw
                                size={16}
                                className="mr-2 animate-spin"
                            />
                            Registrando...
                        </>
                    ) : (
                        <>
                            <PackagePlus size={16} className="mr-2" />
                            Registrar movimentação
                        </>
                    )}
                </Button>
            </footer>
        </form>
    );
}

export function ProductStockDialog({
    open,
    onOpenChange,
    product,
    onSubmit,
}: ProductStockDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseButton={false}
                className="z-600 flex max-h-[90dvh] w-[calc(100vw-1rem)] max-w-2xl flex-col gap-0 overflow-hidden rounded-2xl border border-neutral-800 bg-[#171719] p-0 text-white sm:w-[calc(100vw-2rem)]"
            >
                <header className="flex shrink-0 items-start justify-between gap-4 border-b border-neutral-800 px-5 py-5 sm:px-7">
                    <div className="flex min-w-0 items-start gap-4">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                            <PackagePlus size={22} />
                        </div>

                        <div className="min-w-0">
                            <DialogTitle className="text-lg font-semibold tracking-tight sm:text-xl">
                                Movimentar estoque
                            </DialogTitle>
                            <DialogDescription className="mt-1 text-sm leading-5 text-neutral-400">
                                Registre entradas, saídas e ajustes de estoque.
                            </DialogDescription>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => onOpenChange(false)}
                        aria-label="Fechar"
                        className="shrink-0 rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-800 hover:text-white"
                    >
                        <X size={19} />
                    </button>
                </header>

                {open && product ? (
                    <StockForm
                        key={product.id}
                        product={product}
                        onOpenChange={onOpenChange}
                        onSubmit={onSubmit}
                    />
                ) : (
                    <div className="p-6 text-sm text-neutral-500">
                        Selecione um produto para movimentar o estoque.
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
