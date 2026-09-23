import type { ReactNode } from "react";

import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { AuthProvider } from "@/providers/auth-context";

interface DashboardLayoutProps {
    children: ReactNode;
}

export default function DashboardLayout({
    children,
}: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-[#050505] text-white">
            <DashboardSidebar />

            <main className="min-h-screen md:pl-64">
                <div className="mx-auto w-full max-w-7xl px-4 py-5 pb-28 md:px-8 md:py-8 md:pb-8">
                    <AuthProvider>
                        {children}
                    </AuthProvider>
                </div>
            </main>
        </div>
    );
}

