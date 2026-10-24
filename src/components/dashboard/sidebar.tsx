"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
    usePathname,
    useRouter,
} from "next/navigation";

import {
    CalendarDays,
    LayoutDashboard,
    Loader2,
    LogOut,
    //Smartphone,
    CalendarClock,
    PackageSearch,
    Scissors,
    Store,
    Users,
    Wallet,
    X,
} from "lucide-react";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { useDashboardMenu } from "@/providers/dashboard-menu-context";

export function DashboardSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const {
        mobileMenuOpen,
        closeMobileMenu,
    } = useDashboardMenu();

    const [
        loggingOut,
        setLoggingOut,
    ] = useState(false);

    const navigation = [
        {
            href: "/dashboard",
            icon: (
                <LayoutDashboard
                    size={17}
                />
            ),
            label: "Dashboard",
        },
        {
            href: "/dashboard/appointments",
            icon: (
                <CalendarDays
                    size={17}
                />
            ),
            label: "Agendamentos",
        },
        {
            href: "/dashboard/customers",
            icon: (
                <Users
                    size={17}
                />
            ),
            label: "Clientes",
        },
        {
            href: "/dashboard/services",
            icon: (
                <Scissors
                    size={17}
                />
            ),
            label: "Serviços",
        },
        {
            href: "/dashboard/finance",
            icon: (
                <Wallet
                    size={17}
                />
            ),
            label: "Financeiro",
        },
        //{
            //href: "/dashboard/connection",
            //icon: <Smartphone size={17} />,
            //label: "Conexão",
        //},
        {
            href: "/dashboard/products",
            icon: <PackageSearch size={17} />,
            label: "Produtos",
        },
        {
            href: "/dashboard/barbershop",
            icon: <Store size={17} />,
            label: "Minha Barbearia",
        },
        {
            href: "/dashboard/schedule",
            icon: <CalendarClock size={17} />,
            label: "Gestão de Horários",
        },

    ];

    async function handleLogout() {
        if (loggingOut) {
            return;
        }

        try {
            setLoggingOut(true);

            await api.post(
                "/auth/logout",
            );

            closeMobileMenu();

            router.replace(
                "/login",
            );
        } catch (error) {
            console.error(
                "Erro ao sair:",
                error,
            );

            toast.error(
                "Não foi possível sair",
                {
                    description:
                        "Tente novamente.",
                },
            );
        } finally {
            setLoggingOut(false);
        }
    }

    return (
        <>
            {/* ================================================= */}
            {/* DESKTOP */}
            {/* ================================================= */}

            <aside
                className="
                    fixed
                    inset-y-0
                    left-0
                    hidden
                    w-64
                    border-r
                    border-border
                    bg-secondary
                    md:flex
                    md:flex-col
                "
            >
                <SidebarContent
                    pathname={pathname}
                    navigation={navigation}
                    onLogout={handleLogout}
                    loggingOut={loggingOut}
                />
            </aside>

            {/* ================================================= */}
            {/* MOBILE OVERLAY */}
            {/* ================================================= */}

            {mobileMenuOpen && (
                <div className="fixed inset-0 z-100 md:hidden">

                    {/* Fundo */}

                    <button
                        type="button"
                        aria-label="Fechar menu"
                        onClick={closeMobileMenu}
                        className="
                            absolute
                            inset-0
                            bg-black/70
                            backdrop-blur-sm
                        "
                    />

                    {/* Drawer */}

                    <aside
                        className="
                            relative
                            z-10
                            flex
                            h-full
                            w-71.25
                            flex-col
                            border-r
                            border-border
                            bg-secondary
                            shadow-2xl
                        "
                    >

                        {/* Header */}

                        <div
                            className="
                                flex
                                h-20
                                items-center
                                justify-between
                                border-b
                                border-border
                                px-5
                            "
                        >
                            <Brand />

                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={closeMobileMenu}
                                className="
                                    h-10
                                    w-10
                                    rounded-xl
                                    text-muted-foreground
                                    hover:bg-card-hover
                                    hover:text-foreground
                                "
                            >
                                <X size={20} />
                            </Button>
                        </div>

                        {/* Navegação */}

                        <nav
                            className="
                                flex-1
                                space-y-1
                                overflow-y-auto
                                p-4
                            "
                        >
                            {navigation.map(
                                (item) => (
                                    <SidebarItem
                                        key={item.href}
                                        href={item.href}
                                        icon={item.icon}
                                        label={item.label}
                                        active={isActive(
                                            pathname,
                                            item.href,
                                        )}
                                        onClick={
                                            closeMobileMenu
                                        }
                                    />
                                ),
                            )}
                        </nav>

                        {/* Rodapé */}

                        <SidebarFooter
                            onLogout={handleLogout}
                            loggingOut={loggingOut}
                        />

                    </aside>
                </div>
            )}
        </>
    );
}

