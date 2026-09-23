"use client";

import {
    useEffect,
    useState,
} from "react";

import { api } from "@/lib/api";

import type {
    AvailabilityResponse,
} from "@/types/public";

interface UseBookingAvailabilityProps {
    slug: string;
    date: string;
    serviceIds: string[];
}

export function useBookingAvailability({
    slug,
    date,
    serviceIds,
}: UseBookingAvailabilityProps) {
    const [
        availability,
        setAvailability,
    ] = useState<AvailabilityResponse | null>(
        null,
    );

    const requestKey =
        `${date}|${serviceIds.join(",")}`;

    const [
        resolvedKey,
        setResolvedKey,
    ] = useState("");

    const [
        error,
        setError,
    ] = useState(false);

    const loading =
        requestKey !== resolvedKey;

    useEffect(() => {
        if (
            !date ||
            serviceIds.length === 0
        ) {
            return;
        }

        let cancelled = false;

        api.get<AvailabilityResponse>(
            `/public/barbershops/${slug}/availability`,
            {
                params: {
                    date,
                    serviceIds:
                        serviceIds.join(","),
                },
            },
        )
            .then((response) => {
                if (cancelled) {
                    return;
                }

                setAvailability(
                    response.data,
                );

                setError(false);
                setResolvedKey(
                    requestKey,
                );
            })
            .catch((err) => {
                if (cancelled) {
                    return;
                }

                console.error(
                    "Erro ao carregar disponibilidade:",
                    err,
                );

                setAvailability(null);
                setError(true);
                setResolvedKey(
                    requestKey,
                );
            });

        return () => {
            cancelled = true;
        };
    }, [
        slug,
        date,
        requestKey,
        serviceIds,
    ]);

    return {
        availability,
        loading,
        error,
    };
}