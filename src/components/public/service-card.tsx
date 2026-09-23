"use client";

import Image from "next/image";
import Link from "next/link";

import {
    Clock3,
    Image as ImageIcon,
} from "lucide-react";

import type {
    PublicService,
} from "@/types/public";

interface PublicServiceCardProps {
    service: PublicService;
    slug: string;
}

export function PublicServiceCard({
    service,
    slug,
}: PublicServiceCardProps) {
    return (
        <article
            className="
                overflow-hidden
                rounded-2xl
                border
                border-neutral-900
                bg-[#090909]
                transition
                hover:border-emerald-500/30
            "
        >
            {/* Imagem */}
            <div className="relative h-64 w-full overflow-hidden bg-neutral-950 sm:h-72">
                {service.imageUrl ? (
                    <Image
                        src={
                            service.imageUrl
                        }
                        alt={
                            service.name
                        }
                        fill
                        quality={70}
                        sizes="
                            (max-width: 640px) 100vw,
                            (max-width: 1024px) 50vw,
                            33vw
                        "
                        className="
                            object-cover
                            transition
                            duration-500
                            hover:scale-105
                        "
                    />
                ) : (
                    <div
                        className="
                            flex
                            h-full
                            w-full
                            items-center
                            justify-center
                            bg-linear-to-br
                            from-emerald-950
                            via-emerald-900/70
                            to-emerald-950
                        "
                    >
                        <span className="text-7xl font-bold text-white/50">
                            {service.name
                                .charAt(0)
                                .toUpperCase()}
                        </span>
                    </div>
                )}

                {/* Preço */}
                <div
                    className="
                        absolute
                        right-3
                        top-3
                        rounded-full
                        bg-emerald-500
                        px-3
                        py-1.5
                        text-xs
                        font-bold
                        text-black
                        shadow-lg
                    "
                >
                    {Number(
                        service.price,
                    ).toLocaleString(
                        "pt-BR",
                        {
                            style:
                                "currency",
                            currency:
                                "BRL",
                        },
                    )}
                </div>

                {/* Duração */}
                <div
                    className="
                        absolute
                        bottom-3
                        left-3
                        inline-flex
                        items-center
                        gap-1.5
                        rounded-full
                        bg-black/80
                        px-3
                        py-1.5
                        text-[11px]
                        font-medium
                        text-white
                        backdrop-blur
                    "
                >
                    <Clock3
                        size={12}
                    />

                    {
                        service.durationMinutes
                    }{" "}
                    min
                </div>
            </div>

            {/* Conteúdo */}
            <div className="p-4">
                <h2 className="text-base font-semibold text-white">
                    {service.name}
                </h2>

                {service.description && (
                    <p className="mt-1 line-clamp-2 text-sm leading-5 text-neutral-500">
                        {
                            service.description
                        }
                    </p>
                )}

                <Link
                    href={`/${slug}/agendar?serviceIds=${service.id}`}
                    className="
                        mt-4
                        flex
                        h-11
                        w-full
                        items-center
                        justify-center
                        rounded-xl
                        bg-emerald-500
                        text-sm
                        font-semibold
                        text-black
                        transition
                        hover:bg-emerald-400
                    "
                >
                    Agendar Agora
                </Link>
            </div>
        </article>
    );
}