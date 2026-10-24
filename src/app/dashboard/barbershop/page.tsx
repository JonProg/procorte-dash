"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { api } from "@/lib/api";
import { SettingsProfile } from "@/components/settings/settings-profile";

import type {
    BarbershopSettings,
} from "@/components/settings/settings-types";
import { DashboardPage } from "@/components/dashboard/dashboard-page";

export default function SettingsPage() {
    const [barbershop, setBarbershop] =
        useState<BarbershopSettings | null>(null);

    const [loading, setLoading] = useState(true);

    const loadBarbershop = useCallback(async () => {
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
                    className="animate-spin text-primary"
                />
            </div>
        );
    }

    if (!barbershop) {
        return (
            <div className="flex min-h-[30vh] flex-col items-center justify-center gap-2 text-center">
                <p className="text-sm font-medium text-foreground">
                    Não foi possível carregar as configurações.
                </p>

                <p className="text-sm text-muted-foreground">
                    Verifique sua conexão e tente novamente.
                </p>
            </div>
        );
    }

    return (
        <DashboardPage>
            <div>
                <h1 className="text-xl font-bold md:text-2xl">
                    Configurações
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    Gerencie as informações e os horários da sua barbearia.
                </p>
            </div>

            <SettingsProfile
                key={[
                    barbershop.name,
                    barbershop.phone,
                    barbershop.address ?? "",
                    barbershop.description ?? "",
                    barbershop.instagramUrl ?? "",
                    barbershop.profileImageUrl ?? "",
                ].join("|")}
                barbershop={barbershop}
                onUpdated={loadBarbershop}
            />
        </DashboardPage>
    );
}