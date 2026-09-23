"use client";

import {
    useCallback,
    useEffect,
    useState,
} from "react";

import { api } from "@/lib/api";

import type {
    PublicBarbershop,
} from "@/types/public";

export function usePublicBarbershop(
    slug: string,
) {
    const [
        barbershop,
        setBarbershop,
    ] = useState<PublicBarbershop | null>(
        null,
    );

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        error,
        setError,
    ] = useState(false);

    const loadBarbershop =
        useCallback(async () => {
            try {
                setError(false);

                const response =
                    await api.get<PublicBarbershop>(
                        `/public/barbershops/${slug}`,
                    );

                setBarbershop(
                    response.data,
                );
            } catch (error) {
                console.error(
                    "Erro ao carregar barbearia:",
                    error,
                );

                setError(true);
            } finally {
                setLoading(false);
            }
        }, [slug]);

    useEffect(() => {
        const timeout =
            window.setTimeout(() => {
                void loadBarbershop();
            }, 0);

        return () =>
            window.clearTimeout(
                timeout,
            );
    }, [loadBarbershop]);

    return {
        barbershop,
        loading,
        error,
        reload: loadBarbershop,
    };
}