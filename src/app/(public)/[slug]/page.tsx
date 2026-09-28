import {
    Clock3,
    MapPin,
} from "lucide-react";

import { notFound } from "next/navigation";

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

function formatWorkingHours(
    workingDays: PublicBarbershop["workingDays"],
) {
    const activeDays = workingDays.filter(
        (day) => day.active,
    );

    if (activeDays.length === 0) {
        return "Horários não informados";
    }

    const grouped =
        activeDays.reduce<
        Record<string, number[]>
        >((groups, day) => {
        const key = `${day.openingTime}-${day.closingTime}`;

        if (!groups[key]) {
            groups[key] = [];
        }

        groups[key].push(day.dayOfWeek);

        return groups;
        }, {});

    const dayNames = [
        "Dom",
        "Seg",
        "Ter",
        "Qua",
        "Qui",
        "Sex",
        "Sáb",
    ];

    return Object.entries(grouped)
        .map(([time, days]) => {
        const labels = days
            .sort((a, b) => a - b)
            .map((day) => dayNames[day]);

        return `${labels.join(" • ")} ${time}`;
        })
        .join("  |  ");
}

export default async function PublicBarbershopPage({
    params,
}: PublicBarbershopPageProps) {
    const { slug } = await params;

    const response = await fetch(
        `${
        process.env.NEXT_PUBLIC_API_URL ??
        "http://localhost:3001/api"
        }/public/barbershops/${slug}`,
        {
        cache: "no-store",
        },
    );

    if (!response.ok) {
        notFound();
    }

    const barbershop =
        (await response.json()) as PublicBarbershop;

    const workingHours =
        formatWorkingHours(
        barbershop.workingDays,
        );

    return (
        <div className="min-h-screen overflow-x-hidden bg-black text-white">
        <BarbershopHeader
            barbershop={barbershop}
        />

        <main className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
            {/* Informações */}
            <section className="mt-4 sm:mt-6">
            <div className="grid gap-3 sm:grid-cols-2">
                {/* Localização */}
                <div className="rounded-2xl border border-neutral-900 bg-[#090909] p-4 sm:p-5">
                <div className="flex items-start gap-3 sm:items-center sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <MapPin size={19} />
                    </div>

                    <div className="min-w-0">
                    <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-500">
                        Localização
                    </p>

                    <p className="mt-1 wrap-break-word text-sm font-medium leading-5 text-white">
                        {barbershop.address ??
                        "Endereço não informado"}
                    </p>
                    </div>
                </div>
                </div>

                {/* Horário */}
                <div className="rounded-2xl border border-neutral-900 bg-[#090909] p-4 sm:p-5">
                <div className="flex items-start gap-3 sm:items-center sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <Clock3 size={19} />
                    </div>

                    <div className="min-w-0">
                    <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-500">
                        Horário
                    </p>

                    <p className="mt-1 wrap-break-word text-sm font-medium leading-5 text-white">
                        {workingHours}
                    </p>
                    </div>
                </div>
                </div>
            </div>
            </section>

            {/* Serviços */}
            <section className="mt-10 sm:mt-14">
            <div className="mb-6 sm:mb-8">
                <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-400">
                Nossos serviços
                </p>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                    <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Escolha seu serviço
                    </h2>

                    <p className="mt-1 max-w-xl text-sm leading-5 text-neutral-500">
                    Selecione um serviço e encontre um horário disponível.
                    </p>
                </div>

                <span className="text-xs text-neutral-600">
                    {barbershop.services.length}{" "}
                    {barbershop.services.length === 1
                    ? "serviço disponível"
                    : "serviços disponíveis"}
                </span>
                </div>
            </div>

            <ServicesGrid
                services={barbershop.services}
                slug={slug}
            />
            </section>
        </main>

        <footer className="border-t border-neutral-900">
            <div className="mx-auto max-w-7xl px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8">
            <p className="text-xs text-neutral-600">
                Quer um sistema como este para sua barbearia?
            </p>

            <button
                type="button"
                className="mt-2 text-sm font-medium text-emerald-400 transition hover:text-emerald-300"
            >
                Conheça o MeuCorte
            </button>

            <p className="mt-4 text-[11px] leading-5 text-neutral-700">
                Powered by MeuCorte
                {" • "}
                Sistema de Agendamento
            </p>
            </div>
        </footer>
        </div>
    );
}