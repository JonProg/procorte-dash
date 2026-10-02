import type { ReactNode } from "react";

import { AuthProvider } from "@/providers/auth-context";
import { DashboardAppointmentProvider } from "@/providers/dashboard-appointment-context";
import { DashboardMenuProvider } from "@/providers/dashboard-menu-context";

import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { MobileBottomNav } from "@/components/dashboard/mobile-bottom-nav";
import { MobileDashboardHeader } from "@/components/dashboard/mobile-dashboard-header";

export function DashboardShell({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <AuthProvider>
            <DashboardMenuProvider>
                <DashboardAppointmentProvider>
                <>
                    <div className="min-h-screen bg-[#050505] text-white">
                    <DashboardSidebar />
                    <main className="min-h-screen md:pl-64">
                        <div className="mx-auto w-full max-w-7xl px-4 py-5 pb-24 md:px-8 md:py-8 md:pb-8">
                            <MobileBottomNav />
                            <MobileDashboardHeader />
                            {children}
                        </div>
                    </main>
                    </div>
                </>
                </DashboardAppointmentProvider>
            </DashboardMenuProvider>
        </AuthProvider>
    );
    }