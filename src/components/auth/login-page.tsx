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

                    <div className="relative z-10 flex max-w-xl flex-col justify-center px-8 sm:px-16">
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

                        <p className="mt-7 max-w-lg text-lg leading-relaxed text-neutral-500">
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

                        <LoginForm />

                        <p className="mt-10 text-center text-sm text-neutral-500">
                            Não tem uma conta?{" "}
                            <a
                                href="/register"
                                className="font-semibold text-emerald-500 transition hover:text-emerald-400"
                            >
                                Cadastre-se agora
                            </a>
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}