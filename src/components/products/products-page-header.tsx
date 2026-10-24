import { Package, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ProductsPageHeaderProps {
  onCreate: () => void;
}

export function ProductsPageHeader({
  onCreate,
}: ProductsPageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-border pb-5
    sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center
          rounded-xl
          bg-primary/20
          text-primary">
            <Package size={22}/>
        </div>

        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Produtos
          </h1>

          <p className="text-sm text-muted-foreground">
            Gerencie seus produtos e acompanhe o estoque.
          </p>
        </div>
      </div>

      <Button onClick={onCreate}
      type="button"
      className="
          h-11
          w-auto
          gap-2
          bg-primary
          px-5
          text-sm
          font-medium
          text-primary-foreground
          transition-colors
          hover:bg-primary-hover
      ">
        <Plus size={16} />
        Novo produto
      </Button>
    </header>
  );
}