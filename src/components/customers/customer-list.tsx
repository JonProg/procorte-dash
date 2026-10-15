import {
    Pencil,
    UserRoundCheck,
    UserRoundX,
    Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Customer } from "@/components/customers/customer-types";

import {
    formatCreatedAt,
    formatPhone,
    getInitial,
} from "./customer-utils";

type CustomerListProps = {
    customers: Customer[];
    loading: boolean;
    onToggleCustomer: (customer: Customer) => void;
};

export function CustomerList({
    customers,
    loading,
    onToggleCustomer,
}: CustomerListProps) {
    if (loading) {
        return (
        <section>
            <div className="rounded-2xl border border-border bg-card px-6 py-14 text-center">
            <p className="text-sm text-muted-foreground">
                Carregando clientes...
            </p>
            </div>
        </section>
        );
    }

    if (customers.length === 0) {
        return (
        <section>
            <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
            <Users
                size={24}
                className="mx-auto text-muted-foreground"
            />

            <p className="mt-3 text-sm font-medium text-foreground">
                Nenhum cliente encontrado
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
                Tente alterar sua busca ou filtro.
            </p>
            </div>
        </section>
        );
    }

    return (
        <section>
        <div className="space-y-3">
            {customers.map((customer) => (
            <article
                key={customer.id}
                className="
                rounded-2xl
                border
                border-border
                bg-card
                p-4
                transition-all
                duration-200
                hover:border-primary
                hover:bg-card-hover
                sm:p-5
                "
            >
                <div className="flex items-center gap-3 sm:gap-4">
                <div
                    className="
                    flex
                    h-11
                    w-11
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-primary/10
                    text-sm
                    font-semibold
                    text-primary
                    "
                >
                    {getInitial(customer.name)}
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate text-sm font-semibold text-foreground">
                        {customer.name}
                    </h2>

                    {!customer.active && (
                        <span
                        className="
                            rounded-full
                            border
                            border-destructive/30
                            bg-destructive/10
                            px-2
                            py-0.5
                            text-[10px]
                            font-medium
                            text-destructive
                        "
                        >
                        Inativo
                        </span>
                    )}
                    </div>

                    <div
                    className="
                        mt-1
                        flex
                        flex-wrap
                        items-center
                        gap-x-3
                        gap-y-1
                        text-xs
                        text-muted-foreground
                    "
                    >
                    <span>{formatPhone(customer.phone)}</span>

                    <span className="text-border">•</span>

                    <span>
                        Cliente desde{" "}
                        {formatCreatedAt(customer.createdAt)}
                    </span>
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                    <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="
                        h-9
                        w-9
                        text-muted-foreground
                        transition-colors
                        hover:bg-card-hover
                        hover:text-primary
                    "
                    title="Editar cliente"
                    >
                    <Pencil size={17} />
                    </Button>

                    <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => onToggleCustomer(customer)}
                    className="
                        h-9
                        w-9
                        text-muted-foreground
                        transition-colors
                        hover:bg-card-hover
                        hover:text-foreground
                    "
                    title={
                        customer.active
                        ? "Inativar cliente"
                        : "Reativar cliente"
                    }
                    >
                    {customer.active ? (
                        <UserRoundX size={17} />
                    ) : (
                        <UserRoundCheck size={17} />
                    )}
                    </Button>
                </div>
                </div>
            </article>
            ))}
        </div>
        </section>
    );
}