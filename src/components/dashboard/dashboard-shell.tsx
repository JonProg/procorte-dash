"use client";

import { DashboardSidebar } from "./sidebar";

import {
    MobileDashboardHeader,
} from "./mobile-dashboard-header";

import {
    MobileBottomNav,
} from "./mobile-bottom-nav";

import {
    DashboardMenuProvider,
} from "@/providers/dashboard-menu-context";

import {
    DashboardAppointmentProvider,
} from "@/providers/dashboard-appointment-context";

import {
    AuthProvider,
} from "@/providers/auth-context";

export function DashboardShell({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AuthProvider>
            <DashboardMenuProvider>
                <DashboardAppointmentProvider>
                <div className="min-h-screen bg-[#050505] text-white">
                    <DashboardSidebar />

                    <main className="min-h-screen md:pl-64">
                    <div className="mx-auto w-full max-w-7xl px-4 py-5 pb-28 md:px-8 md:py-8 md:pb-8">
                        <MobileDashboardHeader />

                        {children}
                    </div>
                    </main>

                    <MobileBottomNav />
                </div>
                </DashboardAppointmentProvider>
            </DashboardMenuProvider>
        </AuthProvider>
    );
}