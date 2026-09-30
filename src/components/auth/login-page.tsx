import Link from "next/link";

import { AuthBrand } from "./auth-brand";
import { LoginForm } from "./login-form";

export function LoginPage() {
    return (
        <main className="min-h-screen bg-black">
            <div className="grid min-h-screen lg:grid-cols-2">
                {/* Lado esquerdo */}
                <section
                    className="
                        relative
                        hidden
                        overflow-hidden
                        bg-white
                        lg:flex
                        lg:min-h-screen
                    "
                >
                    {/* Grid de fundo */}
                    <div
                        className="
                            absolute
                            inset-0
                            opacity-60
                            bg-[linear-gradient(to_right,#e5f3ee_1px,transparent_1px),linear-gradient(to_bottom,#e5f3ee_1px,transparent_1px)]
                            bg-size-[54px_54px]
                        "
                    />

                    {/* Glow verde */}
                    <div
                        className="
                            absolute
                            -bottom-40
                            -left-40
                            h-125
                            w-125
                            rounded-full
                            bg-emerald-400/20
                            blur-[120px]
                        "
                    />

                    <AuthBrand />

                    <div
                        className="
                            relative
                            z-10
                            flex
                            max-w-xl
                            flex-col
                            justify-center
                            px-8
                            sm:px-16
                        "
                    >
                        <h1
                            className="
                                text-5xl
                                font-bold
                                leading-[1.05]
                                tracking-tight
                                text-black
                                xl:text-6xl
                            "
                        >
                            Sua barbearia no{" "}
                            <span className="italic text-emerald-500">
                                próximo nível.
                            </span>
                        </h1>

                        <p
                            className="
                                mt-7
                                max-w-lg
                                text-lg
                                leading-relaxed
                                text-neutral-500
                            "
                        >
                            A plataforma definitiva para gerenciar
                            agendamentos, clientes e serviços com a
                            velocidade do WhatsApp.
                        </p>
                    </div>
                </section>

                {/* Lado direito */}
                <section
                    className="
                        flex
                        min-h-screen
                        items-center
                        justify-center
                        bg-[#0b0b0b]
                        px-6
                        py-12
                        sm:px-10
                    "
                >
                    <div className="w-full max-w-135">
                        <div>
                            <h2 className="text-4xl font-bold tracking-tight text-white">
                                Entrar
                            </h2>

                            <p className="mt-3 text-base text-neutral-500">
                                Entre com sua conta para acessar o dashboard
                            </p>
                        </div>

                        <div className="mt-8">
                            <LoginForm />
                        </div>

                        {/* Cadastro */}
                        <div className="mt-8 border-t border-neutral-900 pt-6 text-center">
                            <p className="text-sm text-neutral-500">
                                Ainda não possui uma conta?
                            </p>

                            <Link
                                href="/register"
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
                                Criar minha conta
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}