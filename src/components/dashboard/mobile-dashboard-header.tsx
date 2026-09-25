"use client";

import {
    CalendarDays,
    LayoutDashboard,
    Menu,
    Scissors,
    Settings,
    Users,
    Wallet,
} from "lucide-react";

import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";

import {
    useDashboardMenu,
} from "@/providers/dashboard-menu-context";

const pageConfig = [
    {
        match: (pathname: string) =>
        pathname === "/dashboard",
        title: "Dashboard",
        description:
        "Gerencie sua barbearia.",
        icon: LayoutDashboard,
    },
    {
        match: (pathname: string) =>
        pathname.startsWith(
            "/dashboard/appointments",
        ),
        title: "Agendamentos",
        description:
        "Gerencie os horários da sua barbearia.",
        icon: CalendarDays,
    },
    {
        match: (pathname: string) =>
        pathname.startsWith(
            "/dashboard/customers",
        ),
        title: "Clientes",
        description:
        "Gerencie seus clientes.",
        icon: Users,
    },
    {
        match: (pathname: string) =>
        pathname.startsWith(
            "/dashboard/services",
        ),
        title: "Serviços",
        description:
        "Gerencie os serviços da barbearia.",
        icon: Scissors,
    },
    {
        match: (pathname: string) =>
        pathname.startsWith(
            "/dashboard/finance",
        ),
        title: "Financeiro",
        description:
        "Acompanhe o financeiro.",
        icon: Wallet,
    },
    {
        match: (pathname: string) =>
        pathname.startsWith(
            "/dashboard/settings",
        ),
        title: "Configurações",
        description:
        "Configure sua barbearia.",
        icon: Settings,
    },
];

export function MobileDashboardHeader() {
    const pathname =
        usePathname();

    const {
        openMobileMenu,
    } = useDashboardMenu();

    const current =
        pageConfig.find((item) =>
        item.match(pathname),
        ) ?? pageConfig[0];

    const Icon = current.icon;

    return (
        <header className="mb-5 md:hidden">
        <div className="flex items-center gap-3">
            <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={openMobileMenu}
            className="
                h-10
                w-10
                shrink-0
                rounded-xl
                border-neutral-800
                bg-neutral-950
            "
            >
            <Menu size={19} />
            </Button>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
            <Icon size={19} />
            </div>

            <div className="min-w-0">
            <h1 className="truncate text-xl font-bold leading-tight text-white">
                {current.title}
            </h1>

            <p className="truncate text-[11px] leading-4 text-neutral-500">
                {current.description}
            </p>
            </div>
        </div>
        </header>
    );
}