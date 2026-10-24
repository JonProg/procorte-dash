"use client";

import {
    History,
    PackageX,
    X,
} from "lucide-react";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import type { Product } from "./products-types";

interface ProductDeleteDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    product: Product | null;
    onConfirm: () => Promise<void>;
}

export function ProductDeleteDialog({
    open,
    onOpenChange,
    product,
    onConfirm,
}: ProductDeleteDialogProps) {
    const handleConfirm = async (
        event: React.MouseEvent<HTMLButtonElement>,
    ) => {
        event.preventDefault();
        await onConfirm();
    };

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent
                className="w-[calc(100vw-2rem)] max-w-md gap-0 overflow-hidden
                rounded-2xl border border-neutral-800 bg-[#171719] p-5 text-white"
            >
                <AlertDialogHeader className="flex flex-row items-start justify-between
                gap-4 border-b border-neutral-800 px-5 py-5 text-left sm:px-6">
                    <div className="flex min-w-0 items-start gap-3">
                        <div className="flex size-11 shrink-0 items-center justify-center
                        rounded-xl border border-red-500/20 bg-red-500/10 text-red-400">
                            <PackageX size={22} />
                        </div>

                        <div className="min-w-0 space-y-1">
                            <AlertDialogTitle className="text-lg font-semibold tracking-tight
                            text-white">
                                Desativar produto?
                            </AlertDialogTitle>

                            <AlertDialogDescription className="text-sm leading-5 text-neutral-400">
                                O produto deixará de ficar disponível para novas vendas.
                            </AlertDialogDescription>
                        </div>
                    </div>

                    <button
                        type="button"
                        aria-label="Fechar"
                        onClick={() => onOpenChange(false)}
                        className="shrink-0 rounded-lg p-1.5 text-neutral-500 transition
                        hover:bg-neutral-800 hover:text-white"
                    >
                        <X size={18} />
                    </button>
                </AlertDialogHeader>

                <div className="space-y-4 px-5 py-5 sm:px-6">
                    {product && (
                        <div className="rounded-xl border border-neutral-800 bg-[#101012] p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center
                                rounded-lg bg-neutral-800 text-neutral-300">
                                    <PackageX size={19} />
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-neutral-100">
                                        {product.name}
                                    </p>
                                    <p className="mt-1 text-xs text-neutral-500">
                                        Produto selecionado
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex items-start gap-3 rounded-xl border
                    border-amber-500/15 bg-amber-500/5 p-3.5">
                        <History
                            size={18}
                            className="mt-0.5 shrink-0 text-amber-400"
                        />

                        <p className="text-xs leading-5 text-neutral-300">
                            O histórico de movimentações será preservado.
                            A ação desativa o produto, não apaga seus registros.
                        </p>
                    </div>

                    <p className="text-xs leading-5 text-neutral-500">
                        Confirme somente se deseja realmente desativar este produto.
                    </p>
                </div>

                <AlertDialogFooter className="flex-col-reverse gap-2 border-t border-neutral-800
                bg-[#141416]  sm:flex-row sm:px-6">
                    <AlertDialogCancel
                        className="mt-0 h-11 rounded-xl border-neutral-800 bg-[#090909]
                        px-5 text-white hover:bg-neutral-800 hover:text-white text-[13px] font-medium"
                    >
                        Cancelar
                    </AlertDialogCancel>

                    <AlertDialogAction
                        onClick={handleConfirm}
                        className="h-11 text-[13px] rounded-xl bg-red-600 px-7 font-semibold
                        text-white hover:bg-red-500 focus-visible:ring-red-500"
                    >
                        <PackageX size={16}/>
                        Desativar
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
