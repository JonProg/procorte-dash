
import type { ReactNode } from "react";

type DashboardPageProps = {
    children: ReactNode;
    className?: string;
};

export function DashboardPage({
    children,
    className = "",
}: DashboardPageProps) {
    return (
        <div className={`mx-auto w-full max-w-5xl space-y-6 p-3 md:p-4 ${className}`}>
        {children}
        </div>
    );
}
