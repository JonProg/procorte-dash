
"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type CustomersPageHeaderProps = {
    onNewCustomer: () => void;
};

export function CustomersPageHeader({
    onNewCustomer,
}: CustomersPageHeaderProps) {
    return (
        <header className="mb-5 border-b border-border pb-5 md:mb-6 md:pb-6">
            <div className="flex justify-end">
                <Button
                    type="button"
                    onClick={onNewCustomer}
                    className="
                        h-10 w-full gap-2 rounded-xl
                        bg-primary px-5 text-sm font-semibold
                        text-primary-foreground transition-colors
                        hover:bg-primary-hover
                        sm:w-auto
                    "
                >
                    <Plus size={17} />
                    Novo Cliente
                </Button>
            </div>
            <div className="min-w-0">
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                    Clientes
                </h1>

                <p className="text-sm text-muted-foreground">
                    Gerencie seus clientes.
                </p>
            </div>
        </header>
    );
}
