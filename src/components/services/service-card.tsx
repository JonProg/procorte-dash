"use client";

import { useState } from "react";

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
    onEdit: (service: Service) => void;
    onDelete: (service: Service) => void;
}

export function ServiceCard({
    service,
    onEdit,
    onDelete,
}: ServiceCardProps) {
    const [imageLoading, setImageLoading] = useState(
        Boolean(service.imageUrl),
    );

    const [imageError, setImageError] = useState(false);

    return (
        <div
            className="
                overflow-hidden
                rounded-2xl
                border
                border-border
                bg-card
                transition-all
                duration-200
                hover:border-primary
                hover:bg-card-hover
                hover:cursor-pointer
            "
        >
            {/* Imagem */}

            <div
                className="
                    relative
                    h-48
                    w-full
                    overflow-hidden
                    bg-secondary
                "
            >
                {service.imageUrl && !imageError ? (
                    <>
                        {/* Loading */}

                        {imageLoading && (
                            <div
                                className="
                                    absolute
                                    inset-0
                                    z-10
                                    animate-pulse
                                    bg-secondary
                                "
                            >
                                <div
                                    className="
                                        absolute
                                        inset-0
                                        bg-linear-to-r
                                        from-transparent
                                        via-card-hover/60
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
                                setImageLoading(false)
                            }
                            onError={() => {
                                setImageLoading(false);
                                setImageError(true);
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
                            from-secondary
                            to-background
                        "
                    >
                        <ImageIcon
                            size={40}
                            className="text-muted-foreground"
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
                                border-border
                                bg-background/80
                                text-muted-foreground
                                backdrop-blur
                                transition-colors
                                hover:border-primary
                                hover:bg-background
                                hover:text-foreground
                            "
                        >
                            <MoreHorizontal size={18} />
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                            align="end"
                            className="
                                w-44
                                border-border
                                bg-card
                                text-foreground
                            "
                        >
                            <DropdownMenuItem
                                onClick={() => onEdit(service)}
                                className="
                                    cursor-pointer
                                    text-foreground
                                    focus:bg-card-hover
                                    focus:text-primary
                                "
                            >
                                <Edit3 size={16} />
                                Editar
                            </DropdownMenuItem>

                            <DropdownMenuSeparator className="bg-border" />

                            <DropdownMenuItem
                                onClick={() => onDelete(service)}
                                className="
                                    cursor-pointer
                                    text-destructive
                                    focus:bg-destructive/10
                                    focus:text-destructive
                                "
                            >
                                <Trash2 size={16} />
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
                        <h3
                            className="
                                truncate
                                text-base
                                font-semibold
                                text-foreground
                            "
                        >
                            {service.name}
                        </h3>

                        {service.description && (
                            <p
                                className="
                                    mt-1
                                    line-clamp-2
                                    text-sm
                                    leading-5
                                    text-muted-foreground
                                "
                            >
                                {service.description}
                            </p>
                        )}
                    </div>

                    <Badge
                        className={
                            service.active
                                ? `
                                    shrink-0
                                    border-success/30
                                    bg-success/10
                                    text-success
                                `
                                : `
                                    shrink-0
                                    border-border
                                    bg-secondary
                                    text-muted-foreground
                                `
                        }
                    >
                        {service.active ? "Ativo" : "Inativo"}
                    </Badge>
                </div>

                <div
                    className="
                        mt-5
                        flex
                        items-end
                        justify-between
                        border-t
                        border-border
                        pt-4
                    "
                >
                    <div>
                        <p className="text-xs text-muted-foreground">
                            Duração
                        </p>

                        <p
                            className="
                                mt-1
                                text-sm
                                font-medium
                                text-foreground
                            "
                        >
                            {service.durationMinutes} minutos
                        </p>
                    </div>

                    <div className="text-right">
                        <p className="text-xs text-muted-foreground">
                            Valor
                        </p>

                        <p
                            className="
                                mt-1
                                text-lg
                                font-bold
                                text-success
                            "
                        >
                            {service.price.toLocaleString(
                                "pt-BR",
                                {
                                    style: "currency",
                                    currency: "BRL",
                                },
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}