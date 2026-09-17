"use client";

import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, SubmitEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { toast } from "sonner";
import { api } from "@/lib/api";
import axios from "axios";


export function LoginForm() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();

        setLoading(true);

        try {
            const response = await api.post("/auth/login",
                {
                    email,
                    password,
                }
            );

            toast.success("Login realizado com sucesso!", {
                description: `Bem-vindo, ${response.data.user.name}.`,
            });

            router.push("/dashboard");
        } catch (error) {
            const message =
                axios.isAxiosError(error)
                    ? error.response?.data?.message ??
                        "Email ou senha inválidos."
                    : "Não foi possível realizar o login.";

            toast.error("Não foi possível entrar", {
                description: message,
            });
        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6"
        >
            <div className="space-y-2">
                <label
                    htmlFor="email"
                    className="text-sm font-semibold text-neutral-300"
                >
                    EMAIL
                </label>

                <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) =>
                        setEmail(event.target.value)
                    }
                    placeholder="seu@email.com"
                    autoComplete="email"
                    required
                    disabled={loading}
                    className="
                        h-14
                        rounded-xl
                        border-neutral-800
                        bg-[#1a1a1a]
                        px-4
                        mt-2
                        text-white
                        placeholder:text-neutral-600
                        focus-visible:border-emerald-500
                        focus-visible:ring-emerald-500/20
                    "
                />
            </div>

            <div className="space-y-2">
                <label
                    htmlFor="password"
                    className="text-sm font-semibold text-neutral-300"
                >
                    SENHA
                </label>

                <div className="relative mt-2">
                    <Input
                        id="password"
                        type={
                            showPassword
                                ? "text"
                                : "password"
                        }
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        placeholder="Sua senha"
                        autoComplete="current-password"
                        required
                        disabled={loading}
                        className="
                            h-14
                            rounded-xl
                            border-neutral-800
                            bg-[#1a1a1a]
                            px-4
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
                            setShowPassword((value) => !value)
                        }
                        disabled={loading}
                        className="
                            absolute
                            right-4
                            top-1/2
                            -translate-y-1/2
                            text-neutral-500
                            transition
                            hover:text-white
                            hover:cursor-pointer
                        "
                    >
                        {showPassword ? (
                            <EyeOff size={20} />
                        ) : (
                            <Eye size={20} />
                        )}
                    </button>
                </div>
            </div>

            <Button
                type="submit"
                disabled={loading}
                className="
                    h-14
                    w-full
                    rounded-xl
                    bg-emerald-500
                    text-base
                    font-bold
                    text-black
                    hover:bg-emerald-400
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                "
            >
                {loading ? (
                    <>
                        <Loader2
                            size={20}
                            className="mr-2 animate-spin"
                        />
                        Entrando...
                    </>
                ) : (
                    "Entrar na conta"
                )}
            </Button>
        </form>
    );
}