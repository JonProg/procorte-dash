export type ProductType = "CONSUMPTION" | "RESALE";

export interface Product {
  id: string;
  name: string;
  description?: string | null;
  type: ProductType;
  costPrice: number;
  sellingPrice: number;
  stockQuantity: number;
  minStock: number;
  active: boolean;
  imageUrl?: string | null;
}

export type ProductFilters = {
  search: string;
  type: "ALL" | ProductType;
  status: "ALL" | "ACTIVE" | "INACTIVE";
  stock: "ALL" | "LOW" | "WITHOUT_STOCK";
};