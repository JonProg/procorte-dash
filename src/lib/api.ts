"use client";

import axios, {
    AxiosError,
    AxiosRequestConfig,
} from "axios";

interface RetryConfig extends AxiosRequestConfig {
    _retry?: boolean;
}

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    withCredentials: true,
});

let isRefreshing = false;
let refreshPromise: Promise<void> | null = null;

api.interceptors.response.use(
    (response) => response,

    async (error: AxiosError) => {
        const original = error.config as RetryConfig | undefined;
        const status = error.response?.status;
        const url = original?.url ?? "";

        if (!original || status !== 401) {
            return Promise.reject(error);
        }

        /**
         * Essas rotas não devem disparar refresh.
         *
         * /auth/me:
         * Apenas verifica se existe uma sessão válida.
         *
         * /auth/login:
         * Login inválido não deve tentar refresh.
         *
         * /auth/register:
         * Cadastro inválido não deve tentar refresh.
         *
         * /auth/refresh:
         * Evita refresh dentro do próprio refresh.
         */
        const isAuthRoute =
            url.includes("/auth/me") ||
            url.includes("/auth/login") ||
            url.includes("/auth/register") ||
            url.includes("/auth/refresh");

        if (isAuthRoute || original._retry) {
            return Promise.reject(error);
        }

        original._retry = true;

        try {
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

            await refreshPromise;

            return api(original);
        } catch (refreshError) {
            if (
                typeof window !== "undefined" &&
                window.location.pathname !== "/login"
            ) {
                window.location.replace("/login");
            }

            return Promise.reject(refreshError);
        }
    },
);