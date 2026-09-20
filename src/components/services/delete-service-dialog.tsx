"use client";

import {
    AlertTriangle,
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

import type { Service } from "./service-types";

interface DeleteServiceDialogProps {
    service: Service | null;

    open: boolean;

    onOpenChange: (
        open: boolean,
    ) => void;

    onConfirm: (
        service: Service,
    ) => Promise<void>;
}

export function DeleteServiceDialog({
    service,
    open,
    onOpenChange,
    onConfirm,
}: DeleteServiceDialogProps) {
    if (!service) {
        return null;
    }

    return (
        <AlertDialog
        open={open}
        onOpenChange={onOpenChange}
        >
        <AlertDialogContent
            className="
            border-neutral-800
            bg-[#0b0b0b]
            text-white
            "
        >
            <AlertDialogHeader>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <AlertTriangle
                size={20}
                />
            </div>

            <AlertDialogTitle>
                Excluir serviço?
            </AlertDialogTitle>

            <AlertDialogDescription className="leading-6 text-neutral-500">
                Tem certeza que deseja excluir{" "}
                <span className="font-normal text-white">
                &quot;{service.name}&quot;
                </span>?{" "}
                Essa ação não pode ser desfeita.
            </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
                <AlertDialogCancel
                    className="
                    border-neutral-800
                    bg-transparent
                    text-neutral-400
                    hover:bg-neutral-900
                    hover:text-white
                    hover:cursor-pointer
                    px-7
                    py-4.5
                    "
                >
                    Voltar
                </AlertDialogCancel>

                <AlertDialogAction
                    onClick={async () => {
                        await onConfirm(
                            service,
                        );
                    }}
                    className="
                    bg-red-500
                    text-white
                    hover:bg-red-600
                    px-7
                    py-4.5
                    text-[14px]
                    font-medium
                    rounded-lg
                    "
                >
                    Excluir
                </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
        </AlertDialog>
    );
}