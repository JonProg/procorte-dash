"use client";

import {
    useState,
} from "react";

import {
    Edit3,
    Image as ImageIcon,
    MoreHorizontal,
    Trash2,
} from "lucide-react";

import Image from "next/image";

import type { Service } from "./service-types";

import { Badge } from "@/components/ui/badge";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ServiceCardProps {
    service: Service;

    onEdit: (
        service: Service,
    ) => void;

    onDelete: (
        service: Service,
    ) => void;
}

export function ServiceCard({
    service,
    onEdit,
    onDelete,
}: ServiceCardProps) {
    const [
        imageLoading,
        setImageLoading,
    ] = useState(
        Boolean(service.imageUrl),
    );

    const [
        imageError,
        setImageError,
    ] = useState(false);

    return (
        <div
            className="
                overflow-hidden
                rounded-2xl
                border
                border-neutral-900
                bg-[#090909]
                transition
                hover:border-neutral-800
            "
        >
            {/* Imagem */}
            <div className="relative h-48 w-full overflow-hidden bg-neutral-950">
                {service.imageUrl &&
                !imageError ? (
                    <>
                        {/* Loading */}
                        {imageLoading && (
                            <div
                                className="
                                    absolute
                                    inset-0
                                    z-10
                                    animate-pulse
                                    bg-neutral-900
                                "
                            >
                                <div
                                    className="
                                        absolute
                                        inset-0
                                        bg-linear-to-r
                                        from-transparent
                                        via-neutral-800/40
                                        to-transparent
                                    "
                                />
                            </div>
                        )}

                        <Image
                            src={service.imageUrl}
                            alt={service.name}
                            fill
                            quality={60}
                            loading="lazy"
                            sizes="
                                (max-width: 640px) 100vw,
                                (max-width: 1280px) 50vw,
                                33vw
                            "
                            className="
                                object-cover
                                transition
                                duration-300
                                hover:scale-105
                            "
                            onLoad={() =>
                                setImageLoading(
                                    false,
                                )
                            }
                            onError={() => {
                                setImageLoading(
                                    false,
                                );

                                setImageError(
                                    true,
                                );
                            }}
                        />
                    </>
                ) : (
                    <div
                        className="
                            flex
                            h-full
                            w-full
                            items-center
                            justify-center
                            bg-linear-to-br
                            from-neutral-900
                            to-black
                        "
                    >
                        <ImageIcon
                            size={40}
                            className="text-neutral-700"
                        />
                    </div>
                )}

                {/* Menu */}
                <div className="absolute right-3 top-3 z-20">
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            className="
                                flex
                                h-9
                                w-9
                                items-center
                                justify-center
                                rounded-xl
                                border
                                border-white/10
                                bg-black/70
                                text-neutral-400
                                backdrop-blur
                                transition
                                hover:text-white
                            "
                        >
                            <MoreHorizontal
                                size={18}
                            />
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                            align="end"
                            className="
                                w-44
                                border-neutral-800
                                bg-[#101010]
                                text-white
                            "
                        >
                            <DropdownMenuItem
                                onClick={() =>
                                    onEdit(
                                        service,
                                    )
                                }
                                className="
                                    cursor-pointer
                                    focus:bg-neutral-900
                                    focus:text-white
                                "
                            >
                                <Edit3
                                    size={16}
                                />

                                Editar
                            </DropdownMenuItem>

                            <DropdownMenuSeparator className="bg-neutral-800" />

                            <DropdownMenuItem
                                onClick={() =>
                                    onDelete(
                                        service,
                                    )
                                }
                                className="
                                    cursor-pointer
                                    text-red-400
                                    focus:bg-red-500/10
                                    focus:text-red-400
                                "
                            >
                                <Trash2
                                    size={16}
                                />

                                Excluir
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            {/* Conteúdo */}
            <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h3 className="truncate text-base font-semibold text-white">
                            {service.name}
                        </h3>

                        {service.description && (
                            <p className="mt-1 line-clamp-2 text-sm leading-5 text-neutral-500">
                                {
                                    service.description
                                }
                            </p>
                        )}
                    </div>

                    <Badge
                        className={
                            service.active
                                ? "shrink-0 border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                                : "shrink-0 border-neutral-700 bg-neutral-900 text-neutral-500"
                        }
                    >
                        {service.active
                            ? "Ativo"
                            : "Inativo"}
                    </Badge>
                </div>

                <div className="mt-5 flex items-end justify-between border-t border-neutral-900 pt-4">
                    <div>
                        <p className="text-xs text-neutral-600">
                            Duração
                        </p>

                        <p className="mt-1 text-sm font-medium text-neutral-300">
                            {
                                service.durationMinutes
                            }{" "}
                            minutos
                        </p>
                    </div>

                    <div className="text-right">
                        <p className="text-xs text-neutral-600">
                            Valor
                        </p>

                        <p className="mt-1 text-lg font-bold text-emerald-400">
                            {service.price.toLocaleString(
                                "pt-BR",
                                {
                                    style: "currency",
                                    currency:
                                        "BRL",
                                },
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}