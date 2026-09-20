"use client";

import {
    useCallback,
    useEffect,
    useState,
} from "react";

import { api } from "@/lib/api";

import type { Service } from "./service-types";

interface ApiService {
    id: string;
    name: string;
    description: string | null;
    durationMinutes: number;
    price: string;
    active: boolean;
    imageUrl: string | null;
}

function normalizeService(
    service: ApiService,
    ): Service {
    return {
        id: service.id,
        name: service.name,
        description:
        service.description,
        durationMinutes:
        service.durationMinutes,
        price: Number(service.price),
        active: service.active,
        imageUrl:
        service.imageUrl,
    };
}

export function useServices() {
    const [services, setServices] =
        useState<Service[]>([]);

    const [loading, setLoading] =
        useState(true);

    const loadServices =
        useCallback(async () => {
        try {
            const response =
            await api.get<ApiService[]>(
                "/services",
            );

            setServices(
            response.data.map(
                normalizeService,
            ),
            );
        } catch (error) {
            console.error(
            "Erro ao carregar serviços:",
            error,
            );
        } finally {
            setLoading(false);
        }
        }, []);

    useEffect(() => {
        const timeout =
        window.setTimeout(() => {
            void loadServices();
        }, 0);

        return () =>
        window.clearTimeout(timeout);
    }, [loadServices]);

    const createService =
        useCallback(
        async (
            formData: FormData,
        ) => {
            const response =
            await api.post<ApiService>(
                "/services",
                formData,
            );

            const service =
            normalizeService(
                response.data,
            );

            setServices((current) => [
            service,
            ...current,
            ]);

            return service;
        },
        [],
        );

    const updateService =
        useCallback(
        async (
            id: string,
            formData: FormData,
        ) => {
            const response =
            await api.patch<ApiService>(
                `/services/${id}`,
                formData,
            );

            const updated =
            normalizeService(
                response.data,
            );

            setServices((current) =>
            current.map((service) =>
                service.id === id
                ? updated
                : service,
            ),
            );

            return updated;
        },
        [],
        );

    const deleteService =
        useCallback(
        async (id: string) => {
            await api.delete(
            `/services/${id}`,
            );

            setServices((current) =>
            current.filter(
                (service) =>
                service.id !== id,
            ),
            );
        },
        [],
        );

    return {
        services,
        loading,
        createService,
        updateService,
        deleteService,
        reload: loadServices,
    };
}