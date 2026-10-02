"use client";

import { useState } from "react";
import { toast } from "sonner";
import { isAxiosError } from "axios";

import { api } from "@/lib/api";

import type {
    VerificationResponse,
    VerificationSendResponse,
} from "./confirmation-types";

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

interface UseBookingVerificationProps {
    slug: string;
    customerName: string;
    customerPhone: string;
}

type SendVerificationResult =
    | "already-verified"
    | "code-sent"
    | "error";

export function useBookingVerification({
    slug,
    customerName,
    customerPhone,
}: UseBookingVerificationProps) {
    const [code, setCode] = useState("");

    const [
        verificationId,
        setVerificationId,
    ] = useState<string | null>(null);

    const [
        verificationToken,
        setVerificationToken,
    ] = useState<string | null>(null);

    const [sendingCode, setSendingCode] =
        useState(false);

    const [
        verifyingCode,
        setVerifyingCode,
    ] = useState(false);

    const [
        resendSeconds,
        setResendSeconds,
    ] = useState(0);

    async function sendOrCheckPhone(): Promise<SendVerificationResult> {
        const normalizedPhone =
            customerPhone.replace(/\D/g, "");

        if (
            customerName.trim().length < 5
        ) {
            toast.error("Nome inválido", {
                description:
                    "Digite seu nome completo.",
            });

            return "error";
        }

        if (normalizedPhone.length !== 11) {
            toast.error("WhatsApp inválido", {
                description:
                    "Digite um número de WhatsApp válido com DDD.",
            });

            return "error";
        }

        if (
            sendingCode ||
            resendSeconds > 0
        ) {
            return "error";
        }

        try {
            setSendingCode(true);

            const response =
                await api.post<VerificationSendResponse>(
                    `/public/barbershops/${slug}/booking/verification/send`,
                    {
                        phone: normalizedPhone,
                    },
                );

            /*
             * O número já estava verificado.
             * Não existe OTP nesse caso.
             */
            if (
                response.data.alreadyVerified &&
                !response.data.requiresVerification
            ) {
                setVerificationId(null);
                setVerificationToken(null);

                toast.success(
                    "WhatsApp reconhecido",
                    {
                        description:
                            "Seu número já foi verificado.",
                    },
                );

                return "already-verified";
            }

            /*
             * O número ainda não estava verificado.
             * O backend acabou de enviar o código.
             */
            if (
                response.data.verificationId
            ) {
                setVerificationId(
                    response.data.verificationId,
                );
            }

            setCode("");

            startResendTimer();

            toast.success("Código enviado", {
                description:
                    "Enviamos um código de 6 dígitos para seu WhatsApp.",
            });

            return "code-sent";
        } catch (error: unknown) {
            toast.error(
                "Não foi possível continuar",
                {
                    description:
                        getErrorMessage(error),
                },
            );

            return "error";
        } finally {
            setSendingCode(false);
        }
    }

    async function verifyCode(): Promise<boolean> {
        if (!verificationId) {
            toast.error(
                "Verificação inválida",
                {
                    description:
                        "Solicite um novo código.",
                },
            );

            return false;
        }

        if (code.length !== 6) {
            toast.error(
                "Código incompleto",
                {
                    description:
                        "Digite os 6 dígitos recebidos.",
                },
            );

            return false;
        }

        if (
            customerName.trim().length < 5
        ) {
            toast.error("Nome inválido");

            return false;
        }

        try {
            setVerifyingCode(true);

            const response =
                await api.post<VerificationResponse>(
                    `/public/barbershops/${slug}/booking/verification/verify`,
                    {
                        verificationId,
                        code,
                        name: customerName.trim(),
                    },
                );

            setVerificationToken(
                response.data.verificationToken,
            );

            toast.success(
                "WhatsApp verificado",
                {
                    description:
                        "Agora você pode confirmar seu agendamento.",
                },
            );

            return true;
        } catch (error: unknown) {
            toast.error(
                "Código inválido",
                {
                    description:
                        getErrorMessage(error),
                },
            );

            return false;
        } finally {
            setVerifyingCode(false);
        }
    }

    async function resendCode() {
        if (
            sendingCode ||
            resendSeconds > 0
        ) {
            return;
        }

        /*
         * Reutilizamos o mesmo endpoint.
         *
         * O backend vai criar uma nova verificação
         * somente depois que o cooldown terminar.
         */
        const result =
            await sendOrCheckPhone();

        /*
         * Não precisamos fazer nada aqui.
         * O próprio método já atualiza:
         *
         * - verificationId
         * - code
         * - timer
         * - mensagens
         */
        return result;
    }

    function startResendTimer() {
        setResendSeconds(60);

        let remaining = 60;

        const interval =
            window.setInterval(() => {
                remaining -= 1;

                setResendSeconds(
                    remaining,
                );

                if (remaining <= 0) {
                    window.clearInterval(
                        interval,
                    );
                }
            }, 1000);
    }

    function resetVerification() {
        setCode("");
        setVerificationId(null);
        setVerificationToken(null);
        setResendSeconds(0);
    }

    return {
        code,
        setCode,

        verificationId,
        verificationToken,

        sendingCode,
        verifyingCode,
        resendSeconds,

        sendOrCheckPhone,
        verifyCode,
        resendCode,
        resetVerification,
    };
}