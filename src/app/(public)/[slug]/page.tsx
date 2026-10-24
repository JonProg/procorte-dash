
import {
    Clock3,
    MapPin,
    ExternalLink,
} from "lucide-react";

import { notFound } from "next/navigation";

import {
    BarbershopHeader,
} from "@/components/public/barbershop-header";

import {
    ServicesGrid,
} from "@/components/public/services-grid";

import { BarbershopLocation } from "@/components/public/barbershop-location";

import type {
    PublicBarbershop,
} from "@/types/public";
import { FaInstagram } from "react-icons/fa";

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

    const grouped = activeDays.reduce<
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
        .join(" | ");
}

function getGoogleMapsUrl(address: string) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

function getInstagramUrl(url: string | null) {
    if (!url?.trim()) {
        return null;
    }

    const value = url.trim();

    const normalized = /^https?:\/\//i.test(value)
        ? value
        : `https://${value}`;

    try {
        const parsed = new URL(normalized);

        const hostname = parsed.hostname.toLowerCase();

        if (
            hostname !== "instagram.com" &&
            hostname !== "www.instagram.com"
        ) {
            return null;
        }

        return parsed.toString();
    } catch {
        return null;
    }
}

export default async function PublicBarbershopPage({
    params,
}: PublicBarbershopPageProps) {
    const { slug } = await params;

    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/public/barbershops/${slug}`,
        {
            cache: "no-store",
        },
    );

    if (!response.ok) {
        notFound();
    }

    const barbershop =
        (await response.json()) as PublicBarbershop;

    const workingHours = formatWorkingHours(
        barbershop.workingDays,
    );

    const instagramUrl = getInstagramUrl(
        barbershop.instagramUrl,
    );

    const address = barbershop.address?.trim();

    return (
        <div className="min-h-screen overflow-x-hidden bg-black text-white">
            <BarbershopHeader
                barbershop={barbershop}
            />

            <main className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
                {/* Informações da barbearia */}
                <section className="mt-4 sm:mt-6">
                    <div className="grid gap-3 sm:grid-cols-2">
                        {/* Localização */}
                        <div className="rounded-2xl border border-neutral-900 bg-[#090909] p-4 sm:p-5">
                            <div className="flex items-start gap-3 sm:items-center sm:gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                                    <MapPin size={19} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-500">
                                        Localização
                                    </p>

                                    {address ? (
                                        <a
                                            href={getGoogleMapsUrl(address)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-1 inline-flex max-w-full items-start gap-1.5 text-sm font-medium leading-5 text-white transition-colors hover:text-emerald-400"
                                        >
                                            <span className="wrap-break-word">
                                                {address}
                                            </span>

                                            <ExternalLink
                                                size={13}
                                                className="mt-1 shrink-0"
                                            />
                                        </a>
                                    ) : (
                                        <p className="mt-1 text-sm font-medium leading-5 text-neutral-500">
                                            Endereço não informado
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Horários de funcionamento */}
                        <div className="rounded-2xl border border-neutral-900 bg-[#090909] p-4 sm:p-5">
                            <div className="flex items-start gap-3 sm:items-center sm:gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                                    <Clock3 size={19} />
                                </div>

                                <div className="min-w-0 flex-1">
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

                    {/* Instagram: só aparece quando cadastrado */}
                    {instagramUrl && (
                        <div className="mt-3 flex justify-end">
                            <a
                                href={instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visitar Instagram de ${barbershop.name}`}
                                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-neutral-800 bg-[#090909] px-4 py-2 text-sm font-medium text-neutral-300 transition-colors hover:border-pink-500/40 hover:text-pink-400"
                            >
                                <FaInstagram size={17} />
                                Instagram
                                <ExternalLink size={13} />
                            </a>
                        </div>
                    )}
                </section>

                {/* Serviços */}
                <section className="mt-8 sm:mt-10">
                    <div className="mb-6 sm:mb-8">
                        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-400">
                            Nossos serviços
                        </p>

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                            <div className="min-w-0">
                                <h2 className="text-2xl font-semibold tracking-tight
                                text-white sm:text-3xl">
                                    Escolha seu serviço
                                </h2>

                                <p className="mt-1 max-w-xl text-[12px] leading-5 text-neutral-500
                                sm:text-[14x]">
                                    Escolha o serviço e agende seu horário.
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

                    <BarbershopLocation
                        address={barbershop.address}
                        name={barbershop.name}
                    />
                </section>
            </main>

            {/* Rodapé */}
            <footer className="border-t border-neutral-900">
                <div className="mx-auto max-w-7xl px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8">
                    <p className="text-xs text-neutral-600">
                        Quer um sistema como este para sua barbearia?
                    </p>

                    <a
                        href="https://procorte.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-sm font-medium text-emerald-400 transition hover:text-emerald-300"
                    >
                        Conheça o ProCorte
                    </a>

                    <p className="mt-4 text-[11px] leading-5 text-neutral-700">
                        Powered by ProCorte
                        {" • "}
                        Sistema de Agendamento
                    </p>
                </div>
            </footer>
        </div>
    );
}
