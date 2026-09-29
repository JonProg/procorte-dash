"use client";

import {
    useState,
    useRef
} from "react";

import {
    ImagePlus,
    X,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";

import {
    Textarea,
} from "@/components/ui/textarea";

import { Button } from "@/components/ui/button";
import type { Service } from "./service-types";
import Image from "next/image";

const MAX_IMAGE_SIZE =
  4 * 1024 * 1024;

const ACCEPTED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
];

interface ServiceFormDialogProps {
    open: boolean;

    onOpenChange: (
        open: boolean,
    ) => void;

    service?: Service | null;

    onSubmit: (
        formData: FormData,
    ) => Promise<void>;
}

export function ServiceFormDialog({
    open,
    onOpenChange,
    service,
    onSubmit,
}: ServiceFormDialogProps) {
    const isEditing =
        Boolean(service);

    const [name, setName] =
        useState(
        service?.name ?? "",
        );

    const [description, setDescription] =
        useState(
        service?.description ?? "",
        );

    const [durationMinutes, setDurationMinutes] =
        useState(
        service
            ? String(
                service.durationMinutes,
            )
            : "",
        );

    const [price, setPrice] =
        useState(
        service
            ? String(service.price)
            : "",
        );

    const [image, setImage] =
        useState<File | null>(null);

    const [preview, setPreview] =
        useState<string | null>(
        service?.imageUrl ?? null,
        );

    const [saving, setSaving] =
        useState(false);

    const [error, setError] =
        useState("");
    
    const [
        removeExistingImage,
        setRemoveExistingImage,
    ] = useState(false);
    
    const imageInputRef = useRef<HTMLInputElement>(null);

    function handleImageChange(
        event: React.ChangeEvent<HTMLInputElement>,
    ) {
        const file =
            event.target.files?.[0];

        if (!file) return;

        if (
            !ACCEPTED_TYPES.includes(
                file.type,
            )
        ) {
            setError(
                "Use uma imagem JPG, PNG ou WebP.",
            );

            event.target.value = "";
            return;
        }

        if (
            file.size >
            MAX_IMAGE_SIZE
        ) {
            setError(
                "A imagem deve ter no máximo 4 MB.",
            );

            event.target.value = "";
            return;
        }

        setError("");
        setImage(file);

        setRemoveExistingImage(false);

        const reader =
            new FileReader();

        reader.onload = () => {
            if (
                typeof reader.result ===
                "string"
            ) {
                setPreview(
                    reader.result,
                );
            }
        };

        reader.readAsDataURL(file);
    }

    function removeImage() {
        setImage(null);
        setPreview(null);

        if (service?.imageUrl) {
            setRemoveExistingImage(true);
        }

        if (imageInputRef.current) {
            imageInputRef.current.value = "";
        }
    }

    async function handleSubmit(
        event: React.FormEvent,
    ) {
        event.preventDefault();

        setError("");

        if (!name.trim()) {
        setError(
            "Informe o nome do serviço.",
        );
        return;
        }

        const duration =
        Number(durationMinutes);

        if (
            !Number.isInteger(duration) ||
            duration <= 0
            ) {
            setError(
                "Informe uma duração válida.",
            );
            return;
        }

        const numericPrice =
        Number(price);

        if (
            Number.isNaN(
                numericPrice,
            ) ||
            numericPrice < 0
        ) {
        setError(
            "Informe um preço válido.",
        );
        return;
        }

        try {
            setSaving(true);

            const formData =
                new FormData();

            formData.append(
                "name",
                name.trim(),
        );

        formData.append(
            "description",
            description.trim(),
        );

        formData.append(
            "durationMinutes",
            String(duration),
        );

        formData.append(
            "price",
            numericPrice.toFixed(2),
        );

        if (image) {
            formData.append(
                "image",
                image,
            );
        }

        if (removeExistingImage) {
            formData.append(
                "removeImage",
                "true",
            );
        }

        await onSubmit(formData);

        onOpenChange(false);
        } catch (err) {
        console.error(err);

        setError(
            "Não foi possível salvar o serviço.",
        );
        } finally {
        setSaving(false);
        }
    }


return (
    <Dialog
        open={open}
        onOpenChange={onOpenChange}
    >
        <DialogContent
            className="
                w-[calc(100vw-2rem)]
                max-w-3xl
                overflow-hidden
                border-neutral-800
                bg-[#0b0b0b]
                p-0
                text-white
            "
        >
            {/* Header */}
            <DialogHeader className="border-b border-neutral-900 px-6 py-5">
                <DialogTitle className="text-xl font-semibold text-white">
                    {isEditing
                        ? "Editar serviço"
                        : "Novo serviço"}
                </DialogTitle>

                <DialogDescription className="text-sm text-neutral-500">
                    {isEditing
                        ? "Atualize as informações do serviço."
                        : "Cadastre um novo serviço para sua barbearia."}
                </DialogDescription>
            </DialogHeader>

            {/* Conteúdo com scroll */}
            <div className="max-h-[calc(90vh-150px)] overflow-y-auto">
                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 px-6 py-6"
                >
                    {/* Nome */}
                    <div className="space-y-2">
                        <label
                            htmlFor="service-name"
                            className="block text-sm font-medium text-white/60"
                        >
                            Nome
                        </label>

                        <Input
                            id="service-name"
                            value={name}
                            onChange={(event) =>
                                setName(
                                    event.target.value,
                                )
                            }
                            placeholder="Ex.: Corte Degradê"
                            maxLength={100}
                            className="
                                h-11
                                w-full
                                border-neutral-800
                                bg-[#090909]
                                text-white
                                placeholder:text-neutral-700
                                focus-visible:border-emerald-500/50
                                focus-visible:ring-emerald-500/10
                            "
                        />
                    </div>

                    {/* Descrição */}
                    <div className="space-y-2">
                        <label
                            htmlFor="service-description"
                            className="block text-sm font-medium text-white/60"
                        >
                            Descrição
                            <span className="ml-1 text-neutral-700">
                                (opcional)
                            </span>
                        </label>

                        <Textarea
                            id="service-description"
                            value={description}
                            onChange={(event) =>
                                setDescription(
                                    event.target.value,
                                )
                            }
                            placeholder="Descreva brevemente o serviço..."
                            maxLength={500}
                            className="
                                min-h-28
                                w-full
                                resize-none
                                border-neutral-800
                                bg-[#090909]
                                text-white
                                placeholder:text-neutral-700
                                focus-visible:border-emerald-500/50
                                focus-visible:ring-emerald-500/10
                            "
                        />

                        <div className="flex justify-end">
                            <span className="text-xs text-neutral-700">
                                {description.length}/500
                            </span>
                        </div>
                    </div>

                    {/* Duração + Preço */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label
                                htmlFor="service-duration"
                                className="block text-sm font-medium text-white/60"
                            >
                                Duração (min)
                            </label>

                            <div className="relative">
                                <Input
                                    id="service-duration"
                                    type="number"
                                    min="1"
                                    value={
                                        durationMinutes
                                    }
                                    onChange={(
                                        event,
                                    ) =>
                                        setDurationMinutes(
                                            event
                                                .target
                                                .value,
                                        )
                                    }
                                    className="
                                        h-11
                                        w-full
                                        border-neutral-800
                                        bg-[#090909]
                                        pr-20
                                        text-white
                                        focus-visible:border-emerald-500/50
                                        focus-visible:ring-emerald-500/10
                                    "
                                />

                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-600">
                                    minutos
                                </span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label
                                htmlFor="service-price"
                                className="block text-sm font-medium text-white/60"
                            >
                                Preço (R$)
                            </label>

                            <Input
                                id="service-price"
                                type="number"
                                min="0"
                                step="0.01"
                                value={price}
                                onChange={(event) =>
                                    setPrice(
                                        event.target
                                            .value,
                                    )
                                }
                                placeholder="35.00"
                                className="
                                    h-11
                                    w-full
                                    border-neutral-800
                                    bg-[#090909]
                                    text-white
                                    placeholder:text-neutral-700
                                    focus-visible:border-emerald-500/50
                                    focus-visible:ring-emerald-500/10
                                "
                            />
                        </div>
                    </div>

                    {/* Imagem */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-white/60">
                            Imagem
                            <span className="ml-1 text-neutral-700">
                                (opcional)
                            </span>
                        </label>

                        {preview ? (
                            <div
                                className="
                                    relative
                                    aspect-video
                                    w-full
                                    overflow-hidden
                                    rounded-2xl
                                    border
                                    border-neutral-800
                                    bg-black
                                "
                            >
                                <Image
                                    src={preview}
                                    alt="Preview da imagem do serviço"
                                    fill
                                    unoptimized
                                    className="object-cover"
                                    sizes="(max-width: 768px) calc(100vw - 3rem), 768px"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />

                                <button
                                    type="button"
                                    onClick={
                                        removeImage
                                    }
                                    className="
                                        absolute
                                        right-3
                                        top-3
                                        z-10
                                        flex
                                        h-9
                                        w-9
                                        items-center
                                        justify-center
                                        rounded-xl
                                        border
                                        border-white/10
                                        bg-black/70
                                        text-white
                                        shadow-lg
                                        backdrop-blur
                                        transition
                                        hover:bg-black
                                    "
                                >
                                    <X size={17} />
                                </button>
                            </div>
                        ) : (
                            <label
                                className="
                                    flex
                                    aspect-video
                                    w-full
                                    cursor-pointer
                                    flex-col
                                    items-center
                                    justify-center
                                    rounded-2xl
                                    border
                                    border-dashed
                                    border-neutral-800
                                    bg-[#090909]
                                    transition
                                    hover:border-emerald-500/40
                                    hover:bg-emerald-500/5
                                "
                            >
                                <ImagePlus
                                    size={30}
                                    className="text-neutral-600"
                                />

                                <span className="mt-3 text-sm font-medium text-neutral-400">
                                    Adicionar imagem
                                </span>

                                <span className="mt-1 text-xs text-neutral-600">
                                    JPG, PNG ou WebP
                                    {" • "}
                                    máximo 4 MB
                                </span>

                                <input
                                    ref={imageInputRef}
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    className="hidden"
                                    onChange={
                                        handleImageChange
                                    }
                                />
                            </label>
                        )}
                    </div>

                    {/* Erro */}
                    {error && (
                        <div className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
                            {error}
                        </div>
                    )}

                    {/* Botões */}
                    <div className="flex flex-col gap-3 border-t border-neutral-900 pt-5 sm:flex-row sm:justify-end">
                        <Button
                            type="button"
                            variant="ghost"
                            disabled={saving}
                            onClick={() =>
                                onOpenChange(
                                    false,
                                )
                            }
                            className="
                                h-11
                                rounded-xl
                                border
                                border-neutral-800
                                px-6
                                text-sm
                                font-medium
                                text-neutral-400
                                hover:bg-neutral-900
                                hover:text-white
                                sm:w-auto
                            "
                        >
                            Cancelar
                        </Button>

                        <Button
                            type="submit"
                            disabled={saving}
                            className="
                                h-11
                                rounded-xl
                                bg-emerald-500
                                px-7
                                text-sm
                                font-semibold
                                text-black
                                hover:bg-emerald-400
                                sm:w-auto
                            "
                        >
                            {saving
                                ? "Salvando..."
                                : isEditing
                                  ? "Salvar alterações"
                                  : "Criar serviço"}
                        </Button>
                    </div>
                </form>
            </div>
        </DialogContent>
    </Dialog>
);
}