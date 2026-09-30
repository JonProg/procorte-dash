"use client";

import {
    useState,
} from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
    Eye,
    EyeOff,
    Loader2,
    User,
} from "lucide-react";

import {
    isAxiosError,
} from "axios";

import { toast } from "sonner";

import { api } from "@/lib/api";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function getErrorMessage(
    error: unknown,
) {
    if (
        isAxiosError(error)
    ) {
        const message =
            error.response?.data?.message;

        if (
            Array.isArray(
                message,
            )
        ) {
            return message.join(
                ", ",
            );
        }

        if (
            typeof message ===
            "string"
        ) {
            return message;
        }
    }

    if (
        error instanceof Error
    ) {
        return error.message;
    }

    return "Não foi possível criar sua conta.";
}

export function RegisterForm() {
    const router = useRouter();

    const [name, setName] =
        useState("");

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [
        confirmPassword,
        setConfirmPassword,
    ] = useState("");

    const [
        showPassword,
        setShowPassword,
    ] = useState(false);

    const [
        showConfirmPassword,
        setShowConfirmPassword,
    ] = useState(false);

    const [loading, setLoading] =
        useState(false);

    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>,
    ) {
        event.preventDefault();

        const trimmedName =
            name.trim();

        const normalizedEmail =
            email.trim().toLowerCase();

        if (
            trimmedName.length < 2
        ) {
            toast.error(
                "Nome inválido",
                {
                    description:
                        "Informe seu nome.",
                },
            );

            return;
        }

        if (
            !normalizedEmail
        ) {
            toast.error(
                "E-mail inválido",
                {
                    description:
                        "Informe um e-mail válido.",
                },
            );

            return;
        }

        if (
            password.length < 6
        ) {
            toast.error(
                "Senha inválida",
                {
                    description:
                        "A senha deve ter pelo menos 6 caracteres.",
                },
            );

            return;
        }

        if (
            password !==
            confirmPassword
        ) {
            toast.error(
                "As senhas não coincidem",
                {
                    description:
                        "Digite a mesma senha nos dois campos.",
                },
            );

            return;
        }

        try {
            setLoading(true);

            /*
             * 1. Cria a conta
             */
            await api.post(
                "/auth/register",
                {
                    name: trimmedName,
                    email: normalizedEmail,
                    password,
                },
            );

            /*
             * 2. Faz login automaticamente
             *
             * Dessa forma o usuário já fica autenticado
             * antes de entrar no setup da barbearia.
             */
            await api.post(
                "/auth/login",
                {
                    email: normalizedEmail,
                    password,
                },
            );

            toast.success(
                "Conta criada com sucesso!",
                {
                    description:
                        "Agora vamos configurar sua barbearia.",
                },
            );

            /*
             * 3. Vai direto para o onboarding
             */
            router.replace("/setup");
        } catch (error) {
            console.error(
                "Erro ao criar conta:",
                error,
            );

            toast.error(
                "Não foi possível criar sua conta",
                {
                    description:
                        getErrorMessage(
                            error,
                        ),
                },
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={
                handleSubmit
            }
            className="space-y-5"
        >
            {/* Nome */}
            <div className="space-y-2">
                <label
                    htmlFor="register-name"
                    className="text-sm font-medium text-neutral-300"
                >
                    Nome
                </label>

                <div className="relative">
                    <User
                        size={18}
                        className="
                            pointer-events-none
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-neutral-600
                        "
                    />

                    <Input
                        id="register-name"
                        type="text"
                        value={name}
                        onChange={(
                            event,
                        ) =>
                            setName(
                                event
                                    .target
                                    .value,
                            )
                        }
                        placeholder="Seu nome"
                        autoComplete="name"
                        disabled={
                            loading
                        }
                        className="
                            h-12
                            rounded-xl
                            border-neutral-800
                            bg-neutral-950
                            pl-11
                            text-white
                            placeholder:text-neutral-600
                            focus-visible:border-emerald-500
                            focus-visible:ring-emerald-500/20
                        "
                    />
                </div>
            </div>

            {/* E-mail */}
            <div className="space-y-2">
                <label
                    htmlFor="register-email"
                    className="text-sm font-medium text-neutral-300"
                >
                    E-mail
                </label>

                <Input
                    id="register-email"
                    type="email"
                    value={email}
                    onChange={(
                        event,
                    ) =>
                        setEmail(
                            event
                                .target
                                .value,
                        )
                    }
                    placeholder="seu@email.com"
                    autoComplete="email"
                    disabled={
                        loading
                    }
                    className="
                        h-12
                        rounded-xl
                        border-neutral-800
                        bg-neutral-950
                        text-white
                        placeholder:text-neutral-600
                        focus-visible:border-emerald-500
                        focus-visible:ring-emerald-500/20
                    "
                />
            </div>

            {/* Senha */}
            <div className="space-y-2">
                <label
                    htmlFor="register-password"
                    className="text-sm font-medium text-neutral-300"
                >
                    Senha
                </label>

                <div className="relative">
                    <Input
                        id="register-password"
                        type={
                            showPassword
                                ? "text"
                                : "password"
                        }
                        value={password}
                        onChange={(
                            event,
                        ) =>
                            setPassword(
                                event
                                    .target
                                    .value,
                            )
                        }
                        placeholder="••••••••"
                        autoComplete="new-password"
                        disabled={
                            loading
                        }
                        className="
                            h-12
                            rounded-xl
                            border-neutral-800
                            bg-neutral-950
                            pr-12
                            text-white
                            placeholder:text-neutral-600
                            focus-visible:border-emerald-500
                            focus-visible:ring-emerald-500/20
                        "
                    />

                    <button
                        type="button"
                        onClick={() =>
                            setShowPassword(
                                (
                                    current,
                                ) =>
                                    !current,
                            )
                        }
                        className="
                            absolute
                            right-4
                            top-1/2
                            -translate-y-1/2
                            text-neutral-600
                            transition
                            hover:text-neutral-300
                        "
                        tabIndex={
                            -1
                        }
                    >
                        {showPassword ? (
                            <EyeOff
                                size={18}
                            />
                        ) : (
                            <Eye
                                size={18}
                            />
                        )}
                    </button>
                </div>

                <p className="text-xs text-neutral-700">
                    Use pelo menos 6 caracteres.
                </p>
            </div>

            {/* Confirmar senha */}
            <div className="space-y-2">
                <label
                    htmlFor="register-confirm-password"
                    className="text-sm font-medium text-neutral-300"
                >
                    Confirmar senha
                </label>

                <div className="relative">
                    <Input
                        id="register-confirm-password"
                        type={
                            showConfirmPassword
                                ? "text"
                                : "password"
                        }
                        value={
                            confirmPassword
                        }
                        onChange={(
                            event,
                        ) =>
                            setConfirmPassword(
                                event
                                    .target
                                    .value,
                            )
                        }
                        placeholder="••••••••"
                        autoComplete="new-password"
                        disabled={
                            loading
                        }
                        className="
                            h-12
                            rounded-xl
                            border-neutral-800
                            bg-neutral-950
                            pr-12
                            text-white
                            placeholder:text-neutral-600
                            focus-visible:border-emerald-500
                            focus-visible:ring-emerald-500/20
                        "
                    />

                    <button
                        type="button"
                        onClick={() =>
                            setShowConfirmPassword(
                                (
                                    current,
                                ) =>
                                    !current,
                            )
                        }
                        className="
                            absolute
                            right-4
                            top-1/2
                            -translate-y-1/2
                            text-neutral-600
                            transition
                            hover:text-neutral-300
                        "
                        tabIndex={
                            -1
                        }
                    >
                        {showConfirmPassword ? (
                            <EyeOff
                                size={18}
                            />
                        ) : (
                            <Eye
                                size={18}
                            />
                        )}
                    </button>
                </div>
            </div>

            {/* Criar conta */}
            <Button
                type="submit"
                disabled={
                    loading
                }
                className="
                    mt-2
                    h-12
                    w-full
                    rounded-xl
                    bg-emerald-500
                    text-sm
                    font-semibold
                    text-black
                    transition
                    hover:bg-emerald-400
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                "
            >
                {loading ? (
                    <>
                        <Loader2
                            size={
                                17
                            }
                            className="animate-spin"
                        />

                        Criando conta...
                    </>
                ) : (
                    "Criar minha conta"
                )}
            </Button>

            {/* Login */}
            <div className="border-t border-neutral-900 pt-6 text-center">
                <p className="text-sm text-neutral-500">
                    Já possui uma conta?
                </p>

                <Link
                    href="/login"
                    className="
                        mt-3
                        inline-flex
                        w-full
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-neutral-800
                        bg-neutral-900/50
                        px-4
                        py-3
                        text-sm
                        font-semibold
                        text-emerald-400
                        transition
                        hover:border-emerald-500/30
                        hover:bg-emerald-500/5
                        hover:text-emerald-300
                    "
                >
                    Entrar na minha conta
                </Link>
            </div>
        </form>
    );
}