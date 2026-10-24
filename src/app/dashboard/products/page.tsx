"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { api } from "@/lib/api";

import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { ProductsPageHeader } from "@/components/products/products-page-header";
import { ProductsMetrics } from "@/components/products/products-metrics";
import { ProductsToolbar } from "@/components/products/products-toolbar";
import { ProductsGrid } from "@/components/products/products-grid";
import { ProductFormDialog } from "@/components/products/product-form-dialog";
import { ProductStockDialog } from "@/components/products/product-stock-dialog";
import { ProductDeleteDialog } from "@/components/products/product-delete-dialog";

import type {
    Product,
    ProductFilters,
} from "@/components/products/products-types";

const initialFilters: ProductFilters = {
    search: "",
    type: "ALL",
    status: "ALL",
    stock: "ALL",
};

type StockMovementData = {
    type: "ENTRY" | "EXIT" | "ADJUSTMENT";
    quantity: number;
    reason?: string;
};

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState<ProductFilters>(initialFilters);

    const [formOpen, setFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    const [stockOpen, setStockOpen] = useState(false);
    const [stockProduct, setStockProduct] = useState<Product | null>(null);

    const [deleteOpen, setDeleteOpen] = useState(false);
    const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);
    const [deleting, setDeleting] = useState(false);

    const [saving, setSaving] = useState(false);

    // Carrega os produtos.
    const loadProducts = useCallback(async () => {
        try {
        const response = await api.get<Product[]>("/products");
        setProducts(response.data);
        } catch (error) {
        console.error("Erro ao carregar produtos:", error);

        toast.error("Não foi possível carregar os produtos.", {
            description: "Tente novamente em alguns instantes.",
        });
        }
    }, []);

    useEffect(() => {
        let cancelled = false;

        async function fetchProducts() {
        try {
            const response = await api.get<Product[]>("/products");

            if (!cancelled) {
            setProducts(response.data);
            }
        } catch (error) {
            if (!cancelled) {
            console.error("Erro ao carregar produtos:", error);

            toast.error("Não foi possível carregar os produtos.", {
                description: "Tente novamente em alguns instantes.",
            });
            }
        } finally {
            if (!cancelled) {
            setLoading(false);
            }
        }
        }

        void fetchProducts();

        return () => {
        cancelled = true;
        };
    }, []);

    // Filtra os produtos.
    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
        const search = filters.search.trim().toLowerCase();

        const matchesSearch =
            !search ||
            product.name.toLowerCase().includes(search) ||
            (product.description ?? "").toLowerCase().includes(search);

        const matchesType =
            filters.type === "ALL" || product.type === filters.type;

        const matchesStatus =
            filters.status === "ALL" ||
            (filters.status === "ACTIVE" && product.active) ||
            (filters.status === "INACTIVE" && !product.active);

        const matchesStock =
            filters.stock === "ALL" ||
            (filters.stock === "LOW" &&
            product.stockQuantity > 0 &&
            product.stockQuantity <= (product.minStock ?? 0)) ||
            (filters.stock === "WITHOUT_STOCK" &&
            product.stockQuantity <= 0);

        return (
            matchesSearch &&
            matchesType &&
            matchesStatus &&
            matchesStock
        );
        });
    }, [products, filters]);

    function openCreateDialog() {
        setEditingProduct(null);
        setFormOpen(true);
    }

    function openEditDialog(product: Product) {
        setEditingProduct(product);
        setFormOpen(true);
    }

    function handleDelete(product: Product) {
        setDeleteProduct(product);
        setDeleteOpen(true);
    }

    async function confirmDelete() {
        if (!deleteProduct || deleting) return;

        try {
            setDeleting(true);

            await api.delete(`/products/${deleteProduct.id}`);

            toast.success("Produto desativado com sucesso.");
            setDeleteOpen(false);
            setDeleteProduct(null);

            await loadProducts();
        } catch (error) {
            console.error("Erro ao desativar produto:", error);
            toast.error("Não foi possível desativar o produto.");
            throw error;
        } finally {
            setDeleting(false);
        }
    }

    // Recebe o FormData criado pelo ProductFormDialog.
    async function handleProductSubmit(formData: FormData) {
        if (saving) {
        return;
        }

        setSaving(true);

        try {
        if (editingProduct) {
            await api.patch(`/products/${editingProduct.id}`, formData);
            toast.success("Produto atualizado com sucesso.");
        } else {
            await api.post("/products", formData);
            toast.success("Produto cadastrado com sucesso.");
        }

        setFormOpen(false);
        setEditingProduct(null);

        await loadProducts();
        } catch (error) {
        console.error("Erro ao salvar produto:", error);

        toast.error("Não foi possível salvar o produto.", {
            description: "Verifique os dados e tente novamente.",
        });
        } finally {
        setSaving(false);
        }
    }

    // Ativa ou desativa o produto.
    async function handleToggleActive(product: Product) {
        try {
        await api.patch(`/products/${product.id}`, {
            active: !product.active,
            ...(
            product.active
                ? {
                    showOnPublicPage: false,
                    showOnCheckout: false,
                }
                : {}
            ),
        });

        toast.success(
            product.active ? "Produto desativado." : "Produto ativado.",
        );

        await loadProducts();
        } catch (error) {
        console.error("Erro ao alterar status do produto:", error);
        toast.error("Não foi possível alterar o status do produto.");
        }
    }

    // Registra uma movimentação de estoque.
    async function handleAdjustStock(data: StockMovementData) {
        if (!stockProduct) {
        return;
        }

        try {
            await api.post(`/products/${stockProduct.id}/stock`, data);

            toast.success("Estoque atualizado com sucesso.");

            setStockOpen(false);
            setStockProduct(null);

        await loadProducts();
        } catch (error) {
            console.error("Erro ao ajustar estoque:", error);

            toast.error("Não foi possível ajustar o estoque.", {
                description: "Confira a quantidade informada e tente novamente.",
            });
        }
    }

    function openStockDialog(product: Product) {
        setStockProduct(product);
        setStockOpen(true);
    }

    const hasFilters =
        filters.search !== "" ||
        filters.type !== "ALL" ||
        filters.status !== "ALL" ||
        filters.stock !== "ALL";

    if (loading) {
        return (
        <div className="flex min-h-[60vh] items-center justify-center">
            <div className="flex flex-col items-center gap-3">
            <Loader2 className="animate-spin text-primary" size={28} />

            <p className="text-sm text-muted-foreground">
                Carregando produtos...
            </p>
            </div>
        </div>
        );
    }

    return (
        <DashboardPage>
            <ProductsPageHeader onCreate={openCreateDialog} />

            <ProductsMetrics products={products} />

            <ProductsToolbar
                filters={filters}
                onChange={setFilters}
                resultCount={filteredProducts.length}
            />

            <ProductsGrid
                products={filteredProducts}
                hasFilters={hasFilters}
                onCreate={openCreateDialog}
                onClearFilters={() => setFilters(initialFilters)}
                onEdit={openEditDialog}
                onAdjustStock={openStockDialog}
                onToggleActive={handleToggleActive}
                onDelete={handleDelete}
            />

            <ProductFormDialog
                key={`${editingProduct?.id ?? "new-product"}-${formOpen}`}
                open={formOpen}
                onOpenChange={setFormOpen}
                product={editingProduct}
                onSubmit={handleProductSubmit}
            />

            <ProductStockDialog
                open={stockOpen}
                product={stockProduct}
                onOpenChange={setStockOpen}
                onSubmit={handleAdjustStock}
            />

            <ProductDeleteDialog
                open={deleteOpen}
                onOpenChange={(open) => {
                    if (!deleting) {
                        setDeleteOpen(open);

                        if (!open) {
                            setDeleteProduct(null);
                        }
                    }
                }}
                product={deleteProduct}
                onConfirm={confirmDelete}
            />
        </DashboardPage>
    );
}
