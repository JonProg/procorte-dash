"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ImagePlus,
  Package,
  Upload,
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

import type { Product, ProductType } from "./products-types";

const MAX_IMAGE_SIZE = 4 * 1024 * 1024;

const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

interface ProductFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product | null;
  onSubmit: (formData: FormData) => Promise<void>;
}

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function formatCurrency(value: number) {
  return currencyFormatter.format(value);
}

// Mantém os valores monetários em centavos para evitar
// problemas com ponto e vírgula durante a digitação.
function formatCents(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function parseCurrency(value: string) {
  const digits = value.replace(/\D/g, "");

  if (!digits) return 0;

  return Number(digits) / 100;
}

function currencyInputValue(value: number | null | undefined) {
  if (value == null || !Number.isFinite(value)) return "";

  return formatCents(Math.round(value * 100));
}

function MoneyInput({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-neutral-300"
      >
        {label}
      </label>

      <div className="flex h-11 items-center rounded-xl border border-neutral-800 bg-[#090909] transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">
        <span className="pl-3 text-sm text-neutral-500">R$</span>

        <input
          id={id}
          inputMode="numeric"
          value={value}
          onChange={(event) => {
            const digits = event.target.value.replace(/\D/g, "");

            if (!digits) {
              onChange("");
              return;
            }

            onChange(formatCents(Number(digits)));
          }}
          placeholder="0,00"
          className="h-full min-w-0 flex-1 rounded-r-xl bg-transparent px-2 text-sm text-white outline-none placeholder:text-neutral-600"
        />
      </div>
    </div>
  );
}


function Switch({
    checked,
    onChange,
    label,
    description,
}: {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
    description: string;
}) {
    return (
        <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
            <p className="text-sm font-medium text-neutral-200">
            {label}
            </p>

            <p className="mt-0.5 text-xs leading-5 text-neutral-500">
            {description}
            </p>
        </div>

        <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-label={label}
            onClick={() => onChange(!checked)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#171719] ${
            checked ? "bg-blue-500" : "bg-neutral-700"
            }`}
        >
            <span
            className={`pointer-events-none block size-5 rounded-full bg-white shadow-sm ring-0 transition-transform duration-200 ${
                checked ? "translate-x-5" : "translate-x-0"
            }`}
            />
        </button>
        </div>
    );
}

export function ProductFormDialog({
    open,
    onOpenChange,
    product,
    onSubmit,
}: ProductFormDialogProps) {
    const isEditing = Boolean(product);
    const imageInputRef = useRef<HTMLInputElement>(null);

    const [type, setType] = useState<ProductType>(
        product?.type ?? "RESALE",
    );
    const [name, setName] = useState(product?.name ?? "");
    const [description, setDescription] = useState(
        product?.description ?? "",
    );

    const [costPrice, setCostPrice] = useState(
        currencyInputValue(product?.costPrice),
    );
    const [sellingPrice, setSellingPrice] = useState(
        currencyInputValue(product?.sellingPrice),
    );

    const [stockQuantity, setStockQuantity] = useState(
        String(product?.stockQuantity ?? 0),
    );
    const [minStock, setMinStock] = useState(
        String(product?.minStock ?? 5),
    );

    const [active, setActive] = useState(product?.active ?? true);
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(
        product?.imageUrl ?? null,
    );
    const [removeExistingImage, setRemoveExistingImage] =
        useState(false);

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");


    const numericCostPrice = parseCurrency(costPrice);
    const numericSellingPrice = parseCurrency(sellingPrice);
    const profit = numericSellingPrice - numericCostPrice;

    function handleImageChange(
        event: React.ChangeEvent<HTMLInputElement>,
    ) {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!ACCEPTED_TYPES.includes(file.type)) {
            setError("Use uma imagem JPG, PNG ou WebP.");
            event.target.value = "";
            return;
        }

        if (file.size > MAX_IMAGE_SIZE) {
            setError("A imagem deve ter no máximo 4 MB.");
            event.target.value = "";
            return;
        }

        setError("");
        setImage(file);
        setRemoveExistingImage(false);

        const reader = new FileReader();

        reader.onload = () => {
        if (typeof reader.result === "string") {
            setPreview(reader.result);
        }
        };

        reader.readAsDataURL(file);
    }

    function handleRemoveImage() {
        setImage(null);
        setPreview(null);
        setRemoveExistingImage(Boolean(product?.imageUrl));

        if (imageInputRef.current) {
        imageInputRef.current.value = "";
        }
    }

    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>,
    ) {
        event.preventDefault();
        setError("");

        if (!name.trim()) {
        setError("Informe o nome do produto.");
        return;
        }

        if (
            !Number.isFinite(numericSellingPrice) ||
            numericSellingPrice < 0
        ) {
            setError("Informe um preço de venda válido.");
            return;
        }

        if (
            !Number.isFinite(numericCostPrice) ||
            numericCostPrice < 0
        ) {
            setError("Informe um preço de custo válido.");
            return;
        }

        const stock = Number(stockQuantity);
        const minimumStock = Number(minStock);

        if (
            (!Number.isInteger(stock) || stock < 0)
        ) {
            setError("Informe uma quantidade de estoque válida.");
            return;
        }

        if (
            (!Number.isInteger(minimumStock) || minimumStock < 0)
        ) {
            setError("Informe um estoque mínimo válido.");
            return;
        }

        try {
        setSaving(true);

        const formData = new FormData();

        formData.append("name", name.trim());
        formData.append("description", description.trim());
        formData.append("type", type);
        formData.append(
            "costPrice",
            numericCostPrice.toFixed(2),
        );
        formData.append(
            "sellingPrice",
            numericSellingPrice.toFixed(2),
        );
        formData.append(
            "stockQuantity",
            String(product?.stockQuantity ?? 0),
        );
        formData.append(
            "minStock",
            String(product?.minStock ?? 0),
        );

        formData.append("active", String(active));
        if (image) {
            formData.append("image", image);
        }

        if (removeExistingImage) {
            formData.append("removeImage", "true");
        }

        await onSubmit(formData);
        onOpenChange(false);
        } catch (err) {
        console.error(err);
        setError("Não foi possível salvar o produto.");
        } finally {
        setSaving(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
            showCloseButton={false}
            className="
                flex
                w-[calc(100vw-1rem)]
                max-w-270
                max-h-[90dvh]
                flex-col
                gap-0
                overflow-hidden
                rounded-2xl
                border border-neutral-800
                bg-[#171719]    
                p-0
                text-white
                sm:w-[calc(100vw-2rem)]
            "
            >
            {/* Cabeçalho */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-neutral-800 px-5 py-5 sm:px-7">
            <div className="flex min-w-0 items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-neutral-800/70 text-blue-400">
                <Package size={23} />
                </div>

                <div className="min-w-0">
                <DialogTitle className="text-lg font-semibold tracking-tight sm:text-xl">
                    {isEditing ? "Editar produto" : "Novo produto"}
                </DialogTitle>

                <DialogDescription className="mt-1 max-w-xl text-sm leading-5 text-neutral-400">
                    {isEditing
                    ? "Atualize as informações do produto."
                    : "Cadastre para vender no balcão, na comanda e, se for revenda, no agendamento."}
                </DialogDescription>
                </div>
            </div>

            <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Fechar"
                className="rounded-lg p-1 text-neutral-500 transition hover:bg-neutral-800 hover:text-white"
            >
                <X size={19} />
            </button>
            </div>

            <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col overflow-hidden"
            >
            {/* Conteúdo rolável */}
            <div className="min-h-0 flex-1 overflow-y-auto">
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px]">
                {/* Coluna principal */}
                <div className="space-y-7 px-5 py-6 sm:px-7">
                    {/* Tipo */}
                    <div className="space-y-3">
                    <label className="block text-sm font-medium text-neutral-400">
                        Tipo de produto
                    </label>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {(
                        [
                            {
                            value: "RESALE",
                            title: "Revenda",
                            description:
                                "Pomadas, óleos, minoxidil. Aparece no agendamento online e na comanda.",
                            },
                            {
                            value: "CONSUMPTION",
                            title: "Consumo",
                            description:
                                "Bebidas e snacks. Só na comanda do painel, fora do agendamento.",
                            },
                        ] as const
                        ).map((option) => {
                        const selected = type === option.value;

                        return (
                            <button
                            key={option.value}
                            type="button"
                            onClick={() => setType(option.value)}
                            className={`flex min-h-25.5 items-start gap-3 rounded-2xl border p-4 text-left transition ${
                                selected
                                ? "border-blue-500 bg-blue-500/[0.07]"
                                : "border-neutral-800 bg-transparent hover:border-neutral-700"
                            }`}
                            >
                            <span
                                className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border ${
                                selected
                                    ? "border-blue-500"
                                    : "border-neutral-600"
                                }`}
                            >
                                {selected && (
                                <span className="size-2.5 rounded-full bg-blue-500" />
                                )}
                            </span>

                            <span className="min-w-0">
                                <span className="block text-sm font-semibold text-neutral-100">
                                {option.title}
                                </span>
                                <span className="mt-1 block text-xs leading-5 text-neutral-400">
                                {option.description}
                                </span>
                            </span>
                            </button>
                        );
                        })}
                    </div>
                    </div>

                    {/* Nome */}
                    <div className="space-y-2">
                    <label
                        htmlFor="product-name"
                        className="block text-sm font-medium text-neutral-200"
                    >
                        Nome <span className="text-blue-400">*</span>
                    </label>

                    <Input
                        id="product-name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Ex.: Pomada modeladora"
                        maxLength={100}
                        required
                        className="h-12 rounded-xl border-neutral-800 bg-[#090909] text-white placeholder:text-neutral-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/15"
                    />
                    </div>

                    {/* Descrição */}
                    <div className="space-y-2">
                    <label
                        htmlFor="product-description"
                        className="block text-sm font-medium text-neutral-200"
                    >
                        Descrição
                    </label>

                    <Textarea
                        id="product-description"
                        value={description}
                        onChange={(event) =>
                        setDescription(event.target.value)
                        }
                        placeholder={
                        type === "RESALE"
                            ? "Aparece para o cliente no agendamento online"
                            : "Descreva o produto..."
                        }
                        maxLength={500}
                        className="min-h-24 resize-none rounded-xl border-neutral-800 bg-[#090909] text-white placeholder:text-neutral-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/15"
                    />

                    <p className="text-right text-xs text-neutral-600">
                        {description.length}/500
                    </p>
                    </div>

                    {/* Preços */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <MoneyInput
                        id="product-cost"
                        label="Preço de custo"
                        value={costPrice}
                        onChange={setCostPrice}
                    />

                    <MoneyInput
                        id="product-selling-price"
                        label="Preço de venda"
                        value={sellingPrice}
                        onChange={setSellingPrice}
                    />
                    </div>

                    {/* Estoque */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <label
                        htmlFor="product-stock"
                        className="block text-sm font-medium text-neutral-200"
                        >
                        Estoque atual
                        </label>

                        <Input
                        id="product-stock"
                        type="number"
                        min="0"
                        step="1"
                        value={stockQuantity}
                        onChange={(event) =>
                            setStockQuantity(event.target.value)
                        }
                        className="h-12 rounded-xl border-neutral-800 bg-[#090909] text-white disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                        htmlFor="product-min-stock"
                        className="block text-sm font-medium text-neutral-200"
                        >
                        Avisar com
                        </label>

                        <Input
                        id="product-min-stock"
                        type="number"
                        min="0"
                        step="1"
                        value={minStock}
                        onChange={(event) =>
                            setMinStock(event.target.value)
                        }
                        className="h-12 rounded-xl border-neutral-800 bg-[#090909] text-white disabled:opacity-50"
                        />

                        <p className="text-xs text-neutral-500">
                        Unidades restantes para alerta
                        </p>
                    </div>
                    </div>
                </div>

                {/* Coluna lateral */}
                <aside className="space-y-6 border-t border-neutral-800 bg-[#141416] px-5 py-6 sm:px-7 lg:border-l lg:border-t-0">
                    {/* Imagem */}
                    <div className="space-y-3">
                    <label className="block text-sm font-medium text-neutral-400">
                        Imagem
                    </label>

                    {preview ? (
                        <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-neutral-800 bg-[#090909]">
                        <Image
                            src={preview}
                            alt={`Imagem de ${name || "produto"}`}
                            fill
                            unoptimized
                            sizes="(max-width: 1024px) 90vw, 360px"
                            className="object-contain"
                        />

                        <button
                            type="button"
                            onClick={handleRemoveImage}
                            aria-label="Remover imagem"
                            className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-xl border border-white/10 bg-black/75 text-white transition hover:bg-black"
                        >
                            <X size={17} />
                        </button>
                        </div>
                    ) : (
                        <button
                        type="button"
                        onClick={() => imageInputRef.current?.click()}
                        className="flex aspect-square w-full flex-col items-center justify-center rounded-2xl border border-neutral-800 bg-[#090909] text-neutral-600 transition hover:border-blue-500/50 hover:text-blue-400"
                        >
                        <ImagePlus size={34} strokeWidth={1.7} />
                        <span className="mt-3 text-sm text-neutral-400">
                            Adicionar imagem
                        </span>
                        <span className="mt-1 text-xs text-neutral-600">
                            JPG, PNG ou WebP · até 4 MB
                        </span>
                        </button>
                    )}

                    <input
                        ref={imageInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={handleImageChange}
                    />

                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => imageInputRef.current?.click()}
                        className="h-11 w-full rounded-xl border-neutral-800 bg-[#090909] text-neutral-200 hover:border-blue-500/50 hover:bg-neutral-900 hover:text-white"
                    >
                        <Upload size={16} className="mr-2" />
                        {preview ? "Trocar imagem" : "Enviar imagem"}
                    </Button>
                    </div>

                    {/* Lucro */}
                    <div className="border-b border-neutral-800 pb-6">
                    <p className="text-sm text-neutral-400">
                        Lucro por unidade
                    </p>

                    <p
                        className={`mt-3 text-2xl font-semibold tracking-tight ${
                        sellingPrice && profit < 0
                            ? "text-red-400"
                            : "text-blue-400"
                        }`}
                    >
                        {sellingPrice ? formatCurrency(profit) : "—"}
                    </p>

                    <p className="mt-2 text-xs leading-5 text-neutral-500">
                        {sellingPrice
                        ? "Diferença entre o preço de venda e o preço de custo."
                        : "Informe o preço de venda para calcular."}
                    </p>
                    </div>

                    {/* Disponibilidade */}
                    <div className="space-y-5">
                    <Switch
                        checked={active}
                        onChange={setActive}
                        label="Produto ativo"
                        description="Inativos não aparecem no agendamento online e checkout."
                    />

                    <div className="border-t border-neutral-800" />
                    </div>

                    {type === "CONSUMPTION" && (
                    <p className="rounded-xl border border-blue-500/20 bg-blue-500/5 px-3 py-3 text-xs leading-5 text-blue-300">
                        Produtos de consumo são destinados à comanda do painel.
                    </p>
                    )}
                </aside>
                </div>

                {error && (
                <div
                    role="alert"
                    className="mx-5 mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400 sm:mx-7"
                >
                    {error}
                </div>
                )}
            </div>

            {/* Rodapé fixo */}
            <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-neutral-800 bg-[#171719] px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
                <Button
                type="button"
                variant="outline"
                disabled={saving}
                onClick={() => onOpenChange(false)}
                className="h-12 rounded-xl border-neutral-800 bg-[#090909] px-7 text-white hover:bg-neutral-900 hover:text-white"
                >
                Cancelar
                </Button>

                <Button
                type="submit"
                disabled={saving}
                className="h-12 rounded-xl bg-blue-600 px-7 font-medium text-white hover:bg-blue-500"
                >
                {saving
                    ? "Salvando..."
                    : isEditing
                    ? "Salvar alterações"
                    : "Cadastrar produto"}
                </Button>
            </div>
            </form>
        </DialogContent>
        </Dialog>
    );
}
