"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { useAuth } from "@/providers/auth-context";

export function LoginForm() {
    const router = useRouter();
    const { refreshUser } = useAuth();

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (loading) return;

        setLoading(true);

        try {
            const response = await api.post("/auth/login", {
                email: email.trim().toLowerCase(),
                password,
            });

            // Atualiza o contexto antes de entrar no dashboard.
            await refreshUser();

            toast.success("Login realizado com sucesso!", {
                description: `Bem-vindo, ${response.data.user.name}.`,
            });

            router.replace("/dashboard");
        } catch (error) {
            console.error("Erro ao realizar login:", error);

            const message = axios.isAxiosError(error)
                ? error.response?.data?.message ??
                    "Email ou senha inválidos."
                : "Não foi possível realizar o login.";

            toast.error("Não foi possível entrar", {
                description: Array.isArray(message)
                    ? message.join(", ")
                    : message,
            });
        } finally {
            setLoading(false);
        }
    }

    const inputClassName =
        "h-13.5 rounded-xl border-border my-1 bg-card px-4 text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-primary focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60";

    return (
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {/* Email */}
            <div className="space-y-2">
                <label
                    htmlFor="email"
                    className="text-sm font-semibold text-foreground"
                >
                    Email
                </label>

                <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="seu@email.com"
                    autoComplete="email"
                    required
                    disabled={loading}
                    className={inputClassName}
                />
            </div>

            {/* Senha */}
            <div className="space-y-2">
                <label
                    htmlFor="password"
                    className="text-sm font-semibold text-foreground"
                >
                    Senha
                </label>

                <div className="relative">
                    <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Sua senha"
                        autoComplete="current-password"
                        required
                        disabled={loading}
                        className={`${inputClassName} pr-12`}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        disabled={loading}
                        aria-label={
                            showPassword ? "Ocultar senha" : "Mostrar senha"
                        }
                        aria-pressed={showPassword}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-primary disabled:cursor-not-allowed"
                    >
                        {showPassword ? (
                            <EyeOff size={20} />
                        ) : (
                            <Eye size={20} />
                        )}
                    </button>
                </div>
            </div>

            {/* Entrar */}
            <Button
                type="submit"
                disabled={loading}
                className="h-14 w-full rounded-xl bg-primary text-base font-bold
                border text-white transition-colors hover:bg-primary-selected
                hover:border-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loading ? (
                    <>
                        <Loader2 size={20} className="mr-2 animate-spin" />
                        Entrando...
                    </>
                ) : (
                    "Entrar na conta"
                )}
            </Button>
        </form>
    );
}

