"use client";

import {
    Copy,
    ExternalLink,
    Menu,
    RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
    onMenuClick?: () => void;
    onNewAppointment?: () => void;
}

export function DashboardHeader({
    onMenuClick,
}: DashboardHeaderProps) {
    return (
        <header className="mb-7">
        {/* Mobile */}
        <div className="flex items-center justify-between md:hidden">
            <div className="flex items-center gap-3">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={onMenuClick}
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
                size="icon"
                className="border-neutral-800 font-medium text-[14px] w-fit py-5 px-4 gap-3"
            >
                <RefreshCw size={16} />
                Sincronizar
            </Button>

            <Button
                variant="default"
                size="icon"
                className="border-neutral-800 font-medium text-[14px] w-fit py-5 px-4 gap-3"
            >
                <Copy size={16} />
                Copiar link
            </Button>

            <Button className="bg-emerald-500 font-medium text-[14px] text-black py-5 px-5
            rounded-lg
            transition-all duration-200
            hover:bg-green-950/60
            hover:text-white
            hover:border
            hover:border-green-600
            hover:shadow-[0_0_12px_rgba(34,197,94,0.25)]">
                <ExternalLink size={16} />
                    Ver Meu Site
            </Button>
            </div>
        </div>
        </header>
    );
}