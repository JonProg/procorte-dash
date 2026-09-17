"use client";

import axios, {
    AxiosError,
    AxiosRequestConfig,
} from "axios";

interface RetryConfig
    extends AxiosRequestConfig {
    _retry?: boolean;
}

export const api = axios.create({
    baseURL:
        process.env.NEXT_PUBLIC_API_URL ??
        "http://localhost:3001/api",

    withCredentials: true,
});

let isRefreshing = false;
let refreshPromise: Promise<void> | null = null;

api.interceptors.response.use(
    (response) => response,

    async (error: AxiosError) => {
        const original =
            error.config as RetryConfig | undefined;

        const status =
            error.response?.status;

        const url =
            original?.url ?? "";

        if (
            !original ||
            status !== 401 ||
            original._retry ||
            url.includes("/auth/login") ||
            url.includes("/auth/register") ||
            url.includes("/auth/refresh")
        ) {
            return Promise.reject(error);
        }

        original._retry = true;

        if (!isRefreshing) {
            isRefreshing = true;

            refreshPromise = api
                .post("/auth/refresh")
                .then(() => undefined)
                .finally(() => {
                    isRefreshing = false;
                    refreshPromise = null;
                });
        }

        try {
            await refreshPromise;

            return api(original);
        } catch {
            window.location.replace("/login");

            return Promise.reject(error);
        }
    },
);