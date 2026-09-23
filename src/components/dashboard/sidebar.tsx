"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    CalendarDays,
    LayoutDashboard,
    LogOut,
    Scissors,
    Settings,
    Users,
    Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export function DashboardSidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-neutral-900 bg-[#080808] md:flex md:flex-col">
            {/* LOGO */}
            <div className="flex h-20 items-center gap-3 border-b border-neutral-900 px-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-black">
                    <Scissors size={18} />
                </div>

                <div>
                    <p className="font-bold">
                        MeuCorte
                    </p>

                    <p className="text-xs text-neutral-500">
                        Painel da barbearia
                    </p>
                </div>
            </div>

            {/* MENU */}
            <nav className="flex-1 space-y-1 p-4">
                <SidebarItem
                    href="/dashboard"
                    icon={
                        <LayoutDashboard size={17} />
                    }
                    label="Dashboard"
                    active={
                        pathname === "/dashboard"
                    }
                />

                <SidebarItem
                    href="/dashboard/appointments"
                    icon={
                        <CalendarDays size={17} />
                    }
                    label="Agendamentos"
                    active={pathname.startsWith(
                        "/dashboard/appointments",
                    )}
                />

                <SidebarItem
                    href="/dashboard/customers"
                    icon={
                        <Users size={17} />
                    }
                    label="Clientes"
                    active={pathname.startsWith(
                        "/dashboard/customers",
                    )}
                />

                <SidebarItem
                    href="/dashboard/services"
                    icon={
                        <Scissors size={17} />
                    }
                    label="Serviços"
                    active={pathname.startsWith(
                        "/dashboard/services",
                    )}
                />

                <SidebarItem
                    href="/dashboard/finance"
                    icon={
                        <Wallet size={17} />
                    }
                    label="Financeiro"
                    active={pathname.startsWith(
                        "/dashboard/finance",
                    )}
                />

                <SidebarItem
                    href="/dashboard/settings"
                    icon={
                        <Settings size={17} />
                    }
                    label="Configurações"
                    active={pathname.startsWith(
                        "/dashboard/settings",
                    )}
                />
            </nav>

            {/* BARBEARIA */}
            <div className="border-t border-neutral-900 p-4">
                <div className="mb-3 rounded-xl border border-neutral-900 bg-neutral-950 p-3">
                    <p className="text-sm font-semibold">
                        Barbearia do Jonas
                    </p>

                    <p className="mt-1 text-xs text-neutral-500">
                        Plano profissional
                    </p>
                </div>

                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-neutral-500 hover:text-white"
                >
                    <LogOut size={17} />
                    Sair
                </Button>
            </div>
        </aside>
    );
}

function SidebarItem({
    href,
    icon,
    label,
    active = false,
}: {
    href: string;
    icon: React.ReactNode;
    label: string;
    active?: boolean;
}) {
    return (
        <Link
            href={href}
            className={`
                flex w-full items-center gap-3 rounded-xl
                px-3 py-3 text-sm transition
                ${
                    active
                        ? "bg-white font-semibold text-black"
                        : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                }
            `}
        >
            {icon}
            {label}
        </Link>
    );
}