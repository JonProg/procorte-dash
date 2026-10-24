
"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { api } from "@/lib/api";
import { SettingsSchedule } from "@/components/settings/settings-schedule";

import type { BarbershopSettings } from "@/components/settings/settings-types";
import { DashboardPage } from "@/components/dashboard/dashboard-page";

export default function SchedulePage() {
    const [barbershop, setBarbershop] =
        useState<BarbershopSettings | null>(null);

    const [loading, setLoading] = useState(true);

    const loadBarbershop = useCallback(async () => {
        try {
            const response = await api.get<BarbershopSettings>(
                "/barbershops/profile",
            );

            setBarbershop(response.data);
        } catch (error) {
            console.error(error);
            toast.error("Não foi possível carregar os horários.");
        }
    }, []);

    useEffect(() => {
        async function load() {
            try {
                await loadBarbershop();
            } finally {
                setLoading(false);
            }
        }

        void load();
    }, [loadBarbershop]);

    if (loading) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <Loader2
                    size={22}
                    className="animate-spin text-primary"
                />
            </div>
        );
    }

    if (!barbershop) {
        return (
            <div className="flex min-h-[30vh] flex-col items-center justify-center gap-3 text-center">
                <p className="text-sm text-muted-foreground">
                    Não foi possível carregar a gestão de horários.
                </p>

                <button
                    type="button"
                    onClick={() => {
                        setLoading(true);
                        void loadBarbershop().finally(() =>
                            setLoading(false),
                        );
                    }}
                    className="text-sm font-medium text-primary hover:underline"
                >
                    Tentar novamente
                </button>
            </div>
        );
    }

    return (
        <DashboardPage>
            <SettingsSchedule
                key={[
                    barbershop.breakStart ?? "",
                    barbershop.breakEnd ?? "",
                    barbershop.timezone ?? "",
                    ...barbershop.workingDays.map(
                        (day) =>
                            `${day.dayOfWeek}-${day.openingTime}-${day.closingTime}-${day.active}`,
                    ),
                ].join("|")}
                workingDays={barbershop.workingDays}
                breakStart={barbershop.breakStart}
                breakEnd={barbershop.breakEnd}
                timezone={barbershop.timezone}
                onUpdated={loadBarbershop}
            />
        </DashboardPage>
    );
}
