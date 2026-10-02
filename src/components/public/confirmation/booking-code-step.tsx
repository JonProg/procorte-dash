"use client";

import {
    ArrowLeft,
    Check,
    MessageCircle,
} from "lucide-react";

import { BookingSteps } from "../booking-steps";

interface BookingCodeStepProps {
    customerPhone: string;
    code: string;
    verifyingCode: boolean;
    sendingCode: boolean;
    resendSeconds: number;

    onCodeChange: (value: string) => void;
    onVerify: () => void;
    onResend: () => void;
    onBack: () => void;
}

export function BookingCodeStep({
    customerPhone,
    code,
    verifyingCode,
    sendingCode,
    resendSeconds,
    onCodeChange,
    onVerify,
    onResend,
    onBack,
}: BookingCodeStepProps) {
    return (
        <main className="min-h-screen bg-[#050505] text-white">
            <div className="mx-auto w-full max-w-2xl px-4 py-6 sm:px-6 lg:py-10">
                <button
                    type="button"
                    onClick={onBack}
                    className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
                >
                    <ArrowLeft size={18} />
                    Alterar WhatsApp
                </button>

                <BookingSteps step={2} />

                <div className="mx-auto mt-12 max-w-md">
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                            <MessageCircle
                                size={28}
                            />
                        </div>

                        <h1 className="text-2xl font-semibold">
                            Digite o código
                        </h1>

                        <p className="mt-2 text-sm text-neutral-400">
                            Enviamos um código
                            de 6 dígitos para
                        </p>

                        <p className="mt-1 font-medium text-white">
                            {customerPhone}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-neutral-800 bg-[#0b0b0b] p-5 sm:p-6">
                        <label
                            htmlFor="verification-code"
                            className="mb-2 block text-sm font-medium"
                        >
                            Código de
                            verificação
                        </label>

                        <input
                            id="verification-code"
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength={6}
                            value={code}
                            onChange={(event) =>
                                onCodeChange(
                                    event.target.value
                                        .replace(
                                            /\D/g,
                                            "",
                                        )
                                        .slice(
                                            0,
                                            6,
                                        ),
                                )
                            }
                            placeholder="000000"
                            className="h-14 w-full rounded-xl border border-neutral-800 bg-neutral-950 text-center text-2xl font-semibold tracking-[0.5em] text-white outline-none transition placeholder:text-neutral-700 focus:border-emerald-500"
                        />

                        <button
                            type="button"
                            onClick={onVerify}
                            disabled={
                                verifyingCode ||
                                code.length !==
                                    6
                            }
                            className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            {verifyingCode
                                ? "Verificando..."
                                : "Verificar código"}

                            {!verifyingCode && (
                                <Check
                                    size={18}
                                />
                            )}
                        </button>

                        <div className="mt-5 text-center">
                            {resendSeconds >
                            0 ? (
                                <p className="text-sm text-neutral-500">
                                    Você poderá
                                    solicitar
                                    outro
                                    código em{" "}
                                    <span className="text-neutral-300">
                                        {
                                            resendSeconds
                                        }
                                        s
                                    </span>
                                </p>
                            ) : (
                                <button
                                    type="button"
                                    onClick={
                                        onResend
                                    }
                                    disabled={
                                        sendingCode
                                    }
                                    className="text-sm text-emerald-400 transition hover:text-emerald-300 disabled:opacity-50"
                                >
                                    {sendingCode
                                        ? "Enviando..."
                                        : "Reenviar código"}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}