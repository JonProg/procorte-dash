"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { api } from "@/lib/api";

import { SettingsProfile } from "@/components/settings/settings-profile";
import { SettingsSchedule } from "@/components/settings/settings-schedule";

import type {
    BarbershopSettings,
} from "@/components/settings/settings-types";

export default function SettingsPage() {
    const [barbershop, setBarbershop] =
        useState<BarbershopSettings | null>(
            null,
        );

    const [loading, setLoading] =
        useState(true);

    const loadBarbershop =
        useCallback(async () => {
            try {
                const response =
                    await api.get<BarbershopSettings>(
                        "/barbershops/profile",
                    );

                setBarbershop(response.data);
            } catch (error) {
                console.error(error);

                toast.error(
                    "Não foi possível carregar as configurações.",
                );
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
                    className="animate-spin text-emerald-400"
                />
            </div>
        );
    }

    if (!barbershop) {
        return null;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-xl font-bold text-white md:text-2xl">
                    Configurações
                </h1>

                <p className="mt-1 text-xs text-neutral-500 md:text-sm">
                    Gerencie as informações e horários da sua barbearia.
                </p>
            </div>

            <SettingsProfile
                key={[
                    barbershop.name,
                    barbershop.phone,
                    barbershop.address ?? "",
                    barbershop.profileImageUrl ?? "",
                ].join("|")}
                barbershop={barbershop}
                onUpdated={loadBarbershop}
            />

            <SettingsSchedule
                key={[
                    barbershop.breakStart ?? "",
                    barbershop.breakEnd ?? "",
                    ...barbershop.workingDays.map(
                        (day) =>
                            `${day.dayOfWeek}-${day.openingTime}-${day.closingTime}-${day.active}`,
                    ),
                ].join("|")}
                workingDays={barbershop.workingDays}
                breakStart={barbershop.breakStart}
                breakEnd={barbershop.breakEnd}
                onUpdated={loadBarbershop}
            />
        </div>
    );
}