
"use client";

import { useRef, useState, type ChangeEvent } from "react";
import Image from "next/image";
import { Camera, Loader2, Trash2, Store } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

interface SettingsProfileImageProps {
    name: string;
    profileImageUrl?: string | null;
    onUpdated: () => Promise<void>;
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

export function SettingsProfileImage({
    name,
    profileImageUrl,
    onUpdated,
}: SettingsProfileImageProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(
        profileImageUrl ?? null,
    );
    const [loading, setLoading] = useState(false);

    async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            toast.error("Formato inválido", {
                description: "Escolha uma imagem JPG, PNG ou WebP.",
            });
            event.target.value = "";
            return;
        }

        if (file.size > 4 * 1024 * 1024) {
            toast.error("Imagem muito grande", {
                description: "O tamanho máximo é 4 MB.",
            });
            event.target.value = "";
            return;
        }

        try {
            setLoading(true);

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

            toast.success("Foto de perfil atualizada");
        } catch (error) {
            console.error(error);
            toast.error("Não foi possível atualizar a foto.");
        } finally {
            setLoading(false);
            if (inputRef.current) inputRef.current.value = "";
        }
    }

    async function handleRemoveImage() {
        if (!imageUrl || loading) return;

        try {
            setLoading(true);

            await api.delete("/barbershops/profile/image");

            setImageUrl(null);
            await onUpdated();

            toast.success("Foto removida");
        } catch (error) {
            console.error(error);
            toast.error("Não foi possível remover a foto.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-secondary/50 p-4 sm:flex-row sm:items-center">
            <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card">
                {imageUrl ? (
                    <Image
                        src={imageUrl}
                        alt={`Foto da ${name}`}
                        fill
                        unoptimized
                        sizes="80px"
                        className="object-cover"
                    />
                ) : (
                    <span className="text-xl font-semibold text-primary">
                        {getInitials(name) || <Store size={24} />}
                    </span>
                )}

                {loading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/75">
                        <Loader2 className="animate-spin text-primary" size={22} />
                    </div>
                )}
            </div>

            <div className="min-w-0 flex-1">
                <h3 className="text-sm font-medium text-card-foreground">
                    Foto da barbearia
                </h3>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Essa imagem aparecerá na página pública da sua barbearia.
                    Use JPG, PNG ou WebP de até 4 MB.
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={loading}
                        onClick={() => inputRef.current?.click()}
                        className="h-9 gap-2 border-border bg-card text-xs hover:bg-accent"
                    >
                        <Camera size={15} />
                        {imageUrl ? "Alterar foto" : "Adicionar foto"}
                    </Button>

                    {imageUrl && (
                        <Button
                            type="button"
                            variant="ghost"
                            disabled={loading}
                            onClick={handleRemoveImage}
                            className="h-9 gap-2 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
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
                    onChange={handleImageChange}
                />
            </div>
        </div>
    );
}
