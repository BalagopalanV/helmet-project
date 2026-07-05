import type { Product, ProductFormValues } from "../models/product";
import seedData from "../data/products.json";

const STORAGE_KEY = "helmet_products";
const DELAY_MS = 600;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function loadFromStorage(): Product[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw) as Product[];
    } catch {
      // fall through to seed data if storage is corrupted
    }
  }
  const seeded = seedData as Product[];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function saveToStorage(products: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export async function getProducts(): Promise<Product[]> {
  await delay(DELAY_MS);
  return loadFromStorage();
}

export async function addProduct(values: ProductFormValues): Promise<Product> {
  await delay(DELAY_MS);
  const products = loadFromStorage();

  const skuExists = products.some(
    (p) => p.sku.toLowerCase() === values.sku.toLowerCase()
  );
  if (skuExists) {
    throw new Error("A product with this SKU already exists.");
  }

  const newProduct: Product = {
    ...values,
    id: Date.now().toString(),
  };
  const updated = [newProduct, ...products];
  saveToStorage(updated);
  return newProduct;
}

export async function updateProduct(
  id: string,
  values: ProductFormValues
): Promise<Product> {
  await delay(DELAY_MS);
  const products = loadFromStorage();
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    throw new Error("Product not found.");
  }

  const skuTaken = products.some(
    (p) => p.id !== id && p.sku.toLowerCase() === values.sku.toLowerCase()
  );
  if (skuTaken) {
    throw new Error("A product with this SKU already exists.");
  }

  const updatedProduct: Product = { ...values, id };
  products[index] = updatedProduct;
  saveToStorage(products);
  return updatedProduct;
}

export async function deleteProduct(id: string): Promise<void> {
  await delay(DELAY_MS);
  const products = loadFromStorage();
  const updated = products.filter((p) => p.id !== id);
  saveToStorage(updated);
}