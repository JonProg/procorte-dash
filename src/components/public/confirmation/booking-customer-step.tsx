"use client";

import {
    ArrowLeft,
    ArrowRight,
    MessageCircle,
} from "lucide-react";

import Link from "next/link";

import { formatPhone } from "@/lib/phone";

import { BookingSteps } from "../booking-steps";

interface BookingCustomerStepProps {
    slug: string;
    serviceIds: string[];
    date: string;
    time: string;

    customerName: string;
    customerPhone: string;

    sendingCode: boolean;

    onNameChange: (value: string) => void;
    onPhoneChange: (value: string) => void;
    onContinue: () => void;
}

export function BookingCustomerStep({
    slug,
    serviceIds,
    date,
    time,
    customerName,
    customerPhone,
    sendingCode,
    onNameChange,
    onPhoneChange,
    onContinue,
}: BookingCustomerStepProps) {
    return (
        <main className="min-h-screen bg-[#050505] text-white">
            <div className="mx-auto w-full max-w-2xl px-4 py-6 sm:px-6 lg:py-10">
                <Link
                    href={`/${slug}/agendar?serviceIds=${serviceIds.join(",")}&date=${date}&time=${time}`}
                    className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
                >
                    <ArrowLeft size={18} />
                    Voltar
                </Link>

                <BookingSteps step={2} />

                <div className="mx-auto mt-12 max-w-md">
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                            <MessageCircle
                                size={28}
                            />
                        </div>

                        <h1 className="text-2xl font-semibold">
                            Seus dados
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-neutral-400">
                            Informe seu nome e
                            WhatsApp para
                            continuar.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-neutral-800 bg-[#0b0b0b] p-5 sm:p-6">
                        <div className="space-y-5">
                            <div>
                                <label
                                    htmlFor="customer-name"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Nome / Sobrenome
                                </label>

                                <input
                                    id="customer-name"
                                    type="text"
                                    autoComplete="name"
                                    value={
                                        customerName
                                    }
                                    onChange={(event) =>
                                        onNameChange(
                                            event.target
                                                .value,
                                        )
                                    }
                                    placeholder="João da Silva"
                                    className="h-12 w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-emerald-500"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="customer-phone"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    WhatsApp
                                </label>

                                <input
                                    id="customer-phone"
                                    type="tel"
                                    inputMode="numeric"
                                    autoComplete="tel"
                                    value={
                                        customerPhone
                                    }
                                    onChange={(event) =>
                                        onPhoneChange(
                                            formatPhone(
                                                event
                                                    .target
                                                    .value,
                                            ),
                                        )
                                    }
                                    placeholder="(83) 9 8888-8888"
                                    className="h-12 w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-emerald-500"
                                />
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onContinue}
                            disabled={sendingCode}
                            className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {sendingCode
                                ? "Verificando..."
                                : "Continuar"}

                            {!sendingCode && (
                                <ArrowRight
                                    size={18}
                                />
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}