
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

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

const AuthContext = createContext<AuthContextData | undefined>(
    undefined,
);

interface AuthProviderProps {
    children: ReactNode;
}

function requiresAuthentication(pathname: string) {
    // Rotas que precisam conhecer o usuário autenticado.
    return (
        pathname === "/" ||
        pathname === "/setup" ||
        pathname === "/dashboard" ||
        pathname.startsWith("/dashboard/")
    );
}

export function AuthProvider({ children }: AuthProviderProps) {
    const pathname = usePathname();

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    async function refreshUser() {
        try {
            const response = await api.get<User>("/auth/me");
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
            // Não consulta /auth/me nas páginas públicas,
            // de login ou de cadastro.
            if (!requiresAuthentication(pathname)) {
                setUser(null);
                setLoading(false);
                return;
            }

            setLoading(true);

            try {
                const response = await api.get<User>("/auth/me");

                if (!cancelled) {
                    setUser(response.data);
                }
            } catch {
                if (!cancelled) {
                    setUser(null);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadUser();

        return () => {
            cancelled = true;
        };
    }, [pathname]);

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
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth deve ser usado dentro de AuthProvider",
        );
    }

    return context;
}

