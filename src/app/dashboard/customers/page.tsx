"use client";

import {
    Pencil,
    Plus,
    Search,
    UserRoundCheck,
    UserRoundX,
    Users,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";

import { toast } from "sonner";

import { api } from "@/lib/api";

import { Button } from "@/components/ui/button";

import type {
    Customer,
} from "@/components/customers/customer-types";

import {
    NewCustomerDialog,
} from "@/components/customers/new-customer-dialog";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

function formatPhone(phone: string) {
    const digits = phone.replace(/\D/g, "");

    if (digits.length === 11) {
        return `(${digits.slice(0, 2)}) ${digits.slice(
            2,
            7,
        )}-${digits.slice(7)}`;
    }

    if (digits.length === 10) {
        return `(${digits.slice(0, 2)}) ${digits.slice(
            2,
            6,
        )}-${digits.slice(6)}`;
    }

    return phone;
}

function formatCreatedAt(createdAt: string) {
    const created = new Date(createdAt);
    const now = new Date();

    const diffMs =
        now.getTime() - created.getTime();

    const diffDays = Math.floor(
        diffMs / (1000 * 60 * 60 * 24),
    );

    if (diffDays <= 0) {
        return "hoje";
    }

    if (diffDays === 1) {
        return "há 1 dia";
    }

    if (diffDays < 30) {
        return `há ${diffDays} dias`;
    }

    const months = Math.floor(
        diffDays / 30,
    );

    if (months === 1) {
        return "há 1 mês";
    }

    return `há ${months} meses`;
}

function isNewCustomer(createdAt: string) {
    const created = new Date(createdAt);
    const now = new Date();

    const diffDays =
        (now.getTime() - created.getTime()) /
        (1000 * 60 * 60 * 24);

    return diffDays <= 30;
}

function getInitial(name: string) {
    return name
        .trim()
        .charAt(0)
        .toUpperCase();
}

export default function CustomersPage() {
    const [customers, setCustomers] =
        useState<Customer[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [
        newCustomerOpen,
        setNewCustomerOpen,
    ] = useState(false);

    const [search, setSearch] =
        useState("");

    const [filter, setFilter] =
        useState<"ALL" | "ACTIVE" | "INACTIVE">(
            "ALL",
        );

    const [deleteCustomer, setDeleteCustomer] =
        useState<Customer | null>(null);

    const [deleting, setDeleting] =
        useState(false);

    async function handleToggleCustomer(
        customer: Customer,
    ) {
        try {
            const active =
                !customer.active;

            const response =
                await api.patch<Customer>(
                    `/customers/${customer.id}/status`,
                    {
                        active,
                    },
                );

            setCustomers(
                (current) =>
                    current.map(
                        (item) =>
                            item.id ===
                            customer.id
                                ? response.data
                                : item,
                    ),
            );

            toast.success(
                active
                    ? "Cliente reativado"
                    : "Cliente inativado",
            );
        } catch (error) {
            console.error(
                "Erro ao alterar status do cliente:",
                error,
            );

            toast.error(
                "Não foi possível alterar o status do cliente.",
            );
        }
    }

    async function loadCustomers() {
        try {
            setLoading(true);

            const response =
                await api.get<Customer[]>(
                    "/customers",
                );

            setCustomers(response.data);
        } catch (error) {
            console.error(
                "Erro ao carregar clientes:",
                error,
            );

            toast.error(
                "Não foi possível carregar os clientes.",
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const timeout = window.setTimeout(() => {
            void loadCustomers();
        }, 0);

        return () => {
            window.clearTimeout(timeout);
        };
    }, []);

    const filteredCustomers =
        useMemo(() => {
            const term = search
                .trim()
                .toLowerCase();

            return customers
                .filter((customer) => {
                    const matchesSearch =
                        !term ||
                        customer.name
                            .toLowerCase()
                            .includes(term) ||
                        customer.phone.includes(term);

                    const matchesFilter =
                        filter === "ALL" ||
                        (filter === "ACTIVE" &&
                            customer.active) ||
                        (filter === "INACTIVE" &&
                            !customer.active);

                    return (
                        matchesSearch &&
                        matchesFilter
                    );
                })
                .sort(
                    (a, b) =>
                        new Date(
                            b.createdAt,
                        ).getTime() -
                        new Date(
                            a.createdAt,
                        ).getTime(),
                );
        }, [
            customers,
            search,
            filter,
        ]);

    async function handleDelete() {
        if (!deleteCustomer || deleting) {
            return;
        }

        try {
            setDeleting(true);

            await api.delete(
                `/customers/${deleteCustomer.id}`,
            );

            setCustomers((current) =>
                current.filter(
                    (customer) =>
                        customer.id !==
                        deleteCustomer.id,
                ),
            );

            toast.success(
                "Cliente removido.",
            );

            setDeleteCustomer(null);
        } catch (error) {
            console.error(
                "Erro ao excluir cliente:",
                error,
            );

            toast.error(
                "Não foi possível excluir o cliente.",
            );
        } finally {
            setDeleting(false);
        }
    }

    const newCustomers =
        customers.filter((customer) =>
            isNewCustomer(
                customer.createdAt,
            ),
        ).length;

    const activeCustomers =
        customers.filter(
            (customer) => customer.active,
        ).length;

    const inactiveCustomers =
        customers.filter(
            (customer) => !customer.active,
        ).length;

    return (
        <div className="space-y-6">
            {/* ================================================= */}
            {/* HEADER */}
            {/* ================================================= */}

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
                        <h1
                            className="
                                text-2xl
                                font-semibold
                                tracking-tight
                                text-foreground
                            "
                        >
                            Clientes
                        </h1>

                        <p className="text-[13px] text-muted-foreground">
                            Gerencie sua carteira de clientes.
                        </p>
                    </div>
                </div>

                <Button
                    type="button"
                    onClick={() =>
                        setNewCustomerOpen(true)
                    }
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

            <NewCustomerDialog
                open={newCustomerOpen}
                onOpenChange={
                    setNewCustomerOpen
                }
                onCreated={(customer) => {
                    setCustomers(
                        (current) => [
                            customer,
                            ...current,
                        ],
                    );
                }}
            />

            {/* ================================================= */}
            {/* RESUMO */}
            {/* ================================================= */}

            <section
                className="
                    grid
                    grid-cols-2
                    gap-3
                    lg:grid-cols-4
                "
            >
                <div
                    className="
                        group
                        rounded-2xl
                        border
                        border-border
                        bg-card
                        p-5
                        transition-all
                        duration-200
                        hover:border-primary
                        hover:bg-card-hover
                    "
                >
                    <div className="flex items-start justify-between">
                        <p className="text-xs text-muted-foreground">
                            Total de clientes
                        </p>

                        <Users
                            size={17}
                            className="
                                text-muted-foreground
                                transition-colors
                                group-hover:text-primary
                            "
                        />
                    </div>

                    <p
                        className="
                            mt-3
                            text-2xl
                            font-bold
                            tracking-tight
                            text-foreground
                        "
                    >
                        {customers.length}
                    </p>
                </div>

                <div
                    className="
                        group
                        rounded-2xl
                        border
                        border-border
                        bg-card
                        p-5
                        transition-all
                        duration-200
                        hover:border-primary
                        hover:bg-card-hover
                    "
                >
                    <div className="flex items-start justify-between">
                        <p className="text-xs text-muted-foreground">
                            Novos
                        </p>

                        <UserRoundCheck
                            size={17}
                            className="
                                text-success
                            "
                        />
                    </div>

                    <p
                        className="
                            mt-3
                            text-2xl
                            font-bold
                            tracking-tight
                            text-success
                        "
                    >
                        {newCustomers}
                    </p>
                </div>

                <div
                    className="
                        group
                        rounded-2xl
                        border
                        border-border
                        bg-card
                        p-5
                        transition-all
                        duration-200
                        hover:border-primary
                        hover:bg-card-hover
                    "
                >
                    <div className="flex items-start justify-between">
                        <p className="text-xs text-muted-foreground">
                            Ativos
                        </p>

                        <UserRoundCheck
                            size={17}
                            className="
                                text-primary
                            "
                        />
                    </div>

                    <p
                        className="
                            mt-3
                            text-2xl
                            font-bold
                            tracking-tight
                            text-foreground
                        "
                    >
                        {activeCustomers}
                    </p>
                </div>

                <div
                    className="
                        group
                        rounded-2xl
                        border
                        border-border
                        bg-card
                        p-5
                        transition-all
                        duration-200
                        hover:border-primary
                        hover:bg-card-hover
                    "
                >
                    <div className="flex items-start justify-between">
                        <p className="text-xs text-muted-foreground">
                            Inativos
                        </p>

                        <UserRoundX
                            size={17}
                            className="
                                text-muted-foreground
                            "
                        />
                    </div>

                    <p
                        className="
                            mt-3
                            text-2xl
                            font-bold
                            tracking-tight
                            text-foreground
                        "
                    >
                        {inactiveCustomers}
                    </p>
                </div>
            </section>

            {/* ================================================= */}
            {/* BUSCA + FILTROS */}
            {/* ================================================= */}

            <section className="space-y-3">
                <div
                    className="
                        flex
                        h-12
                        items-center
                        gap-3
                        rounded-2xl
                        border
                        border-border
                        bg-card
                        px-4
                        transition-colors
                        focus-within:border-primary
                    "
                >
                    <Search
                        size={18}
                        className="
                            shrink-0
                            text-muted-foreground
                        "
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(event) =>
                            setSearch(
                                event.target.value,
                            )
                        }
                        placeholder="Buscar por nome ou telefone..."
                        className="
                            h-full
                            min-w-0
                            flex-1
                            bg-transparent
                            text-sm
                            text-foreground
                            outline-none
                            placeholder:text-muted-foreground
                        "
                    />
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1">
                    <button
                        type="button"
                        onClick={() =>
                            setFilter("ALL")
                        }
                        className={`
                            shrink-0
                            rounded-full
                            border
                            px-4
                            py-2
                            text-xs
                            font-medium
                            transition-all
                            duration-200
                            ${
                                filter === "ALL"
                                    ? `
                                        border-primary
                                        bg-primary
                                        text-primary-foreground
                                    `
                                    : `
                                        border-border
                                        bg-card
                                        text-muted-foreground
                                        hover:border-primary
                                        hover:bg-card-hover
                                        hover:text-foreground
                                    `
                            }
                        `}
                    >
                        Todos

                        <span className="ml-2 opacity-70">
                            {customers.length}
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() =>
                            setFilter("ACTIVE")
                        }
                        className={`
                            shrink-0
                            rounded-full
                            border
                            px-4
                            py-2
                            text-xs
                            font-medium
                            transition-all
                            duration-200
                            ${
                                filter === "ACTIVE"
                                    ? `
                                        border-primary
                                        bg-primary
                                        text-primary-foreground
                                    `
                                    : `
                                        border-border
                                        bg-card
                                        text-muted-foreground
                                        hover:border-primary
                                        hover:bg-card-hover
                                        hover:text-foreground
                                    `
                            }
                        `}
                    >
                        Ativos

                        <span className="ml-2 opacity-70">
                            {activeCustomers}
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() =>
                            setFilter("INACTIVE")
                        }
                        className={`
                            shrink-0
                            rounded-full
                            border
                            px-4
                            py-2
                            text-xs
                            font-medium
                            transition-all
                            duration-200
                            ${
                                filter === "INACTIVE"
                                    ? `
                                        border-primary
                                        bg-primary
                                        text-primary-foreground
                                    `
                                    : `
                                        border-border
                                        bg-card
                                        text-muted-foreground
                                        hover:border-primary
                                        hover:bg-card-hover
                                        hover:text-foreground
                                    `
                            }
                        `}
                    >
                        Inativos

                        <span className="ml-2 opacity-70">
                            {inactiveCustomers}
                        </span>
                    </button>
                </div>
            </section>

            {/* ================================================= */}
            {/* LISTA */}
            {/* ================================================= */}

            <section>
                {loading ? (
                    <div
                        className="
                            rounded-2xl
                            border
                            border-border
                            bg-card
                            px-6
                            py-14
                            text-center
                        "
                    >
                        <p className="text-sm text-muted-foreground">
                            Carregando clientes...
                        </p>
                    </div>
                ) : filteredCustomers.length === 0 ? (
                    <div
                        className="
                            rounded-2xl
                            border
                            border-dashed
                            border-border
                            bg-card
                            px-6
                            py-14
                            text-center
                        "
                    >
                        <Users
                            size={24}
                            className="
                                mx-auto
                                text-muted-foreground
                            "
                        />

                        <p
                            className="
                                mt-3
                                text-sm
                                font-medium
                                text-foreground
                            "
                        >
                            Nenhum cliente encontrado
                        </p>

                        <p
                            className="
                                mt-1
                                text-xs
                                text-muted-foreground
                            "
                        >
                            Tente alterar sua busca ou filtro.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filteredCustomers.map(
                            (customer) => {
                                return (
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

                                            {/* Avatar */}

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
                                                {getInitial(
                                                    customer.name,
                                                )}
                                            </div>

                                            {/* Dados */}

                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h2
                                                        className="
                                                            truncate
                                                            text-sm
                                                            font-semibold
                                                            text-foreground
                                                        "
                                                    >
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
                                                    <span>
                                                        {formatPhone(
                                                            customer.phone,
                                                        )}
                                                    </span>

                                                    <span className="text-border">
                                                        •
                                                    </span>

                                                    <span>
                                                        Cliente desde{" "}
                                                        {formatCreatedAt(
                                                            customer.createdAt,
                                                        )}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Ações */}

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
                                                    <Pencil
                                                        size={17}
                                                    />
                                                </Button>

                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() =>
                                                        handleToggleCustomer(
                                                            customer,
                                                        )
                                                    }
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
                                                        <UserRoundX
                                                            size={17}
                                                        />
                                                    ) : (
                                                        <UserRoundCheck
                                                            size={17}
                                                        />
                                                    )}
                                                </Button>
                                            </div>
                                        </div>
                                    </article>
                                );
                            },
                        )}
                    </div>
                )}
            </section>

            {/* ================================================= */}
            {/* PAGINAÇÃO FUTURA */}
            {/* ================================================= */}

            {!loading &&
                filteredCustomers.length > 0 && (
                    <div
                        className="
                            flex
                            items-center
                            justify-between
                            border-t
                            border-border
                            pt-5
                        "
                    >
                        <p className="text-xs text-muted-foreground">
                            Mostrando{" "}
                            {filteredCustomers.length} de{" "}
                            {customers.length}
                        </p>

                        <p className="text-xs text-muted-foreground">
                            Página 1
                        </p>
                    </div>
                )}

            {/* ================================================= */}
            {/* EXCLUIR */}
            {/* ================================================= */}

            <Dialog
                open={Boolean(deleteCustomer)}
                onOpenChange={(open) => {
                    if (!open && !deleting) {
                        setDeleteCustomer(null);
                    }
                }}
            >
                <DialogContent
                    className="
                        w-[calc(100%-2rem)]
                        max-w-md
                        border-border
                        bg-card
                        text-foreground
                    "
                >
                    <DialogHeader>
                        <DialogTitle>
                            Excluir cliente?
                        </DialogTitle>

                        <DialogDescription className="text-muted-foreground">
                            O cliente{" "}
                            <span className="font-medium text-foreground">
                                {deleteCustomer?.name}
                            </span>{" "}
                            será removido da sua carteira.
                        </DialogDescription>
                    </DialogHeader>

                    <DialogFooter className="gap-2">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() =>
                                setDeleteCustomer(null)
                            }
                            disabled={deleting}
                            className="
                                text-muted-foreground
                                hover:bg-card-hover
                                hover:text-foreground
                            "
                        >
                            Cancelar
                        </Button>

                        <Button
                            type="button"
                            onClick={handleDelete}
                            disabled={deleting}
                            className="
                                bg-destructive
                                text-white
                                hover:bg-destructive/90
                            "
                        >
                            {deleting
                                ? "Excluindo..."
                                : "Excluir cliente"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}