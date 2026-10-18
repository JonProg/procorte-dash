
"use client";

import { Wallet } from "lucide-react";

export function FinancePageHeader() {
    return (
        <header className="mb-5 border-b border-border pb-5 md:mb-6 md:pb-6">
            <div className="hidden items-center gap-3 md:flex">
                <div
                    className="
                        flex h-11 w-11 shrink-0
                        items-center justify-center
                        rounded-xl bg-primary/20
                        text-primary
                    "
                >
                    <Wallet size={22} />
                </div>

                <div className="min-w-0">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        Financeiro
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Acompanhe as receitas dos seus agendamentos.
                    </p>
                </div>
            </div>
        </header>
    );
}
