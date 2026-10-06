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
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    withCredentials: true,
    timeout: 15000,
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

        /**
         * Só tenta refresh em 401.
         */
        if (
            !original ||
            status !== 401
        ) {
            return Promise.reject(error);
        }

        /**
         * Essas rotas nunca devem
         * iniciar o processo de refresh.
         *
         * IMPORTANTE:
         * /auth/me NÃO está aqui.
         *
         * Se o access token expirou no /auth/me,
         * ele precisa conseguir chamar /auth/refresh.
         */
        const isAuthRoute =
            url.includes("/auth/login") ||
            url.includes("/auth/register") ||
            url.includes("/auth/refresh");

        if (
            isAuthRoute ||
            original._retry
        ) {
            return Promise.reject(error);
        }

        original._retry = true;

        try {
            /**
             * Se outro request já estiver
             * fazendo refresh, esperamos ele.
             *
             * Exemplo:
             *
             * /auth/me       ─┐
             * /appointments  ├──> 401
             * /services      ─┘
             *
             * Apenas UM chama /refresh.
             */
            if (!isRefreshing) {
                isRefreshing = true;

                refreshPromise =
                    api
                        .post(
                            "/auth/refresh",
                        )
                        .then(() => {
                            return undefined;
                        })
                        .finally(() => {
                            isRefreshing = false;
                            refreshPromise = null;
                        });
            }

            await refreshPromise;

            /**
             * O cookie access_token
             * já foi atualizado pelo backend.
             *
             * Repetimos a requisição original.
             */
            return api(original);
        } catch (refreshError) {
            /**
             * Refresh token também expirou
             * ou não existe mais.
             *
             * Nesse caso a sessão realmente acabou.
             */
            if (
                typeof window !==
                    "undefined" &&
                window.location.pathname !==
                    "/login"
            ) {
                window.location.replace(
                    "/login",
                );
            }

            return Promise.reject(
                refreshError,
            );
        }
    },
);