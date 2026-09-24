"use client";

import Image from "next/image";
import Link from "next/link";
import {
    Clock3,
    ArrowRight,
} from "lucide-react";

import type { PublicService } from "@/types/public";

interface PublicServiceCardProps {
    service: PublicService;
    slug: string;
}

export function PublicServiceCard({
    service,
    slug,
}: PublicServiceCardProps) {
    const formattedPrice = Number(
        service.price,
    )
        .toFixed(2)
        .replace(".", ",");

    return (
        <Link
        href={`/${slug}/agendar?serviceIds=${service.id}`}
        className="
            group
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
        <div className="relative aspect-16/10 w-full overflow-hidden bg-neutral-900">
            {service.imageUrl ? (
            <Image
                src={service.imageUrl}
                alt={service.name}
                fill
                sizes="
                (max-width: 640px) 100vw,
                (max-width: 1024px) 50vw,
                33vw
                "
                className="
                object-cover
                transition
                duration-500
                group-hover:scale-105
                "
            />
            ) : (
            <div className="flex h-full items-center justify-center bg-neutral-900">
                <span className="text-xs text-neutral-600">
                Sem imagem
                </span>
            </div>
            )}

            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
        </div>

        {/* Conteúdo */}
        <div className="p-5">
            <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
                <h3 className="truncate text-base font-semibold text-white">
                {service.name}
                </h3>

                {service.description && (
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-neutral-500">
                    {service.description}
                </p>
                )}
            </div>

            <span className="shrink-0 text-sm font-semibold text-emerald-400">
                R$ {formattedPrice}
            </span>
            </div>

            <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                <Clock3 size={14} />

                {service.durationMinutes} min
            </div>

            <div className="flex items-center gap-1.5 text-xs font-medium text-white transition group-hover:text-emerald-400">
                Agendar

                <ArrowRight size={14} />
            </div>
            </div>
        </div>
        </Link>
    );
}