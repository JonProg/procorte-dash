"use client";

import Image from "next/image";

import {
    Camera,
    Trash2,
} from "lucide-react";

import {
    Input,
} from "@/components/ui/input";

interface SetupInfoStepProps {
    name: string;
    phone: string;
    address: string;

    preview: string | null;

    saving: boolean;

    onNameChange: (
        value: string,
    ) => void;

    onPhoneChange: (
        value: string,
    ) => void;

    onAddressChange: (
        value: string,
    ) => void;

    onImageChange: (
        file?: File,
    ) => void;

    onRemoveImage: () => void;
}

function formatPhone(value: string) {
    const digits = value
        .replace(/\D/g, "")
        .slice(0, 11);

    if (digits.length <= 2) {
        return digits;
    }

    if (digits.length <= 7) {
        return `(${digits.slice(
            0,
            2,
        )}) ${digits.slice(2)}`;
    }

    return `(${digits.slice(
        0,
        2,
    )}) ${digits.slice(
        2,
        7,
    )}-${digits.slice(7)}`;
}

export function SetupInfoStep({
    name,
    phone,
    address,
    preview,
    saving,
    onNameChange,
    onPhoneChange,
    onAddressChange,
    onImageChange,
    onRemoveImage,
}: SetupInfoStepProps) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-semibold text-white">
                    Informações da barbearia
                </h2>

                <p className="mt-1 text-sm text-neutral-500">
                    Essas informações serão exibidas para seus clientes.
                </p>
            </div>

            {/* Foto */}
            <div className="flex flex-col items-center">
                {preview ? (
                    <div className="relative">
                        <div className="relative h-28 w-28 overflow-hidden rounded-3xl border border-neutral-800">
                            <Image
                                src={preview}
                                alt="Foto da barbearia"
                                fill
                                unoptimized
                                className="object-cover"
                            />
                        </div>

                        <button
                            type="button"
                            onClick={
                                onRemoveImage
                            }
                            className="
                                absolute
                                -right-2
                                -top-2
                                flex
                                h-8
                                w-8
                                items-center
                                justify-center
                                rounded-full
                                border
                                border-neutral-700
                                bg-neutral-900
                                text-neutral-300
                                transition
                                hover:bg-red-500/10
                                hover:text-red-400
                            "
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                ) : (
                    <label
                        className="
                            flex
                            h-28
                            w-28
                            cursor-pointer
                            flex-col
                            items-center
                            justify-center
                            rounded-3xl
                            border
                            border-dashed
                            border-neutral-800
                            bg-neutral-950
                            text-neutral-600
                            transition
                            hover:border-emerald-500/40
                            hover:text-emerald-400
                        "
                    >
                        <Camera size={24} />

                        <span className="mt-2 text-xs">
                            Adicionar foto
                        </span>

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={(
                                event,
                            ) =>
                                onImageChange(
                                    event
                                        .target
                                        .files?.[0],
                                )
                            }
                        />
                    </label>
                )}

                <p className="mt-3 text-xs text-neutral-600">
                    JPG, PNG ou WebP · até 4 MB
                </p>
            </div>

            {/* Campos */}
            <div className="space-y-4">
                <div className="space-y-2">
                    <label
                        htmlFor="barbershop-name"
                        className="text-sm text-neutral-300"
                    >
                        Nome da barbearia
                    </label>

                    <Input
                        id="barbershop-name"
                        value={name}
                        onChange={(
                            event,
                        ) =>
                            onNameChange(
                                event.target.value,
                            )
                        }
                        placeholder="Ex.: Barbearia do João"
                        disabled={saving}
                        className="
                            h-11
                            border-neutral-800
                            bg-neutral-950
                            text-white
                            placeholder:text-neutral-700
                        "
                    />
                </div>

                <div className="space-y-2">
                    <label
                        htmlFor="barbershop-phone"
                        className="text-sm text-neutral-300"
                    >
                        WhatsApp
                    </label>

                    <Input
                        id="barbershop-phone"
                        value={phone}
                        onChange={(
                            event,
                        ) =>
                            onPhoneChange(
                                formatPhone(
                                    event.target.value,
                                ),
                            )
                        }
                        placeholder="(83) 99999-9999"
                        disabled={saving}
                        className="
                            h-11
                            border-neutral-800
                            bg-neutral-950
                            text-white
                            placeholder:text-neutral-700
                        "
                    />
                </div>

                <div className="space-y-2">
                    <label
                        htmlFor="barbershop-address"
                        className="text-sm text-neutral-300"
                    >
                        Endereço
                        <span className="ml-1 text-neutral-600">
                            opcional
                        </span>
                    </label>

                    <Input
                        id="barbershop-address"
                        value={address}
                        onChange={(
                            event,
                        ) =>
                            onAddressChange(
                                event.target.value,
                            )
                        }
                        placeholder="Rua, número, bairro..."
                        disabled={saving}
                        className="
                            h-11
                            border-neutral-800
                            bg-neutral-950
                            text-white
                            placeholder:text-neutral-700
                        "
                    />
                </div>
            </div>
        </div>
    );
}