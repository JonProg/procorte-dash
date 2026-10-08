"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import type { PublicService } from "@/types/public";

interface PublicServiceCardProps {
    service: PublicService;
    slug: string;
}

export function PublicServiceCard({
    service,
    slug,
}: PublicServiceCardProps) {
    const formattedPrice = Number(service.price).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });

    return (
        <Link
            href={`/${slug}/agendar?serviceIds=${service.id}`}
            className="
                group block min-w-0 overflow-hidden rounded-2xl
                border border-neutral-900 bg-[#090909]
                transition-colors duration-200
                hover:border-emerald-500/40
            "
        >
            {/* Imagem */}
            <div className="
                relative aspect-16/10 w-full overflow-hidden bg-[#111]
                sm:aspect-video
                lg:aspect-16/7
            ">
                {service.imageUrl ? (
                    <Image
                        src={service.imageUrl}
                        alt={service.name}
                        fill
                        sizes="
                            (max-width: 639px) 100vw,
                            (max-width: 1023px) 50vw,
                            448px
                        "
                        className="
                            object-cover
                            transition-transform duration-500
                            group-hover:scale-[1.03]
                        "
                    />
                ) : (
                    <div className="
                        absolute inset-0 flex items-center justify-center
                        bg-linear-to-b from-[#151515] to-[#090909]
                    ">
                        <span className="text-xs text-neutral-600">
                            Sem imagem
                        </span>
                    </div>
                )}

                {/* Degradê para destacar a duração */}
                <div className="
                    pointer-events-none absolute inset-0
                    bg-linear-to-t from-black/65 via-transparent to-transparent
                " />

                {/* Preço */}
                <div className="
                    absolute right-3 top-3 rounded-full
                    bg-black/80 px-3 py-1.5
                    text-xs font-semibold text-white
                    backdrop-blur-sm
                ">
                    {formattedPrice}
                </div>

                {/* Duração */}
                <div className="
                    absolute bottom-3 left-3 inline-flex items-center gap-1.5
                    rounded-full bg-black/80 px-2.5 py-1.5
                    text-xs font-medium text-white backdrop-blur-sm
                ">
                    <Clock3 size={13} />
                    {service.durationMinutes} min
                </div>
            </div>

            {/* Conteúdo */}
            <div className="p-3 sm:p-3.5">
                <h3 className="
                    truncate text-sm font-semibold text-white
                    sm:text-[15px]
                ">
                    {service.name}
                </h3>

                {service.description && (
                    <p className="
                        mt-1 line-clamp-2 text-xs leading-5
                        text-neutral-500
                    ">
                        {service.description}
                    </p>
                )}

                {/* Botão de agendamento */}
                <div className="
                    mt-3 flex h-9 w-full items-center justify-center gap-2
                    rounded-lg bg-emerald-500
                    text-xs font-semibold text-black
                    transition-colors group-hover:bg-emerald-400
                    sm:h-10
                ">
                    Agendar agora
                    <ArrowRight
                        size={14}
                        className="
                            transition-transform duration-200
                            group-hover:translate-x-0.5
                        "
                    />
                </div>
            </div>
        </Link>
    );
}

