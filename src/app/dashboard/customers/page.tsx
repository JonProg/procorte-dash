"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { api } from "@/lib/api";

import type { Customer } from "@/components/customers/customer-types";
import { NewCustomerDialog } from "@/components/customers/new-customer-dialog";

import {
    CustomerFilters,
    type CustomerFilter,
} from "@/components/customers/customer-filters";

import { CustomerList } from "@/components/customers/customer-list";
import { CustomerStats } from "@/components/customers/customer-stats";
import { CustomersPageHeader } from "@/components/customers/customers-page-header";
import { DeleteCustomerDialog } from "@/components/customers/delete-customer-dialog";

import { isNewCustomer } from "@/components/customers/customer-utils";
import { DashboardPage } from "@/components/dashboard/dashboard-page";

export default function CustomersPage() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);

    const [newCustomerOpen, setNewCustomerOpen] = useState(false);

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<CustomerFilter>("ALL");

    const [deleteCustomer, setDeleteCustomer] =
        useState<Customer | null>(null);

    const [deleting, setDeleting] = useState(false);

    async function loadCustomers() {
        try {
        setLoading(true);

        const response = await api.get<Customer[]>("/customers");

        setCustomers(response.data);
        } catch (error) {
        console.error("Erro ao carregar clientes:", error);

        toast.error("Não foi possível carregar os clientes.");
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

    async function handleToggleCustomer(customer: Customer) {
        try {
        const active = !customer.active;

        const response = await api.patch<Customer>(
            `/customers/${customer.id}/status`,
            { active },
        );

        setCustomers((current) =>
            current.map((item) =>
            item.id === customer.id ? response.data : item,
            ),
        );

        toast.success(
            active ? "Cliente reativado" : "Cliente inativado",
        );
        } catch (error) {
        console.error("Erro ao alterar status do cliente:", error);

        toast.error(
            "Não foi possível alterar o status do cliente.",
        );
        }
    }

    const filteredCustomers = useMemo(() => {
        const term = search.trim().toLowerCase();

        return customers
        .filter((customer) => {
            const matchesSearch =
            !term ||
            customer.name.toLowerCase().includes(term) ||
            customer.phone.includes(term);

            const matchesFilter =
            filter === "ALL" ||
            (filter === "ACTIVE" && customer.active) ||
            (filter === "INACTIVE" && !customer.active);

            return matchesSearch && matchesFilter;
        })
        .sort(
            (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime(),
        );
    }, [customers, search, filter]);

    async function handleDelete() {
        if (!deleteCustomer || deleting) {
            return;
        }

        try {
            setDeleting(true);

            await api.delete(`/customers/${deleteCustomer.id}`);

            setCustomers((current) =>
                current.filter(
                (customer) => customer.id !== deleteCustomer.id,
                ),
            );

            toast.success("Cliente removido.");
            setDeleteCustomer(null);
        } catch (error) {
            console.error("Erro ao excluir cliente:", error);
            toast.error("Não foi possível excluir o cliente.");
        } finally {
            setDeleting(false);
        }
    }

    const newCustomers = customers.filter((customer) =>
        isNewCustomer(customer.createdAt),
    ).length;

    const activeCustomers = customers.filter(
        (customer) => customer.active,
    ).length;

    const inactiveCustomers = customers.filter(
        (customer) => !customer.active,
    ).length;

    return (
        <DashboardPage>
            <CustomersPageHeader
                onNewCustomer={() => setNewCustomerOpen(true)}
            />

            <NewCustomerDialog
                open={newCustomerOpen}
                onOpenChange={setNewCustomerOpen}
                onCreated={(customer) => {
                setCustomers((current) => [customer, ...current]);
                }}
            />

            <CustomerStats
                total={customers.length}
                newCustomers={newCustomers}
                active={activeCustomers}
                inactive={inactiveCustomers}
            />

            <CustomerFilters
                search={search}
                filter={filter}
                total={customers.length}
                active={activeCustomers}
                inactive={inactiveCustomers}
                onSearchChange={setSearch}
                onFilterChange={setFilter}
            />

            <CustomerList
                customers={filteredCustomers}
                loading={loading}
                onToggleCustomer={handleToggleCustomer}
            />

            {!loading && filteredCustomers.length > 0 && (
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
                    Mostrando {filteredCustomers.length} de{" "}
                    {customers.length}
                </p>

                <p className="text-xs text-muted-foreground">
                    Página 1
                </p>
                </div>
            )}

            <DeleteCustomerDialog
                customer={deleteCustomer}
                deleting={deleting}
                onOpenChange={(open) => {
                if (!open && !deleting) {
                    setDeleteCustomer(null);
                }
                }}
                onConfirm={handleDelete}
            />
        </DashboardPage>
    );
}