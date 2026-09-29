"use client";

import { useState } from "react";
import { Loader2, UserPlus } from "lucide-react";
import { isAxiosError } from "axios";
import { toast } from "sonner";

import { api } from "@/lib/api";

import {
    Button,
} from "@/components/ui/button";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import type { Customer } from "./customer-types";

interface NewCustomerDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onCreated?: (customer: Customer) => void;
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

function getErrorMessage(
    error: unknown,
) {
    if (isAxiosError(error)) {
        const message =
            error.response?.data?.message;

        if (Array.isArray(message)) {
            return message.join(", ");
        }

        if (typeof message === "string") {
            return message;
        }
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "Não foi possível criar o cliente.";
}

export function NewCustomerDialog({
    open,
    onOpenChange,
    onCreated,
}: NewCustomerDialogProps) {
    const [name, setName] =
        useState("");

    const [phone, setPhone] =
        useState("");

    const [saving, setSaving] =
        useState(false);

    function resetForm() {
        setName("");
        setPhone("");
    }

    function handleOpenChange(
        value: boolean,
    ) {
        if (!value && !saving) {
            resetForm();
        }

        onOpenChange(value);
    }

    async function handleSubmit() {
        const normalizedPhone =
            phone.replace(/\D/g, "");

        if (name.trim().length < 2) {
            toast.error(
                "Nome inválido",
                {
                    description:
                        "Informe o nome do cliente.",
                },
            );

            return;
        }

        if (
            normalizedPhone.length !==
            11
        ) {
            toast.error(
                "WhatsApp inválido",
                {
                    description:
                        "Informe um número com DDD.",
                },
            );

            return;
        }

        try {
            setSaving(true);

            const response =
                await api.post<Customer>(
                    "/customers",
                    {
                        name: name.trim(),
                        phone: normalizedPhone,
                    },
                );

            onCreated?.(
                response.data,
            );

            toast.success(
                "Cliente criado",
                {
                    description:
                        "O cliente foi adicionado à sua carteira.",
                },
            );

            resetForm();

            onOpenChange(false);
        } catch (error: unknown) {
            toast.error(
                "Não foi possível criar o cliente",
                {
                    description:
                        getErrorMessage(
                            error,
                        ),
                },
            );
        } finally {
            setSaving(false);
        }
    }

    return (
        <Dialog
            open={open}
            onOpenChange={
                handleOpenChange
            }
        >
            <DialogContent
                className="
                    w-[calc(100%-2rem)]
                    max-w-md
                    border-neutral-800
                    bg-[#0b0b0b]
                    p-0
                    text-white
                "
            >
                <DialogHeader className="border-b border-neutral-800 px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                            <UserPlus
                                size={19}
                            />
                        </div>

                        <div>
                            <DialogTitle className="text-lg font-semibold">
                                Novo cliente
                            </DialogTitle>

                            <DialogDescription className="mt-1 text-sm text-neutral-500">
                                Cadastre um cliente na sua carteira.
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <div className="space-y-5 px-6 py-5 sm:px-8">
                    <div className="flex flex-col space-y-2 gap-1">
                        <label
                            htmlFor="customer-name"
                            className="text-sm font-normal text-[13px] text-white"
                        >
                            Nome Completo *
                        </label>

                        <input
                            id="customer-name"
                            type="text"
                            value={name}
                            onChange={(event) =>
                                setName(
                                    event.target.value,
                                )
                            }
                            placeholder="Nome completo"
                            autoComplete="name"
                            className="
                                h-12
                                w-full
                                rounded-xl
                                border
                                border-neutral-800
                                bg-neutral-950
                                px-4
                                text-sm
                                text-white
                                outline-none
                                transition
                                placeholder:text-neutral-600
                                focus:border-emerald-500
                            "
                        />
                    </div>

                    <div className="flex flex-col space-y-2 gap-1">
                        <label
                            htmlFor="customer-phone"
                            className="text-sm font-medium text-[13px] text-white"
                        >
                            WhatsApp *
                        </label>

                        <input
                            id="customer-phone"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel"
                            value={phone}
                            onChange={(event) =>
                                setPhone(
                                    formatPhone(
                                        event.target
                                            .value,
                                    ),
                                )
                            }
                            placeholder="(83) 9 9999-9999"
                            className="
                                h-12
                                w-full
                                rounded-xl
                                border
                                border-neutral-800
                                bg-neutral-950
                                px-4
                                text-sm
                                text-white
                                outline-none
                                transition
                                placeholder:text-neutral-600
                                focus:border-emerald-500
                            "
                        />

                        <p className="text-xs leading-5 text-neutral-600">
                            O número será salvo sem máscara.
                        </p>
                    </div>
                </div>

                <div
                    className="
                        w-full
                        border-t
                        border-neutral-800
                        rounded-b-lg
                        bg-[#0d0d0d]
                        px-6
                        py-4
                    "
                >
                    <div className="flex w-full items-center justify-end gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() =>
                                handleOpenChange(false)
                            }
                            disabled={saving}
                            className="
                                h-11
                                px-5
                                text-neutral-400
                                hover:bg-neutral-900
                                text-[13px]
                                hover:text-white
                                hover:cursor-pointer
                            "
                        >
                            Cancelar
                        </Button>

                        <Button
                            type="button"
                            onClick={handleSubmit}
                            disabled={saving}
                            className="
                                h-11
                                min-w-36
                                bg-emerald-500
                                px-5
                                font-semibold
                                text-[13px]
                                text-black
                                hover:bg-emerald-400
                            "
                        >
                            {saving ? (
                                <>
                                    <Loader2
                                        size={16}
                                        className="animate-spin"
                                    />
                                    Salvando...
                                </>
                            ) : (
                                "Cadastrar"
                            )}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}