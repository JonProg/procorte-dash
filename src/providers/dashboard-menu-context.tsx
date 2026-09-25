"use client";

import {
    createContext,
    useContext,
    useState,
} from "react";

interface DashboardMenuContextValue {
    mobileMenuOpen: boolean;
    openMobileMenu: () => void;
    closeMobileMenu: () => void;
    toggleMobileMenu: () => void;
}

const DashboardMenuContext =
    createContext<
        DashboardMenuContextValue | undefined
    >(undefined);

export function DashboardMenuProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [
        mobileMenuOpen,
        setMobileMenuOpen,
    ] = useState(false);

    function openMobileMenu() {
        setMobileMenuOpen(true);
    }

    function closeMobileMenu() {
        setMobileMenuOpen(false);
    }

    function toggleMobileMenu() {
        setMobileMenuOpen(
            (current) => !current,
        );
    }

    return (
        <DashboardMenuContext.Provider
            value={{
                mobileMenuOpen,
                openMobileMenu,
                closeMobileMenu,
                toggleMobileMenu,
            }}
        >
            {children}
        </DashboardMenuContext.Provider>
    );
}

export function useDashboardMenu() {
    const context =
        useContext(
            DashboardMenuContext,
        );

    if (!context) {
        throw new Error(
            "useDashboardMenu deve ser usado dentro de DashboardMenuProvider.",
        );
    }

    return context;
}