"use client";

import { useRef, useState } from "react";

import {
    Camera,
    Loader2,
    Trash2,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import Image from "next/image";

import { api } from "@/lib/api";

interface SettingsProfileProps {
    barbershop: {
        id: string;
        name: string;
        phone: string;
        address?: string | null;
        profileImageUrl?: string | null;
    };

    onUpdated: () => Promise<void>;
}

function formatPhone(value: string) {
    const digits = value.replace(/\D/g, "");

    if (digits.length <= 11) {
        return digits
            .replace(/^(\d{2})(\d)/, "($1) $2")
            .replace(/(\d{5})(\d)/, "$1-$2");
    }

    return value;
}

function getInitials(name: string) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join("")
        .toUpperCase();
}

export function SettingsProfile({
    barbershop,
    onUpdated,
}: SettingsProfileProps) {
    const inputRef =
        useRef<HTMLInputElement>(null);

    const [name, setName] = useState(
        barbershop.name,
    );

    const [phone, setPhone] = useState(
        formatPhone(barbershop.phone),
    );

    const [address, setAddress] = useState(
        barbershop.address ?? "",
    );

    const [saving, setSaving] =
        useState(false);

    const [imageUrl, setImageUrl] =
        useState<string | null>(
            barbershop.profileImageUrl ?? null,
        );

    const [uploadingImage, setUploadingImage] =
        useState(false);

    async function handleSave() {
        if (!name.trim()) {
            toast.error(
                "Informe o nome da barbearia.",
            );
            return;
        }

        if (!phone.trim()) {
            toast.error(
                "Informe o WhatsApp da barbearia.",
            );
            return;
        }

        try {
            setSaving(true);

            await api.patch(
                "/barbershops/profile",
                {
                    name: name.trim(),
                    phone: phone.replace(/\D/g, ""),
                    address:
                        address.trim() || null,
                },
            );

            await onUpdated();

            toast.success(
                "Perfil atualizado",
                {
                    description:
                        "Os dados da sua barbearia foram atualizados.",
                },
            );
        } catch (error) {
            console.error(error);

            toast.error(
                "Não foi possível atualizar o perfil.",
            );
        } finally {
            setSaving(false);
        }
    }

    async function handleImageChange(
        event: React.ChangeEvent<HTMLInputElement>,
    ) {
        const file =
            event.target.files?.[0];

        if (!file) {
            return;
        }

        if (
            ![
                "image/jpeg",
                "image/png",
                "image/webp",
            ].includes(file.type)
        ) {
            toast.error(
                "Formato de imagem inválido",
                {
                    description:
                        "Use JPG, PNG ou WebP.",
                },
            );

            event.target.value = "";
            return;
        }

        if (file.size > 4 * 1024 * 1024) {
            toast.error(
                "Imagem muito grande",
                {
                    description:
                        "O tamanho máximo é 4 MB.",
                },
            );

            event.target.value = "";
            return;
        }

        try {
            setUploadingImage(true);

            const formData = new FormData();

            formData.append("image", file);

            const response = await api.patch(
                "/barbershops/profile/image",
                formData,
            );

            const updatedImage =
                response.data?.profileImageUrl ??
                response.data?.imageUrl ??
                null;

            setImageUrl(updatedImage);

            await onUpdated();

            toast.success(
                "Foto atualizada",
            );
        } catch (error) {
            console.error(error);

            toast.error(
                "Não foi possível atualizar a foto.",
            );
        } finally {
            setUploadingImage(false);

            if (inputRef.current) {
                inputRef.current.value = "";
            }
        }
    }

    async function handleRemoveImage() {
        if (
            !imageUrl ||
            uploadingImage
        ) {
            return;
        }

        try {
            setUploadingImage(true);

            await api.delete(
                "/barbershops/profile/image",
            );

            setImageUrl(null);

            await onUpdated();

            toast.success(
                "Foto removida",
            );
        } catch (error) {
            console.error(error);

            toast.error(
                "Não foi possível remover a foto.",
            );
        } finally {
            setUploadingImage(false);
        }
    }

    return (
        <section className="rounded-2xl border border-neutral-800 bg-[#0b0b0b]">
            {/* Header */}
            <div className="border-b border-neutral-800 px-5 py-5 md:px-6">
                <h2 className="text-base font-semibold text-white">
                    Perfil da barbearia
                </h2>

                <p className="mt-1 text-xs text-neutral-500">
                    Atualize as informações que aparecem para seus clientes.
                </p>
            </div>

            <div className="space-y-6 p-5 md:p-6">
                {/* Foto */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-700 bg-[#151515]">
                        {imageUrl ? (
                            <Image
                                src={imageUrl}
                                alt={`Foto da ${name}`}
                                fill
                                unoptimized
                                sizes="96px"
                                className="object-cover"
                            />
                        ) : (
                            <span className="text-2xl font-semibold text-emerald-400">
                                {getInitials(name)}
                            </span>
                        )}

                        {uploadingImage && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                                <Loader2
                                    size={22}
                                    className="animate-spin text-emerald-400"
                                />
                            </div>
                        )}
                    </div>

                    <div className="min-w-0">
                        <p className="text-sm font-medium text-white">
                            Foto de perfil
                        </p>

                        <p className="mt-1 max-w-md text-xs leading-5 text-neutral-500">
                            Essa foto será exibida para seus clientes na página pública da barbearia.
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                disabled={uploadingImage}
                                onClick={() =>
                                    inputRef.current?.click()
                                }
                                className="
                                    h-9
                                    gap-2
                                    border-neutral-800
                                    bg-neutral-950
                                    text-xs
                                "
                            >
                                <Camera size={15} />

                                {imageUrl
                                    ? "Alterar foto"
                                    : "Adicionar foto"}
                            </Button>

                            {imageUrl && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    disabled={uploadingImage}
                                    onClick={
                                        handleRemoveImage
                                    }
                                    className="
                                        h-9
                                        gap-2
                                        text-xs
                                        text-red-400
                                        hover:bg-red-500/10
                                        hover:text-red-400
                                    "
                                >
                                    <Trash2 size={15} />
                                    Remover
                                </Button>
                            )}
                        </div>

                        <input
                            ref={inputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={
                                handleImageChange
                            }
                        />
                    </div>
                </div>

                {/* Campos */}
                <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-white">
                            Nome da barbearia
                        </label>

                        <Input
                            value={name}
                            onChange={(event) =>
                                setName(
                                    event.target.value,
                                )
                            }
                            placeholder="Ex.: Barbearia do João"
                            className="
                                border-neutral-800
                                bg-[#101010]
                                text-white
                                placeholder:text-neutral-600
                            "
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-white">
                            WhatsApp
                        </label>

                        <Input
                            value={phone}
                            onChange={(event) =>
                                setPhone(
                                    formatPhone(
                                        event.target.value,
                                    ),
                                )
                            }
                            placeholder="(83) 99999-9999"
                            className="
                                border-neutral-800
                                bg-[#101010]
                                text-white
                                placeholder:text-neutral-600
                            "
                        />
                    </div>
                </div>

                {/* Endereço */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-white">
                        Endereço
                    </label>

                    <Textarea
                        value={address}
                        onChange={(event) =>
                            setAddress(
                                event.target.value,
                            )
                        }
                        placeholder="Informe o endereço da sua barbearia"
                        rows={3}
                        className="
                            resize-none
                            border-neutral-800
                            bg-[#101010]
                            text-white
                            placeholder:text-neutral-600
                        "
                    />
                </div>

                {/* Footer */}
                <div className="flex justify-end border-t border-neutral-800 pt-5">
                    <Button
                        type="button"
                        onClick={handleSave}
                        disabled={saving}
                        className="
                            h-10
                            gap-2
                            bg-emerald-500
                            px-5
                            text-sm
                            font-semibold
                            text-black
                            hover:bg-emerald-400
                        "
                    >
                        {saving && (
                            <Loader2
                                size={16}
                                className="animate-spin"
                            />
                        )}

                        {saving
                            ? "Salvando..."
                            : "Salvar alterações"}
                    </Button>
                </div>
            </div>
        </section>
    );
}