"use client";

import {
    useRef,
    useState,
    type ChangeEvent,
    type FormEvent,
} from "react";

import Image from "next/image";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
    ImagePlus,
    Loader2,
    Trash2,
    Upload,
    X,
} from "lucide-react";

import type { Service } from "./service-types";

interface ServiceFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    service?: Service | null;
    onSubmit: (data: FormData) => Promise<void>;
}

const MAX_IMAGE_SIZE = 4 * 1024 * 1024;

const ACCEPTED_IMAGE_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
];

export function ServiceFormDialog(props: ServiceFormDialogProps) {
    const { open, service } = props;

    // Remonta o formulário ao abrir um serviço diferente,
    // sem precisar de useEffect para redefinir os estados.
    const formKey = open
        ? service?.id ?? "new-service"
        : "closed";

    return (
        <ServiceFormDialogContent
        key={formKey}
        {...props}
        />
    );
    }

    function ServiceFormDialogContent({
        open,
        onOpenChange,
        service,
        onSubmit,
    }: ServiceFormDialogProps) {
    const isEditing = Boolean(service);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const [name, setName] = useState(service?.name ?? "");
    const [description, setDescription] = useState(
        service?.description ?? "",
    );
    const [durationMinutes, setDurationMinutes] = useState(
        String(service?.durationMinutes ?? 30),
    );
    const [price, setPrice] = useState(
        service?.price != null
        ? String(service.price)
        : "",
    );

    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState(
        service?.imageUrl ?? "",
    );

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [removeExistingImage, setRemoveExistingImage] =
        useState(false);

    function handleOpenChange(nextOpen: boolean) {
        if (saving) return;

        if (!nextOpen) {
            setError("");
        }

        onOpenChange(nextOpen);
    }

    function handleImageChange(
        event: ChangeEvent<HTMLInputElement>,
    ) {
        const file = event.target.files?.[0];

        if (!file) return;
        setError("");

        if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
            setError(
                "Formato inválido. Selecione uma imagem JPG, PNG ou WebP.",
            );

            event.target.value = "";
            return;
        }

        if (file.size > MAX_IMAGE_SIZE) {
            setError("A imagem deve ter no máximo 4 MB.");

            event.target.value = "";
            return;
        }

        setImage(file);
        setRemoveExistingImage(false);

        const reader = new FileReader();

        reader.onloadend = () => {
            if (typeof reader.result === "string") {
                setPreview(reader.result);
            }
        };

        reader.readAsDataURL(file);
    }

    function removeImage() {
        setImage(null);
        setPreview("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }

        setRemoveExistingImage(Boolean(service?.imageUrl));
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");

        const parsedDuration = Number(durationMinutes);
        const parsedPrice = Number(price.replace(",", "."));

        if (!name.trim()) {
            setError("Informe o nome do serviço.");
            return;
        }

        if (
            !Number.isFinite(parsedDuration) ||
            parsedDuration <= 0 ||
            !Number.isInteger(parsedDuration)
        ) {
            setError("Informe uma duração válida em minutos.");
            return;
        }

        if (
            price.trim() === "" ||
            !Number.isFinite(parsedPrice) ||
            parsedPrice < 0
        ) {
            setError("Informe um preço válido.");
            return;
        }

        const formData = new FormData();

        formData.append("name", name.trim());
        formData.append("description", description.trim());
        formData.append(
        "durationMinutes",
        String(parsedDuration),
        );
        formData.append("price", String(parsedPrice));

        if (image) {
        formData.append("image", image);
        }

        if (removeExistingImage && !image) {
        formData.append("removeImage", "true");
        }

        try {
            setSaving(true);
            await onSubmit(formData);
            onOpenChange(false);
        } catch (err) {
        const message =
            err instanceof Error
            ? err.message
            : "Não foi possível salvar o serviço.";

        setError(message);
        } finally {
            setSaving(false);
        }
    }

    return (
        <Dialog
        open={open}
        onOpenChange={handleOpenChange}
        >
        <DialogContent
            className="
            z-600
            flex max-h-[90dvh] w-[calc(100%-1.5rem)]
            max-w-4xl flex-col gap-0 overflow-hidden
            border-neutral-800 bg-[#0b0b0b] p-0 text-white
            sm:rounded-2xl
            "
        >
            <DialogHeader className="shrink-0 border-b border-neutral-800 px-5 py-5 text-left sm:px-6">
            <DialogTitle className="text-lg font-semibold text-white">
                {isEditing ? "Editar serviço" : "Novo serviço"}
            </DialogTitle>

            <DialogDescription className="mt-1 text-sm text-neutral-400">
                {isEditing
                ? "Atualize as informações e a imagem deste serviço."
                : "Preencha as informações para cadastrar um novo serviço."}
            </DialogDescription>
            </DialogHeader>

            <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col"
            >
            {/* Conteúdo horizontal com rolagem apenas quando necessário */}
            <div
                className="
                grid min-h-0 flex-1 grid-cols-1 gap-6
                overflow-y-auto overscroll-contain px-5 py-5
                sm:px-6
                lg:grid-cols-[1fr_0.85fr] lg:gap-8
                "
            >
                {/* Coluna esquerda: informações */}
                <div className="space-y-5">
                <div className="space-y-2">
                    <Label
                    htmlFor="service-name"
                    className="text-sm text-neutral-200"
                    >
                    Nome do serviço
                    </Label>

                    <Input
                    id="service-name"
                    value={name}
                    onChange={(event) =>
                        setName(event.target.value)
                    }
                    placeholder="Ex.: Corte degradê"
                    maxLength={100}
                    required
                    disabled={saving}
                    className="
                        h-11 border-neutral-800 bg-neutral-900
                        text-white placeholder:text-neutral-500
                        focus-visible:ring-emerald-500
                    "
                    />
                </div>

                <div className="space-y-2">
                    <Label
                    htmlFor="service-description"
                    className="text-sm text-neutral-200"
                    >
                    Descrição
                    <span className="ml-1 font-normal text-neutral-500">
                        (opcional)
                    </span>
                    </Label>

                    <Textarea
                    id="service-description"
                    value={description}
                    onChange={(event) =>
                        setDescription(event.target.value)
                    }
                    placeholder="Descreva o que está incluído neste serviço..."
                    maxLength={500}
                    rows={4}
                    disabled={saving}
                    className="
                        min-h-28 resize-y border-neutral-800
                        bg-neutral-900 text-white
                        placeholder:text-neutral-500
                        focus-visible:ring-emerald-500
                    "
                    />

                    <p className="text-right text-xs text-neutral-500">
                        {description.length}/500
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                    <Label
                        htmlFor="service-duration"
                        className="text-sm text-neutral-200"
                    >
                        Duração
                    </Label>

                    <div className="relative">
                        <Input
                        id="service-duration"
                        type="number"
                        min={1}
                        step={1}
                        value={durationMinutes}
                        onChange={(event) =>
                            setDurationMinutes(event.target.value)
                        }
                        placeholder="30"
                        required
                        disabled={saving}
                        className="
                            h-11 border-neutral-800 bg-neutral-900
                            pr-14 text-white
                            focus-visible:ring-emerald-500
                        "
                        />

                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-500">
                        min
                        </span>
                    </div>
                    </div>

                    <div className="space-y-2">
                    <Label
                        htmlFor="service-price"
                        className="text-sm text-neutral-200"
                    >
                        Preço
                    </Label>

                    <div className="relative">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-500">
                        R$
                        </span>

                        <Input
                        id="service-price"
                        type="number"
                        min={0}
                        step="0.01"
                        value={price}
                        onChange={(event) =>
                            setPrice(event.target.value)
                        }
                        placeholder="35,00"
                        required
                        disabled={saving}
                        className="
                            h-11 border-neutral-800 bg-neutral-900
                            pl-10 text-white
                            focus-visible:ring-emerald-500
                        "
                        />
                    </div>
                    </div>
                </div>
                </div>

                {/* Coluna direita: imagem */}
                <div className="space-y-3">
                <div>
                    <Label className="text-sm text-neutral-200">
                    Imagem do serviço
                    <span className="ml-1 font-normal text-neutral-500">
                        (opcional)
                    </span>
                    </Label>

                    <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                    JPG, PNG ou WebP. Tamanho máximo de 4 MB.
                    </p>
                </div>

                {preview ? (
                    <div className="space-y-3">
                    <div className="relative aspect-4/3 w-full 
                    overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
                        <Image
                        src={preview}
                        alt="Pré-visualização da imagem do serviço"
                        fill
                        unoptimized={preview.startsWith("data:")}
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        />

                        <div className="absolute right-2 top-2 flex gap-2">
                        <Button
                            type="button"
                            size="icon"
                            variant="secondary"
                            title="Trocar imagem"
                            aria-label="Trocar imagem"
                            disabled={saving}
                            onClick={() =>
                            fileInputRef.current?.click()
                            }
                            className="h-9 w-9 border border-white/10 bg-black/70 text-white hover:bg-black"
                        >
                            <Upload className="h-4 w-4" />
                        </Button>

                        <Button
                            type="button"
                            size="icon"
                            variant="secondary"
                            title="Remover imagem"
                            aria-label="Remover imagem"
                            disabled={saving}
                            onClick={removeImage}
                            className="h-9 w-9 border border-white/10 bg-black/70 text-white hover:bg-red-950 hover:text-red-300"
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                        </div>
                    </div>

                    <p className="truncate text-xs text-neutral-500">
                        {image?.name ??
                        (service?.imageUrl
                            ? "Imagem atual do serviço"
                            : "Imagem selecionada")}
                    </p>
                    </div>
                ) : (
                    <button
                    type="button"
                    onClick={() =>
                        fileInputRef.current?.click()
                    }
                    disabled={saving}
                    className="
                        flex aspect-4/3 w-full flex-col
                        items-center justify-center gap-3
                        rounded-xl border border-dashed
                        border-neutral-700 bg-neutral-900/60
                        px-5 text-center transition-colors
                        hover:border-blue-500/60
                        hover:bg-blue-500/5
                        disabled:cursor-not-allowed disabled:opacity-50
                    "
                    >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900">
                        <ImagePlus className="h-6 w-6 text-blue-400" />
                    </div>

                    <div className="space-y-1">
                        <p className="text-sm font-medium text-neutral-200">
                        Adicionar imagem
                        </p>

                        <p className="text-xs text-neutral-500">
                        Clique para selecionar um arquivo
                        </p>
                    </div>
                    </button>
                )}

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                    disabled={saving}
                />

                {error && (
                    <div
                    role="alert"
                    className="
                        flex items-start gap-2 rounded-lg
                        border border-red-500/20 bg-red-500/10
                        px-3 py-2.5 text-sm text-red-300
                    "
                    >
                    <X className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{error}</p>
                    </div>
                )}
                </div>
            </div>

            {/* Botões alinhados à esquerda */}
            <div className="flex shrink-0 flex-row justify-end gap-3 border-t border-neutral-800 bg-[#0b0b0b] px-4 py-4 sm:px-6">
                <Button
                    type="button"
                    disabled={saving}
                    onClick={() => handleOpenChange(false)}
                    className="
                        h-11 min-w-0 flex-1
                        border-neutral-700 bg-transparent text-neutral-200
                        text-[14px]
                        hover:bg-neutral-800 hover:text-white
                        sm:flex-none sm:w-45
                    "
                >
                    Cancelar
                </Button>

                <Button
                    type="submit"
                    disabled={saving}
                    className="
                        h-11 min-w-0 flex-1
                        font-medium text-white
                        border border-blue-600
                        text-[14px]
                        bg-primary-hover
                        hover:bg-primary
                        hover:border-blue-500
                        disabled:opacity-60
                        sm:flex-none sm:w-45
                    "
                >
                    {saving ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 shrink-0 animate-spin" />
                            <span>Salvando...</span>
                        </>
                    ) : isEditing ? (
                        "Salvar alterações"
                    ) : (
                        "Criar serviço"
                    )}
                </Button>
            </div>
            </form>
        </DialogContent>
        </Dialog>
    );
}