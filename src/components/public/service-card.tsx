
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
    const formattedPrice = Number(service.price).toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL",
        },
    );

    return (
        <Link
            href={`/${slug}/agendar?serviceIds=${service.id}`}
            className="
                group flex h-full min-w-0 flex-col
                overflow-hidden rounded-xl
                border border-neutral-900 bg-[#090909]
                transition-colors duration-200
                hover:border-emerald-500/40
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-emerald-500
            "
        >
            {/* Imagem do serviço */}
            <div className="
                relative aspect-3/4 w-full shrink-0
                overflow-hidden bg-[#111]
                sm:aspect-4/5
                lg:aspect-4.5/4
            ">
                {service.imageUrl ? (
                    <Image
                        src={service.imageUrl}
                        alt={service.name}
                        fill
                        sizes="
                            (max-width: 639px) 50vw,
                            (max-width: 1023px) 50vw,
                            (max-width: 1279px) 25vw,
                            280px
                        "
                        className="
                            object-cover
                            transition-transform duration-500
                            group-hover:scale-[1.05]
                        "
                    />
                ) : (
                    <div className="
                        absolute inset-0 flex items-center
                        justify-center
                        bg-linear-to-b from-[#151515] to-[#090909]
                    ">
                        <span className="text-[10px] text-neutral-600 sm:text-xs">
                            Sem imagem
                        </span>
                    </div>
                )}

                {/* Degradê */}
                <div className="
                    pointer-events-none absolute inset-0
                    bg-linear-to-t
                    from-black/70 via-transparent to-black/10
                " />

                {/* Preço */}
                <div className="
                    absolute right-1.5 top-1.5
                    max-w-[calc(100%-12px)]
                    truncate rounded-full
                    bg-black/85 px-2 py-1
                    text-[10px] font-semibold text-white
                    backdrop-blur-sm
                    sm:right-3 sm:top-3
                    sm:px-3 sm:py-1.5 sm:text-xs
                ">
                    {formattedPrice}
                </div>

                {/* Duração */}
                <div className="
                    absolute bottom-1.5 left-1.5
                    inline-flex items-center gap-1
                    rounded-full bg-black/85
                    px-2 py-1
                    text-[10px] font-medium text-white
                    backdrop-blur-sm
                    sm:bottom-3 sm:left-3
                    sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-xs
                ">
                    <Clock3 size={11} className="shrink-0 sm:size-3.25" />
                    {service.durationMinutes} min
                </div>
            </div>

            {/* Informações */}
            <div className="
                flex flex-1 flex-col p-2
                sm:p-3.5
            ">
                <h3 className="
                    line-clamp-2 min-h-8
                    wrap-break-word text-xs font-semibold
                    leading-4 text-white
                    sm:min-h-0 sm:text-[15px] sm:leading-5
                ">
                    {service.name}
                </h3>

                {service.description && (
                    <p className="
                        mt-1 line-clamp-2
                        text-[10px] leading-4
                        text-neutral-500
                        sm:text-xs sm:leading-5
                    ">
                        {service.description}
                    </p>
                )}

                {/* Botão */}
                <div className="
                    mt-auto flex min-h-8 w-full
                    items-center justify-center gap-1
                    rounded-lg bg-emerald-500
                    px-1.5 py-2
                    text-[10px] font-semibold text-black
                    transition-colors
                    group-hover:bg-emerald-400
                    sm:mt-3 sm:min-h-10 sm:gap-2
                    sm:px-3 sm:text-xs
                ">
                    <span className="truncate">
                        Agendar agora
                    </span>

                    <ArrowRight
                        size={12}
                        className="
                            shrink-0 transition-transform
                            duration-200
                            group-hover:translate-x-0.5
                            sm:size-3.5
                        "
                    />
                </div>
            </div>
        </Link>
    );
}
