"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import { api } from "@/lib/api";

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    active: boolean;
}

interface AuthContextData {
    user: User | null;
    loading: boolean;
    refreshUser: () => Promise<void>;
}

const AuthContext =
    createContext<
        AuthContextData | undefined
    >(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({
    children,
}: AuthProviderProps) {
    const [user, setUser] =
        useState<User | null>(null);

    const [loading, setLoading] =
        useState(true);

    async function refreshUser() {
        try {
            const response =
                await api.get<User>(
                    "/auth/me",
                );

            setUser(response.data);
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        let cancelled = false;

        async function loadUser() {
            try {
                const response =
                    await api.get<User>(
                        "/auth/me",
                    );

                if (cancelled) {
                    return;
                }

                setUser(response.data);
            } catch {
                if (cancelled) {
                    return;
                }

                setUser(null);
            } finally {
                if (cancelled) {
                    return;
                }

                setLoading(false);
            }
        }

        void loadUser();

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                refreshUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context =
        useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth deve ser usado dentro de AuthProvider",
        );
    }

    return context;
}