/* ================================================= */
/* BRAND */
/* ================================================= */

function Brand() {
    return (
        <div className="flex items-center gap-3">
            <Image
                src="/icon.png"
                alt="ProCorte"
                width={30}
                height={30}
                className="h-10 w-10 object-contain"
                priority
            />

            <div>
                <p className="font-semibold text-foreground">
                    ProCorte
                </p>

                <p className="text-xs text-muted-foreground">
                    Painel da barbearia
                </p>
            </div>
        </div>
    );
}

/* ================================================= */
/* DESKTOP CONTENT */
/* ================================================= */

function SidebarContent({
    pathname,
    navigation,
    onLogout,
    loggingOut,
}: {
    pathname: string;

    navigation: {
        href: string;
        icon: React.ReactNode;
        label: string;
    }[];

    onLogout: () => void;

    loggingOut: boolean;
}) {
    return (
        <>
            {/* Logo */}

            <div
                className="
                    flex
                    h-20
                    items-center
                    gap-3
                    border-b
                    border-border
                    px-6
                "
            >
                <Brand />
            </div>

            {/* Menu */}

            <nav
                className="
                    flex-1
                    space-y-1
                    overflow-y-auto
                    p-4
                "
            >
                {navigation.map(
                    (item) => (
                        <SidebarItem
                            key={item.href}
                            href={item.href}
                            icon={item.icon}
                            label={item.label}
                            active={isActive(
                                pathname,
                                item.href,
                            )}
                        />
                    ),
                )}
            </nav>

            {/* Rodapé */}

            <SidebarFooter
                onLogout={onLogout}
                loggingOut={loggingOut}
            />
        </>
    );
}

/* ================================================= */
/* FOOTER */
/* ================================================= */

function SidebarFooter({
    onLogout,
    loggingOut,
}: {
    onLogout: () => void;
    loggingOut: boolean;
}) {
    return (
        <div
            className="
                border-t
                border-border
                p-4
            "
        >

            {/* Plano */}

            <div
                className="
                    mb-3
                    rounded-xl
                    border
                    border-border
                    bg-card
                    p-3
                "
            >
                <p className="text-sm font-medium text-foreground">
                    Barbearia
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                    Plano profissional
                </p>
            </div>

            {/* Logout */}

            <Button
                type="button"
                variant="ghost"
                onClick={onLogout}
                disabled={loggingOut}
                className="
                    w-full
                    justify-start
                    gap-3
                    font-normal
                    text-muted-foreground
                    transition-colors

                    hover:bg-destructive/10
                    hover:text-destructive

                    disabled:cursor-not-allowed
                    disabled:opacity-60
                "
            >
                {loggingOut ? (
                    <Loader2
                        size={17}
                        className="animate-spin"
                    />
                ) : (
                    <LogOut size={17} />
                )}

                {loggingOut
                    ? "Saindo..."
                    : "Sair"}
            </Button>
        </div>
    );
}

/* ================================================= */
/* ACTIVE ROUTE */
/* ================================================= */

function isActive(
    pathname: string,
    href: string,
) {
    if (href === "/dashboard") {
        return pathname === href;
    }

    return pathname.startsWith(href);
}

/* ================================================= */
/* SIDEBAR ITEM */
/* ================================================= */

function SidebarItem({
    href,
    icon,
    label,
    active = false,
    onClick,
}: {
    href: string;
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    onClick?: () => void;
}) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className={`
                group
                flex
                w-full
                items-center
                gap-3
                rounded-xl
                px-3
                py-3
                text-sm
                font-normal
                transition-all
                duration-200

                ${
                    active
                        ? `
                            bg-(--selected)
                            text-primary-light
                        `
                        : `
                            text-muted-foreground
                            hover:bg-card-hover
                            hover:text-foreground
                        `
                }
            `}
        >
            <span
                className={`
                    flex
                    items-center
                    justify-center
                    transition-colors
                    duration-200

                    ${
                        active
                            ? "text-primary"
                            : "text-muted-foreground group-hover:text-foreground"
                    }
                `}
            >
                {icon}
            </span>

            <span>
                {label}
            </span>

            {active && (
                <span
                    className="
                        ml-auto
                        h-1.5
                        w-1.5
                        rounded-full
                        bg-primary
                    "
                />
            )}
        </Link>
    );
}