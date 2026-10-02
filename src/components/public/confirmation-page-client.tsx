"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { isAxiosError } from "axios";

import { api } from "@/lib/api";
import { createBookingStartAt } from "@/lib/booking-date";

import type {
    PaymentMethod,
    PublicService,
} from "@/types/public";

import {
    BookingCustomerStep,
} from "./confirmation/booking-customer-step";

import {
    BookingCodeStep,
} from "./confirmation/booking-code-step";

import {
    BookingConfirmationStep,
} from "./confirmation/booking-confirmation-step";

import {
    useBookingVerification,
} from "./confirmation/use-booking-verification";

import type {
    ConfirmationPageProps,
    VerificationStep,
} from "./confirmation/confirmation-types";

function getErrorMessage(error: unknown): string {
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

    return "Ocorreu um erro. Tente novamente.";
}

export function ConfirmationPageClient({
    barbershop,
    serviceIds,
    date,
    time,
}: ConfirmationPageProps) {
    const router = useRouter();

    const [step, setStep] =
        useState<VerificationStep>(
            "customer",
        );

    const [customerName, setCustomerName] =
        useState("");

    const [customerPhone, setCustomerPhone] =
        useState("");

    const [paymentMethod, setPaymentMethod] =
        useState<PaymentMethod | null>(null);

    const [submitting, setSubmitting] =
        useState(false);

    const selectedServices =
        useMemo<PublicService[]>(() => {
            return barbershop.services.filter(
                (service) =>
                    serviceIds.includes(
                        service.id,
                    ),
            );
        }, [
            barbershop.services,
            serviceIds,
        ]);

    const totalPrice = useMemo(() => {
        return selectedServices.reduce(
            (total, service) =>
                total + Number(service.price),
            0,
        );
    }, [selectedServices]);

        const verification = useBookingVerification({
            slug: barbershop.slug,
            customerName,
            customerPhone,
        });

        async function handleCustomerContinue() {
            const result =
                await verification.sendOrCheckPhone();

            if (result === "already-verified") {
                setStep("confirmation");
                return;
            }

            if (result === "code-sent") {
                setStep("code");
            }
        }

    async function handleVerifyCode() {
        const verified = await verification.verifyCode();

        if (verified) {
            setStep("confirmation");
        }
    }

    function handleBackFromCode() {
        verification.resetVerification();
        setStep("customer");
    }

    function handleBackFromConfirmation() {
        if (
            verification.verificationToken
        ) {
            setStep("code");
            return;
        }

        setStep("customer");
    }

    async function handleSubmit() {
        if (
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

            const body: {
                customerName: string;
                customerPhone: string;
                serviceIds: string[];
                startAt: string;
                paymentMethod: PaymentMethod;
                verificationToken?: string;
            } = {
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
            };

            if (
                verification.verificationToken
            ) {
                body.verificationToken =
                    verification.verificationToken;
            }

            const response =
                await api.post<{
                    id: string;
                }>(
                    `/public/barbershops/${barbershop.slug}/appointments`,
                    body,
                );

            if (!response.data?.id) {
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
                router.replace(
                    `/${barbershop.slug}`,
                );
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

    if (step === "customer") {
        return (
            <BookingCustomerStep
                slug={barbershop.slug}
                serviceIds={serviceIds}
                date={date}
                time={time}
                customerName={customerName}
                customerPhone={customerPhone}
                sendingCode={
                    verification.sendingCode
                }
                onNameChange={
                    setCustomerName
                }
                onPhoneChange={
                    setCustomerPhone
                }
                onContinue={
                    handleCustomerContinue
                }
            />
        );
    }

    if (step === "code") {
        return (
            <BookingCodeStep
                customerPhone={
                    customerPhone
                }
                code={verification.code}
                verifyingCode={
                    verification.verifyingCode
                }
                sendingCode={
                    verification.sendingCode
                }
                resendSeconds={
                    verification.resendSeconds
                }
                onCodeChange={
                    verification.setCode
                }
                onVerify={
                    handleVerifyCode
                }
                onResend={
                    verification.resendCode
                }
                onBack={
                    handleBackFromCode
                }
            />
        );
    }

    return (
        <BookingConfirmationStep
            barbershop={barbershop}
            selectedServices={
                selectedServices
            }
            date={date}
            time={time}
            customerName={customerName}
            customerPhone={customerPhone}
            paymentMethod={paymentMethod}
            submitting={submitting}
            totalPrice={totalPrice}
            verificationToken={
                verification.verificationToken
            }
            onBack={
                handleBackFromConfirmation
            }
            onNameChange={
                setCustomerName
            }
            onPhoneChange={
                setCustomerPhone
            }
            onPaymentMethodChange={
                setPaymentMethod
            }
            onSubmit={handleSubmit}
        />
    );
}