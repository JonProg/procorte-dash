"use client";

import {
    useState,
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
        return;
        }

        if (
        file.size >
        MAX_IMAGE_SIZE
        ) {
        setError(
            "A imagem deve ter no máximo 4 MB.",
        );
        return;
        }

        setError("");
        setImage(file);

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
        setPreview(
        service?.imageUrl ?? null,
        );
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
            max-h-[90vh]
            w-[calc(100%-2rem)]
            max-w-2xl
            overflow-y-auto
            border-neutral-800
            bg-[#0b0b0b]
            text-white
            "
        >
            <DialogHeader>
            <DialogTitle className="text-xl">
                {isEditing
                ? "Editar serviço"
                : "Novo serviço"}
            </DialogTitle>

            <DialogDescription className="text-neutral-500">
                {isEditing
                ? "Atualize as informações do serviço."
                : "Cadastre um novo serviço para sua barbearia."}
            </DialogDescription>
            </DialogHeader>

            <form
            onSubmit={handleSubmit}
            className="space-y-5 pt-2"
            >

            {/* Nome */}
            <div>
                <label
                htmlFor="service-name"
                className="mb-2 block text-[13px] font-normal text-white/50"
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
                className="
                    h-11
                    border-neutral-800
                    bg-[#090909]
                    text-white
                "
                maxLength={100}
                />
            </div>

            {/* Descrição */}
            <div>
                <label
                htmlFor="service-description"
                className="mb-2 block text-[13px] font-normal text-white/50"
                >
                Descrição
                <span className="ml-1 text-[13px] font-normal text-white/50">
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
                    min-h-24
                    resize-none
                    border-neutral-800
                    bg-[#090909]
                    text-white
                "
                />

                <p className="mt-1 text-right text-xs text-neutral-600">
                {description.length}/500
                </p>
            </div>

            {/* Duração + preço */}
            <div className="grid grid-cols-2 gap-3">
                <div>
                <label
                    htmlFor="service-duration"
                    className="mb-2 block text-[13px] font-normal text-white/50"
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
                    onChange={(event) =>
                        setDurationMinutes(
                        event.target.value,
                        )
                    }
                    className="
                        h-11
                        border-neutral-800
                        bg-[#090909]
                        pr-20
                        text-white
                    "
                    />

                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-600">
                    minutos
                    </span>
                </div>
                </div>

                <div>
                <label
                    htmlFor="service-price"
                    className="mb-2 block text-[13px] font-normal text-white/50"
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
                            event.target.value,
                        )
                    }
                    placeholder="35.00"
                    className="
                    h-11
                    border-neutral-800
                    bg-[#090909]
                    text-white
                    "
                />
                </div>
            </div>

            {/* Imagem */}
            <div>
                <label className="mb-2 block text-[13px] font-normal text-white/50">
                Imagem
                <span className="ml-1 text-[13px] font-normal text-white/50">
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
                            rounded-lg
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
                            sizes="(max-width: 640px) calc(100vw - 2rem), 576px"
                        />

                        <button
                            type="button"
                            onClick={removeImage}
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
                                bg-black/80
                                text-white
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
                            JPG, PNG ou WebP • máximo 4 MB
                        </span>

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                    </label>
                )}
            </div>

            {error && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-2 text-sm text-red-400">
                {error}
                </div>
            )}

            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-between min-w-10">
                <Button
                type="button"
                variant="ghost"
                disabled={saving}
                onClick={() =>
                    onOpenChange(false)
                }
                className="
                    text-neutral-400
                    rounded-2xl
                    border
                    border-neutral-800
                    hover:bg-neutral-900
                    hover:text-white
                    text-[13px]
                    px-14
                    py-5
                "
                >
                Cancelar
                </Button>

                <Button
                type="submit"
                disabled={saving}
                className="
                    text-[13px]
                    bg-emerald-500
                    font-medium
                    text-black
                    hover:bg-emerald-400
                    rounded-2xl
                    px-15
                    py-5
                "
                >
                {saving
                    ? "Salvando..."
                    : isEditing
                    ? "Salvar alterações"
                    : "Criar"}
                </Button>
            </div>
            </form>
        </DialogContent>
        </Dialog>
    );
}