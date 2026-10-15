import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import type { Customer } from "@/components/customers/customer-types";

type DeleteCustomerDialogProps = {
    customer: Customer | null;
    deleting: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
};

export function DeleteCustomerDialog({
    customer,
    deleting,
    onOpenChange,
    onConfirm,
}: DeleteCustomerDialogProps) {
    return (
        <Dialog
        open={Boolean(customer)}
        onOpenChange={(open) => {
            if (!open && !deleting) {
            onOpenChange(false);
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
            <DialogTitle>Excluir cliente?</DialogTitle>

            <DialogDescription className="text-muted-foreground">
                O cliente{" "}
                <span className="font-medium text-foreground">
                {customer?.name}
                </span>{" "}
                será removido da sua carteira.
            </DialogDescription>
            </DialogHeader>

            <DialogFooter className="gap-2">
            <Button
                type="button"
                variant="ghost"
                onClick={() => onOpenChange(false)}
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
                onClick={onConfirm}
                disabled={deleting}
                className="bg-destructive text-white hover:bg-destructive/90"
            >
                {deleting ? "Excluindo..." : "Excluir cliente"}
            </Button>
            </DialogFooter>
        </DialogContent>
        </Dialog>
    );
}