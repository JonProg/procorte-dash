"use client";

import {
    useState,
} from "react";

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
    Scissors,
    Settings,
    Users,
    Wallet,
    X,
} from "lucide-react";

import {
    toast,
} from "sonner";

import {
    Button,
} from "@/components/ui/button";

import {
    api,
} from "@/lib/api";

import {
    useDashboardMenu,
} from "@/providers/dashboard-menu-context";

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
        {
            href: "/dashboard/settings",
            icon: (
                <Settings
                    size={17}
                />
            ),
            label: "Configurações",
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
            <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-neutral-900 bg-[#080808] md:flex md:flex-col">
                <SidebarContent
                    pathname={pathname}
                    navigation={navigation}
                    onLogout={
                        handleLogout
                    }
                    loggingOut={
                        loggingOut
                    }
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
                        onClick={
                            closeMobileMenu
                        }
                        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <aside className="relative z-10 flex h-full w-71.25 flex-col border-r border-neutral-800 bg-[#080808] shadow-2xl">
                        {/* Header */}
                        <div className="flex h-20 items-center justify-between border-b border-neutral-900 px-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-black">
                                    <Scissors
                                        size={
                                            18
                                        }
                                    />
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

                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={
                                    closeMobileMenu
                                }
                                className="h-10 w-10 rounded-xl text-neutral-500 hover:bg-neutral-900 hover:text-white"
                            >
                                <X
                                    size={
                                        20
                                    }
                                />
                            </Button>
                        </div>

                        {/* Navegação */}
                        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
                            {navigation.map(
                                (
                                    item,
                                ) => (
                                    <SidebarItem
                                        key={
                                            item.href
                                        }
                                        href={
                                            item.href
                                        }
                                        icon={
                                            item.icon
                                        }
                                        label={
                                            item.label
                                        }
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
                            onLogout={
                                handleLogout
                            }
                            loggingOut={
                                loggingOut
                            }
                        />
                    </aside>
                </div>
            )}
        </>
    );
}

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
            <div className="flex h-20 items-center gap-3 border-b border-neutral-900 px-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-black">
                    <Scissors
                        size={18}
                    />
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

            {/* Menu */}
            <nav className="flex-1 space-y-1 p-4">
                {navigation.map(
                    (item) => (
                        <SidebarItem
                            key={
                                item.href
                            }
                            href={
                                item.href
                            }
                            icon={
                                item.icon
                            }
                            label={
                                item.label
                            }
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
                onLogout={
                    onLogout
                }
                loggingOut={
                    loggingOut
                }
            />
        </>
    );
}

function SidebarFooter({
    onLogout,
    loggingOut,
}: {
    onLogout: () => void;
    loggingOut: boolean;
}) {
    return (
        <div className="border-t border-neutral-900 p-4">
            <div className="mb-3 rounded-xl border border-neutral-900 bg-neutral-950 p-3">
                <p className="text-sm font-semibold">
                    Barbearia
                </p>

                <p className="mt-1 text-xs text-neutral-500">
                    Plano profissional
                </p>
            </div>

            <Button
                type="button"
                variant="ghost"
                onClick={
                    onLogout
                }
                disabled={
                    loggingOut
                }
                className="
                    w-full
                    justify-start
                    gap-3
                    text-neutral-500
                    transition-colors

                    hover:bg-red-500
                    hover:text-white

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
                    <LogOut
                        size={17}
                    />
                )}

                {loggingOut
                    ? "Saindo..."
                    : "Sair"}
            </Button>
        </div>
    );
}

function isActive(
    pathname: string,
    href: string,
) {
    if (href === "/dashboard") {
        return pathname === href;
    }

    return pathname.startsWith(
        href,
    );
}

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
                flex
                w-full
                items-center
                gap-3
                rounded-xl
                px-3
                py-3
                text-sm
                transition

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