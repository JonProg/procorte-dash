"use client";

import {
    ArrowLeft,
    ArrowRight,
    Check,
    MessageCircle,
} from "lucide-react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { isAxiosError } from "axios";

import { api } from "@/lib/api";
import { createBookingStartAt } from "@/lib/booking-date";
import { formatPhone } from "@/lib/phone";

import type {
    PaymentMethod,
    PublicBarbershop,
    PublicService,
} from "@/types/public";

import { BookingSteps } from "./booking-steps";
import { BookingReviewCard } from "./booking-review-card";
import { CustomerForm } from "./customer-form";
import { PaymentMethodSelector } from "./payment-method-selector";

interface ConfirmationPageClientProps {
    barbershop: PublicBarbershop;
    serviceIds: string[];
    date: string;
    time: string;
    }

type VerificationStep =
    | "phone"
    | "code"
    | "confirmation";

function getErrorMessage(error: unknown): string {
    if (isAxiosError(error)) {
        const message = error.response?.data?.message;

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

    return "Ocorreu um erro. Tente novamente.";
}

export function ConfirmationPageClient({
    barbershop,
    serviceIds,
    date,
    time,
}: ConfirmationPageClientProps) {
    const router = useRouter();

    const [step, setStep] =
        useState<VerificationStep>("phone");

    const [customerName, setCustomerName] = useState("");
    const [customerPhone, setCustomerPhone] = useState("");

    const [code, setCode] = useState("");

    const [verificationId, setVerificationId] =
        useState<string | null>(null);

    const [verificationToken, setVerificationToken] =
        useState<string | null>(null);

    const [paymentMethod, setPaymentMethod] =
        useState<PaymentMethod | null>(null);

    const [sendingCode, setSendingCode] =
        useState(false);

    const [verifyingCode, setVerifyingCode] =
        useState(false);

    const [submitting, setSubmitting] =
        useState(false);

    const [resendSeconds, setResendSeconds] =
        useState(0);

    const selectedServices =
        useMemo<PublicService[]>(() => {
        return barbershop.services.filter((service) =>
            serviceIds.includes(service.id),
        );
        }, [barbershop.services, serviceIds]);

    const totalPrice = useMemo(() => {
        return selectedServices.reduce(
        (total, service) =>
            total + Number(service.price),
        0,
        );
    }, [selectedServices]);

    /*
    * ------------------------------------------------------
    * ENVIAR CÓDIGO
    * ------------------------------------------------------
    */

    async function handleSendCode() {
        const normalizedPhone =
        customerPhone.replace(/\D/g, "");

        if (normalizedPhone.length !== 11) {
        toast.error("WhatsApp inválido", {
            description:
            "Digite um número de WhatsApp válido com DDD.",
        });

        return;
        }

        if (sendingCode || resendSeconds > 0) {
        return;
        }

        try {
        setSendingCode(true);

        const response = await api.post<{
            verificationId: string;
            expiresIn: number;
        }>(
            `/public/barbershops/${barbershop.slug}/verification/send`,
            {
            phone: normalizedPhone,
            },
        );

        setVerificationId(
            response.data.verificationId,
        );

        setCode("");

        setResendSeconds(60);

        setStep("code");

        toast.success("Código enviado", {
            description:
            "Enviamos um código para seu WhatsApp.",
        });

        let remaining = 60;

        const interval =
            window.setInterval(() => {
            remaining -= 1;

            setResendSeconds(remaining);

            if (remaining <= 0) {
                window.clearInterval(interval);
            }
            }, 1000);
        } catch (error: unknown) {
        toast.error(
            "Não foi possível enviar o código",
            {
            description:
                getErrorMessage(error),
            },
        );
        } finally {
        setSendingCode(false);
        }
    }

    /*
    * ------------------------------------------------------
    * VERIFICAR CÓDIGO
    * ------------------------------------------------------
    */

    async function handleVerifyCode() {
        if (!verificationId) {
        toast.error("Verificação inválida", {
            description:
            "Solicite um novo código.",
        });

        return;
        }

        if (code.length !== 6) {
        toast.error("Código incompleto", {
            description:
            "Digite os 6 dígitos recebidos.",
        });

        return;
        }

        try {
        setVerifyingCode(true);

        const response = await api.post<{
            verified: boolean;
            verificationToken: string;
        }>(
            `/public/barbershops/${barbershop.slug}/verification/verify`,
            {
            verificationId,
            code,
            },
        );

        setVerificationToken(
            response.data.verificationToken,
        );

        setStep("confirmation");

        toast.success("WhatsApp verificado", {
            description:
            "Agora você pode confirmar seu agendamento.",
        });
        } catch (error: unknown) {
        toast.error("Código inválido", {
            description:
            getErrorMessage(error),
        });
        } finally {
        setVerifyingCode(false);
        }
    }

    /*
    * ------------------------------------------------------
    * CONFIRMAR AGENDAMENTO
    * ------------------------------------------------------
    */

    async function handleSubmit() {
        if (
        !verificationToken ||
        !paymentMethod ||
        customerName.trim().length < 5 ||
        selectedServices.length === 0
        ) {
        return;
        }

        try {
            setSubmitting(true);

            const startAt =
                createBookingStartAt(
                date,
                time,
                barbershop.timezone,
                );

            const response =
                await api.post<{ id: string }>(
                `/public/barbershops/${barbershop.slug}/appointments`,
                {
                    customerName:
                    customerName.trim(),

                    customerPhone:
                    customerPhone.replace(
                        /\D/g,
                        "",
                    ),

                    serviceIds,

                    startAt,

                    paymentMethod,

                    verificationToken,
                },
                );

            const appointmentId = response.data?.id;

            if (!appointmentId) {
                throw new Error(
                "Agendamento criado sem ID.",
                );
            }

        toast.success(
            "Agendamento confirmado!",
            {
            description:
                "Seu horário foi reservado com sucesso.",
            },
        );

        window.setTimeout(() => {
            router.replace(`/${barbershop.slug}`);
        }, 1200);

        } catch (error: unknown) {
        toast.error(
            "Não foi possível confirmar o agendamento",
            {
            description:
                getErrorMessage(error),
            },
        );
        } finally {
            setSubmitting(false);
        }
    }

    /*
    * ======================================================
    * ETAPA 1 — TELEFONE
    * ======================================================
    */

    if (step === "phone") {
        return (
        <main className="min-h-screen bg-[#050505] text-white">
            <div className="mx-auto w-full max-w-2xl px-4 py-6 sm:px-6 lg:py-10">
            <Link
                href={`/${barbershop.slug}/agendar?serviceIds=${serviceIds.join(",")}`}
                className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
            >
                <ArrowLeft size={18} />

                Voltar
            </Link>

            <BookingSteps step={2} />

            <div className="mx-auto mt-12 max-w-md">
                <div className="mb-8 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                    <MessageCircle size={28} />
                </div>

                <h1 className="text-2xl font-semibold">
                    Confirme seu WhatsApp
                </h1>

                <p className="mt-2 text-sm leading-6 text-neutral-400">
                    Vamos enviar um código para confirmar que
                    este número pertence a você.
                </p>
                </div>

                <div className="rounded-2xl border border-neutral-800 bg-[#0b0b0b] p-5 sm:p-6">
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
                    value={customerPhone}
                    onChange={(event) => {
                    setCustomerPhone(
                        formatPhone(
                        event.target.value,
                        ),
                    );
                    }}
                    placeholder="(83) 9 8888-8888"
                    className="h-12 w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-emerald-500"
                />

                <button
                    type="button"
                    onClick={handleSendCode}
                    disabled={sendingCode}
                    className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {sendingCode
                    ? "Enviando código..."
                    : "Enviar código"}

                    {!sendingCode && (
                    <ArrowRight size={18} />
                    )}
                </button>
                </div>
            </div>
            </div>
        </main>
        );
    }

    /*
    * ======================================================
    * ETAPA 2 — CÓDIGO
    * ======================================================
    */

    if (step === "code") {
        return (
        <main className="min-h-screen bg-[#050505] text-white">
            <div className="mx-auto w-full max-w-2xl px-4 py-6 sm:px-6 lg:py-10">
            <button
                type="button"
                onClick={() => {
                setStep("phone");
                setCode("");
                }}
                className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
            >
                <ArrowLeft size={18} />

                Alterar WhatsApp
            </button>

            <BookingSteps step={2} />

            <div className="mx-auto mt-12 max-w-md">
                <div className="mb-8 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                    <MessageCircle size={28} />
                </div>

                <h1 className="text-2xl font-semibold">
                    Digite o código
                </h1>

                <p className="mt-2 text-sm text-neutral-400">
                    Enviamos um código de 6 dígitos para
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
                    Código de verificação
                </label>

                <input
                    id="verification-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={code}
                    onChange={(event) => {
                    setCode(
                        event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 6),
                    );
                    }}
                    placeholder="000000"
                    className="h-14 w-full rounded-xl border border-neutral-800 bg-neutral-950 text-center text-2xl font-semibold tracking-[0.5em] text-white outline-none transition placeholder:text-neutral-700 focus:border-emerald-500"
                />

                <button
                    type="button"
                    onClick={handleVerifyCode}
                    disabled={
                    verifyingCode ||
                    code.length !== 6
                    }
                    className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    {verifyingCode
                    ? "Verificando..."
                    : "Verificar código"}

                    {!verifyingCode && (
                    <Check size={18} />
                    )}
                </button>

                <div className="mt-5 text-center">
                    {resendSeconds > 0 ? (
                    <p className="text-sm text-neutral-500">
                        Você poderá solicitar outro código em{" "}
                        <span className="text-neutral-300">
                        {resendSeconds}s
                        </span>
                    </p>
                    ) : (
                    <button
                        type="button"
                        onClick={handleSendCode}
                        className="text-sm text-emerald-400 transition hover:text-emerald-300"
                    >
                        Reenviar código
                    </button>
                    )}
                </div>
                </div>
            </div>
            </div>
        </main>
        );
    }

    /*
    * ======================================================
    * ETAPA 3 — CONFIRMAÇÃO
    * ======================================================
    */

    return (
        <main className="min-h-screen bg-[#050505] pb-32 text-white">
        <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:py-10">
            <button
            type="button"
            onClick={() => {
                setStep("code");
            }}
            className="mb-6 inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
            >
            <ArrowLeft size={18} />

            Voltar
            </button>

            <BookingSteps step={3} />

            <div className="mt-8">
            <h1 className="text-2xl font-semibold sm:text-3xl">
                Confirme seu agendamento
            </h1>

            <p className="mt-2 text-sm text-neutral-400">
                Confira os dados antes de finalizar.
            </p>
            </div>

            <div className="mt-8 space-y-6">
            <BookingReviewCard
                barbershopName={barbershop.name}
                services={selectedServices}
                date={date}
                time={time}
                timezone={barbershop.timezone}
            />

            <CustomerForm
                name={customerName}
                phone={customerPhone}
                onNameChange={setCustomerName}
                onPhoneChange={setCustomerPhone}
                showPhone={false}
            />

            <PaymentMethodSelector
                value={paymentMethod}
                onChange={setPaymentMethod}
            />

            <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
                <p className="text-sm leading-6 text-neutral-400">
                    Confira os dados do seu agendamento antes de confirmar.
                </p>
            </div>
            </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-800 bg-[#080808]/95 backdrop-blur">
            <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <div>
                <p className="text-xs text-neutral-400">
                Total
                </p>

                <p className="text-lg font-semibold">
                R$ {totalPrice
                    .toFixed(2)
                    .replace(".", ",")}
                </p>
            </div>

            <button
                type="button"
                onClick={handleSubmit}
                disabled={
                submitting ||
                !verificationToken ||
                !paymentMethod ||
                customerName.trim().length < 5
                }
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
                {submitting
                ? "Confirmando..."
                : "Confirmar agendamento"}

                {!submitting && (
                <ArrowRight size={18} />
                )}
            </button>
            </div>
        </div>
        </main>
    );
}