"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import { api } from "@/lib/api";

import { FinancePageHeader } from "@/components/finance/finance-page-header";
import { FinanceMetrics } from "@/components/finance/finance-metrics";
import { FinanceRevenueChart } from "@/components/finance/finance-revenue-chart";
import { FinanceAppointments } from "@/components/finance/finance-appointments";
import { FinanceSkeleton } from "@/components/finance/finance-skeleton";
import type { FinanceSummary } from "@/components/finance/finance-types";

import { DashboardPage } from "@/components/dashboard/dashboard-page";

export default function FinancePage() {
    const {
        data: summary,
        isPending,
        isError,
    } = useQuery({
        queryKey: ["finance-summary"],
        queryFn: async () => {
        const response = await api.get<FinanceSummary>(
            "/finance/summary",
        );

        return response.data;
        },
    });

    useEffect(() => {
        if (isError) {
        toast.error("Não foi possível carregar o financeiro.", {
            description: "Tente novamente em alguns instantes.",
        });
        }
    }, [isError]);

    return (
        <DashboardPage>
        <FinancePageHeader />

        {isPending ? (
            <FinanceSkeleton />
        ) : isError || !summary ? (
            <div className="rounded-2xl border border-border bg-card p-6 text-sm text-muted-foreground">
            Não foi possível carregar os dados financeiros.
            Tente novamente em alguns instantes.
            </div>
        ) : (
            <>
            <FinanceMetrics metrics={summary.metrics} />

            <FinanceRevenueChart
                data={summary.dailyRevenue.map((item) => {
                const [year, month, day] = item.date
                    .split("-")
                    .map(Number);

                return {
                    date: new Date(year, month - 1, day),
                    revenue: item.revenue,
                };
                })}
            />

            <FinanceAppointments
                appointments={summary.recentAppointments}
            />
            </>
        )}
        </DashboardPage>
    );
}