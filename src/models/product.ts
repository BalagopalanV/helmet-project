export interface Product {
  id: string;
  name: string;
  sku: string;
  brand: string;
  category: string;
  mrp: number;
  sellingPrice: number;
  stock: number;
  status: "Active" | "Inactive";
  image: any;
}

export type ProductFormValues = Omit<Product, "id">;