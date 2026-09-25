"use client";

import {
    Copy,
    ExternalLink,
    Menu,
    RefreshCw,
} from "lucide-react";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
    useDashboardMenu,
} from "@/providers/dashboard-menu-context";

interface DashboardHeaderProps {
    publicUrl: string;
}

export function DashboardHeader({
    publicUrl,
}: DashboardHeaderProps) {
    const [copying, setCopying] = useState(false);
    const { openMobileMenu } = useDashboardMenu();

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
        toast.error("Não foi possível copiar o link");
        } finally {
        setCopying(false);
        }
    }

    return (
        <header className="mb-7">
        {/* Mobile */}
        <div className="flex items-center justify-between md:hidden">
            <div className="flex items-center gap-3">
            <Button
                variant="outline"
                size="icon"
                onClick={openMobileMenu}
                className="h-11 w-11 rounded-2xl border-neutral-800 bg-neutral-950"
            >
                <Menu size={20} />
            </Button>

            <div>
                <h1 className="text-lg font-bold">
                Dashboard
                </h1>

                <p className="text-xs text-muted-foreground">
                Gerencie sua barbearia.
                </p>
            </div>
            </div>

            <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 border-neutral-800"
            >
            <RefreshCw size={16} />
            </Button>
        </div>

        {/* Desktop */}
        <div className="hidden items-center justify-between md:flex">
            <div>
            <h1 className="text-2xl font-bold">
                Dashboard
            </h1>

            <p className="mt-1 text-[13px] text-muted-foreground">
                Aproveite para atualizar seus serviços e preços.
            </p>
            </div>

            <div className="flex items-center gap-2">
            <Button
                variant="default"
                className="w-fit gap-3 border-neutral-800 px-4 py-5 text-[14px] font-medium"
            >
                <RefreshCw size={16} />
                Sincronizar
            </Button>

            <Button
                type="button"
                variant="default"
                onClick={handleCopyLink}
                disabled={copying}
                className="w-fit gap-3 border-neutral-800 px-4 py-5 text-[14px] font-medium"
            >
                <Copy size={16} />

                {copying
                ? "Copiando..."
                : "Copiar link"}
            </Button>

            <Button
                className="
                rounded-lg
                bg-emerald-500
                px-5
                py-5
                text-[14px]
                font-medium
                text-black
                transition-all
                duration-200
                hover:bg-green-950/60
                hover:text-white
                hover:border
                hover:border-green-600
                hover:shadow-[0_0_12px_rgba(34,197,94,0.25)]
                "
            >
                <a
                className="flex items-center gap-2"
                href={publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                >
                    <ExternalLink size={16} />
                    Ver Meu Site
                </a>
            </Button>
            </div>
        </div>
        </header>
    );
}