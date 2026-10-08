"use client";

import {
    Copy,
    ExternalLink,
    RefreshCw,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
    publicUrl: string;
}

export function DashboardHeader({
    publicUrl,
}: DashboardHeaderProps) {
    const [copying, setCopying] = useState(false);

    async function handleCopyLink() {
        try {
            setCopying(true);

            await navigator.clipboard.writeText(publicUrl);

            toast.success("Link copiado", {
                description:
                    "O link público da sua barbearia foi copiado.",
            });
        } catch {
            toast.error("Não foi possível copiar o link");
        } finally {
            setCopying(false);
        }
    }

    return (
        <header className="mb-7 hidden md:block">
            <div className="flex items-center justify-between gap-6">
                {/* Título */}
                <div>
                    <h1 className="text-2xl font-bold text-foreground">
                        Dashboard
                    </h1>

                    <p className="mt-1 text-[13px] text-muted-foreground">
                        Aproveite para atualizar seus serviços e preços.
                    </p>
                </div>

                {/* Ações */}
                <div className="flex items-center gap-2">
                    {/* Sincronizar */}
                    <Button
                        type="button"
                        variant="outline"
                        className="
                            h-10
                            gap-2
                            border-border
                            bg-card
                            px-4
                            text-[14px]
                            font-medium
                            text-foreground
                            transition-colors
                            hover:border-primary-hover
                            hover:bg-card-hover
                            hover:text-foreground
                            hover:cursor-pointer
                        "
                    >
                        <RefreshCw size={16} />
                        Sincronizar
                    </Button>

                    {/* Copiar link */}
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleCopyLink}
                        disabled={copying}
                        className="
                            h-10
                            gap-2
                            border-border
                            bg-card
                            px-4
                            text-[14px]
                            font-medium
                            text-foreground
                            transition-colors
                            hover:border-primary-hover
                            hover:bg-card-hover
                            hover:text-foreground
                            hover:cursor-pointer
                        "
                    >
                        <Copy size={16} />

                        {copying
                            ? "Copiando..."
                            : "Copiar link"}
                    </Button>

                    {/* Ver meu site */}
                    <a
                        href={publicUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            inline-flex
                            h-10
                            items-center
                            justify-center
                            gap-2
                            rounded-md
                            bg-primary
                            px-5
                            text-[14px]
                            font-medium
                            text-primary-foreground
                            border
                            transition-colors
                            hover:border-primary
                            hover:bg-primary-selected
                        "
                    >
                        <ExternalLink size={16} />
                        Ver Meu Site
                    </a>
                </div>
            </div>
        </header>
    );
}