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

            await navigator.clipboard.writeText(
                publicUrl,
            );

            toast.success("Link copiado", {
                description:
                    "O link público da sua barbearia foi copiado.",
            });
        } catch {
            toast.error(
                "Não foi possível copiar o link",
            );
        } finally {
            setCopying(false);
        }
    }

    return (
        <header className="mb-7 hidden md:block">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">
                        Dashboard
                    </h1>

                    <p className="mt-1 text-[13px] text-muted-foreground">
                        Aproveite para atualizar seus serviços e preços.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        className="
                            w-fit
                            gap-3
                            border-neutral-800
                            px-4
                            py-5
                            text-[14px]
                            font-medium
                        "
                    >
                        <RefreshCw size={16} />
                        Sincronizar
                    </Button>

                    <Button
                        type="button"
                        variant="default"
                        onClick={handleCopyLink}
                        disabled={copying}
                        className="
                            w-fit
                            gap-3
                            border-neutral-800
                            px-4
                            py-5
                            text-[14px]
                            font-medium
                        "
                    >
                        <Copy size={16} />

                        {copying
                            ? "Copiando..."
                            : "Copiar link"}
                    </Button>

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
                            rounded-lg
                            bg-emerald-500
                            px-5
                            text-[14px]
                            font-medium
                            text-black
                            transition-all
                            hover:border
                            hover:border-green-600
                            hover:bg-green-950/60
                            hover:text-white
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