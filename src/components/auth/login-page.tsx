import Image from "next/image";
import Link from "next/link";

import { AuthBrand } from "./auth-brand";
import { LoginForm } from "./login-form";

export function LoginPage() {
    return (
        <main className="min-h-screen bg-background">
            <div className="grid min-h-screen lg:grid-cols-2">
                {/* Lado esquerdo animado */}
                <section className="relative hidden min-h-screen overflow-hidden bg-white lg:flex">
                    {/* Grid */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[linear-gradient(to_right,#dbeafe_1px,transparent_1px),linear-gradient(to_bottom,#dbeafe_1px,transparent_1px)] bg-size-[54px_54px] opacity-70"
                    />

                    {/* Brilho azul superior */}
                    <div
                        aria-hidden="true"
                        className="absolute -left-32 -top-32 h-96 w-96 animate-[pulse_9s_ease-in-out_infinite] rounded-full bg-blue-400/25 blur-[100px] motion-reduce:animate-none"
                    />

                    {/* Brilho azul inferior */}
                    <div
                        aria-hidden="true"
                        className="absolute -bottom-40 -right-32 h-128 w-lg animate-[pulse_12s_ease-in-out_infinite] rounded-full bg-blue-500/20 blur-[120px] motion-reduce:animate-none"
                    />

                    {/* Faixa de luz */}
                    <div
                        aria-hidden="true"
                        className="absolute -left-1/2 top-1/3 h-40 w-[200%]
                        rotate-[-18deg] animate-[pulse_8s_ease-in-out_infinite]
                        bg-linear-to-r from-transparent via-blue-300/20
                        to-transparent blur-2xl motion-reduce:animate-none"
                    />

                    {/* Marca */}
                    <AuthBrand />

                    {/* Conteúdo */}
                    <div className="relative z-10 flex max-w-xl flex-col justify-center px-8 sm:px-16">
                        <div className="mb-6 h-1 w-16 rounded-full bg-blue-600" />

                        <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-[#09090B] xl:text-6xl">
                            Sua barbearia no{" "}
                            <span className="italic text-blue-600">
                                próximo nível.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-lg text-lg leading-relaxed text-neutral-500">
                            A plataforma definitiva para gerenciar
                            agendamentos, clientes e serviços com a
                            velocidade do WhatsApp.
                        </p>

                        <div className="mt-10 flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-blue-600" />
                            <span className="text-sm font-medium text-neutral-500">
                                Sua barbearia, organizada em um só lugar.
                            </span>
                        </div>
                    </div>

                    {/* Indicador decorativo */}
                    <div
                        aria-hidden="true"
                        className="absolute bottom-10 right-10 flex gap-1.5"
                    >
                        <span className="h-1.5 w-8 rounded-full bg-blue-600" />
                        <span className="h-1.5 w-3 rounded-full bg-blue-200" />
                        <span className="h-1.5 w-3 rounded-full bg-blue-200" />
                    </div>
                </section>

                {/* Lado direito: login */}
                <section className="flex min-h-screen items-center justify-center bg-background px-6 py-12 sm:px-10">
                    <div className="mx-auto w-full max-w-135">
                        {/* Logo centralizada para telas menores */}
                        <div className="mb-12 flex w-full justify-center lg:hidden">
                            <Image
                                src="/logo-white.png"
                                alt="ProCorte"
                                width={180}
                                height={48}
                                priority
                                className="h-auto w-44 object-contain"
                            />
                        </div>

                        {/* Título: somente no desktop */}
                        <div className="hidden lg:block">
                            <h2 className="text-4xl font-bold tracking-tight text-foreground">
                                Entrar
                            </h2>

                            <p className="mt-3 text-base text-muted-foreground">
                                Entre com sua conta para acessar o dashboard
                            </p>
                        </div>

                        <div className="mt-0 lg:mt-8">
                            <LoginForm />
                        </div>

                        {/* Cadastro */}
                        <div className="mt-8 border-t border-border pt-6 text-center">
                            <p className="text-sm text-muted-foreground">
                                Ainda não possui uma conta?
                            </p>

                            <Link
                                href="/register"
                                className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-card-hover"
                            >
                                Criar minha conta
                            </Link>
                        </div>

                        {/* Marca no rodapé */}
                        <div className="mt-8 flex items-center justify-center gap-2">
                            <Image
                                src="/icon.png"
                                alt=""
                                width={20}
                                height={20}
                                className="h-5 w-5 object-contain"
                            />

                            <span className="text-xs font-medium text-muted-foreground">
                                ProCorte
                            </span>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

