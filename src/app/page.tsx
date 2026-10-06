"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/providers/auth-context";

export default function Home() {
    const router = useRouter();

    const {
        user,
        loading,
    } = useAuth();

    useEffect(() => {
        if (loading) {
            return;
        }

        if (user) {
            router.replace("/dashboard");
        } else {
            router.replace("/login");
        }
    }, [loading, user, router]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#050505]">
            <div className="flex flex-col items-center gap-3">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-700 border-t-emerald-500" />

                <p className="text-sm text-neutral-500">
                    Carregando...
                </p>
            </div>
        </div>
    );
}