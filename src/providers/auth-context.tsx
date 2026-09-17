"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
} from "react";

import { useRouter } from "next/navigation";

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
    createContext<AuthContextData | undefined>(
        undefined
    );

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

    const router = useRouter();

    const refreshUser = async () => {
        try {
            const response = await api.get(
                "/auth/me"
            );

            setUser(response.data);
        } catch {
            setUser(null);
            router.replace("/login");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let mounted = true;

        api.get("/auth/me")
            .then((response) => {
                if (!mounted) return;

                setUser(response.data);
            })
            .catch(() => {
                if (!mounted) return;

                setUser(null);
                router.replace("/login");
            })
            .finally(() => {
                if (!mounted) return;

                setLoading(false);
            });

        return () => {
            mounted = false;
        };
    }, [router]);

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
            "useAuth deve ser usado dentro de AuthProvider"
        );
    }

    return context;
}