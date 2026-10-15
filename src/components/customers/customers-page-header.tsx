import { Plus, Users } from "lucide-react";

import { Button } from "@/components/ui/button";

type CustomersPageHeaderProps = {
    onNewCustomer: () => void;
};

export function CustomersPageHeader({
    onNewCustomer,
}: CustomersPageHeaderProps) {
    return (
        <header
        className="
            flex
            flex-col
            gap-4
            border-b
            border-border
            pb-6
            sm:flex-row
            sm:items-center
            sm:justify-between
        "
        >
        <div className="flex items-center gap-3">
            <div
            className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-primary/20
                text-primary
            "
            >
            <Users size={21} />
            </div>

            <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Clientes
            </h1>

            <p className="text-[13px] text-muted-foreground">
                Gerencie sua carteira de clientes.
            </p>
            </div>
        </div>

        <Button
            type="button"
            onClick={onNewCustomer}
            className="
            h-11
            w-full
            gap-2
            rounded-xl
            bg-primary
            px-5
            text-sm
            font-medium
            text-primary-foreground
            transition-colors
            hover:bg-primary-hover
            sm:w-auto
            "
        >
            <Plus size={17} />
            Novo Cliente
        </Button>
        </header>
    );
}