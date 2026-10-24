
"use client";

import { useState } from "react";
import { Loader2, MapPin, Phone, Store } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/lib/api";

import { SettingsProfileImage } from "./settings-profile-image";

interface SettingsProfileProps {
    barbershop: {
        id: string;
        name: string;
        phone: string;
        address?: string | null;
        description?: string | null;
        instagramUrl?: string | null;
        profileImageUrl?: string | null;
    };
    onUpdated: () => Promise<void>;
}

function formatPhone(value: string) {
    const digits = value.replace(/\D/g, "");

    if (digits.length > 11) return value;

    return digits
        .replace(/^(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
}

export function SettingsProfile({
    barbershop,
    onUpdated,
}: SettingsProfileProps) {
    const [name, setName] = useState(barbershop.name);
    const [phone, setPhone] = useState(formatPhone(barbershop.phone));
    const [address, setAddress] = useState(barbershop.address ?? "");
    const [description, setDescription] = useState(
        barbershop.description ?? "",
    );
    const [instagramUrl, setInstagramUrl] = useState(
        barbershop.instagramUrl ?? "",
    );
    const [saving, setSaving] = useState(false);

    async function handleSave() {
        if (!name.trim()) {
            toast.error("Informe o nome da barbearia.");
            return;
        }

        const digits = phone.replace(/\D/g, "");

        if (digits.length < 10 || digits.length > 13) {
            toast.error("Informe um número de WhatsApp válido.");
            return;
        }

        const normalizedInstagram = instagramUrl.trim();

        if (normalizedInstagram) {
            try {
                const parsed = new URL(normalizedInstagram);

                if (
                    parsed.protocol !== "https:" &&
                    parsed.protocol !== "http:"
                ) {
                    throw new Error("URL inválida");
                }
            } catch {
                toast.error(
                    "Informe o link completo do Instagram, incluindo https://.",
                );
                return;
            }
        }

        try {
            setSaving(true);

            await api.patch("/barbershops/profile", {
                name: name.trim(),
                phone: digits,
                address: address.trim() || null,
                description: description.trim() || null,
                instagramUrl: normalizedInstagram || null,
            });

            await onUpdated();

            toast.success("Perfil atualizado", {
                description: "As informações da sua barbearia foram salvas.",
            });
        } catch (error) {
            console.error(error);
            toast.error("Não foi possível atualizar o perfil.");
        } finally {
            setSaving(false);
        }
    }

    const fieldClass =
        "border-input bg-secondary text-foreground placeholder:text-muted-foreground focus-visible:ring-ring";

    return (
        <section className="overflow-hidden rounded-xl border border-border bg-card">
            <header className="border-b border-border px-5 py-5 md:px-6">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Store size={20} />
                    </div>

                    <div>
                        <h2 className="text-base font-semibold text-card-foreground">
                            Perfil da barbearia
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Gerencie as informações exibidas aos seus clientes.
                        </p>
                    </div>
                </div>
            </header>

            <div className="space-y-6 p-5 md:p-6">
                <SettingsProfileImage
                    name={name}
                    profileImageUrl={barbershop.profileImageUrl}
                    onUpdated={onUpdated}
                />

                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Store size={16} className="text-primary" />
                        <h3 className="text-sm font-semibold text-card-foreground">
                            Informações gerais
                        </h3>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                            <label
                                htmlFor="barbershop-name"
                                className="text-sm font-medium text-card-foreground"
                            >
                                Nome da barbearia
                            </label>
                            <Input
                                id="barbershop-name"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                placeholder="Ex.: Barbearia do João"
                                className={fieldClass}
                            />
                        </div>

                        <div className="space-y-2">
                            <label
                                htmlFor="barbershop-phone"
                                className="flex items-center gap-2 text-sm font-medium text-card-foreground"
                            >
                                <Phone size={14} className="text-muted-foreground" />
                                WhatsApp
                            </label>
                            <Input
                                id="barbershop-phone"
                                type="tel"
                                value={phone}
                                onChange={(event) =>
                                    setPhone(formatPhone(event.target.value))
                                }
                                placeholder="(83) 99999-9999"
                                className={fieldClass}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="barbershop-address"
                            className="flex items-center gap-2 text-sm font-medium text-card-foreground"
                        >
                            <MapPin size={14} className="text-muted-foreground" />
                            Endereço
                        </label>
                        <Textarea
                            id="barbershop-address"
                            value={address}
                            onChange={(event) => setAddress(event.target.value)}
                            placeholder="Rua, número, bairro e cidade"
                            rows={2}
                            className={`${fieldClass} resize-none`}
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="barbershop-description"
                            className="text-sm font-medium text-card-foreground"
                        >
                            Sobre a barbearia
                        </label>
                        <Textarea
                            id="barbershop-description"
                            value={description}
                            onChange={(event) =>
                                setDescription(event.target.value)
                            }
                            placeholder="Conte um pouco sobre sua barbearia, seus diferenciais e serviços."
                            rows={4}
                            maxLength={500}
                            className={`${fieldClass} resize-y`}
                        />
                        <p className="text-right text-xs text-muted-foreground">
                            {description.length}/500 caracteres
                        </p>
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="barbershop-instagram"
                            className="flex items-center gap-2 text-sm font-medium text-card-foreground"
                        >
                            <FaInstagram size={14} className="text-muted-foreground" />
                            Instagram
                        </label>
                        <Input
                            id="barbershop-instagram"
                            type="url"
                            value={instagramUrl}
                            onChange={(event) =>
                                setInstagramUrl(event.target.value)
                            }
                            placeholder="https://www.instagram.com/suabarbearia"
                            className={fieldClass}
                        />
                        <p className="text-xs text-muted-foreground">
                            Opcional. Informe o link completo do perfil.
                        </p>
                    </div>
                </div>

                <footer className="flex justify-end border-t border-border pt-5">
                    <Button
                        type="button"
                        onClick={handleSave}
                        disabled={saving}
                        className="h-10 gap-2 bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                    >
                        {saving && (
                            <Loader2 size={16} className="animate-spin" />
                        )}
                        {saving ? "Salvando..." : "Salvar alterações"}
                    </Button>
                </footer>
            </div>
        </section>
    );
}
