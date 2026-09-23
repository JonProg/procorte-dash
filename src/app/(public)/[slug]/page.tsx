import {
    CalendarDays,
    ChevronRight,
    MapPin,
} from "lucide-react";

import Link from "next/link";

import {
    notFound,
} from "next/navigation";

import {
    BarbershopHeader,
} from "@/components/public/barbershop-header";

import {
    ServicesGrid,
} from "@/components/public/services-grid";

import type {
    PublicBarbershop,
} from "@/types/public";

interface PublicBarbershopPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function PublicBarbershopPage({
    params,
}: PublicBarbershopPageProps) {
    const { slug } =
        await params;

    const response =
        await fetch(
            `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api"}/public/barbershops/${slug}`,
            {
                cache: "no-store",
            },
        );

    if (!response.ok) {
        notFound();
    }

    const barbershop =
        (await response.json()) as PublicBarbershop;

    return (
        <div className="min-h-screen bg-black">
            <BarbershopHeader
                barbershop={
                    barbershop
                }
            />

            <main className="mx-auto max-w-6xl px-4 pb-20">
                <section className="pt-4">
                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-emerald-400 sm:text-4xl">
                            Nossos Serviços
                        </h2>

                        <p className="mt-2 text-sm text-neutral-500">
                            Escolha o serviço ideal para você e agende seu horário
                        </p>
                    </div>

                    <ServicesGrid
                        services={
                            barbershop.services
                        }
                        slug={slug}
                    />
                </section>

                <section className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
                    <Link
                        href={`/${slug}/agendamentos`}
                        className="
                            group
                            rounded-2xl
                            border
                            border-neutral-900
                            bg-[#090909]
                            p-5
                            transition
                            hover:border-emerald-500/30
                        "
                    >
                        <div className="flex items-start gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-950/60 text-emerald-400">
                                <CalendarDays
                                    size={21}
                                />
                            </div>

                            {/*<div className="min-w-0 flex-1">
                                <h3 className="text-sm font-semibold text-white">
                                    Já tem um horário marcado?
                                </h3>

                                <p className="mt-1 text-xs leading-5 text-neutral-500">
                                    Veja seus agendamentos, consulte detalhes ou cancele.
                                </p>
                            </div>*/}

                            <ChevronRight
                                size={18}
                                className="
                                    mt-1
                                    shrink-0
                                    text-neutral-700
                                    transition
                                    group-hover:translate-x-1
                                    group-hover:text-emerald-400
                                "
                            />
                        </div>
                    </Link>

                    <div className="rounded-2xl border border-neutral-900 bg-[#090909] p-5">
                        <div className="flex items-start gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-950/60 text-emerald-400">
                                <MapPin
                                    size={21}
                                />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-white">
                                    {barbershop.address
                                        ? "Nossa localização"
                                        : "Venha nos visitar"}
                                </h3>

                                <p className="mt-1 text-xs leading-5 text-neutral-500">
                                    {barbershop.address ??
                                        "Entre em contato para saber nossa localização."}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-neutral-900">
                <div className="mx-auto max-w-6xl px-4 py-10 text-center">
                    <p className="text-xs text-neutral-600">
                        Quer um sistema como este para sua barbearia?
                    </p>

                    <button
                        type="button"
                        className="mt-2 text-sm font-medium text-emerald-400 hover:text-emerald-300"
                    >
                        Conheça o MeuCorte
                    </button>

                    <p className="mt-5 text-[11px] text-neutral-700">
                        Powered by MeuCorte
                        {" • "}
                        Sistema de Agendamento
                    </p>
                </div>
            </footer>
        </div>
    );
}