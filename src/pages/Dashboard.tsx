import { useEffect, useMemo, useState } from "react";
import { message } from "antd";
import FilterBar from "../components/FilterBar";
import ProductTable from "../components/ProductTable";
import ProductFormModal from "../components/ProductFormModel";
import ProductViewModal from "../components/ProductViewModel";
import EmptyState from "../components/EmptyState";
import type { Product, ProductFormValues } from "../models/product";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [searchText, setSearchText] = useState("");
  const [brand, setBrand] = useState<string | undefined>();
  const [status, setStatus] = useState<string | undefined>();

  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"add" | "edit">("add");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  const [viewOpen, setViewOpen] = useState(false);
  const [viewProduct, setViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await getProducts();

      console.log("checking-image", data);

      setProducts(data);
    } catch (err) {
      setErrorMsg("Failed to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const brandOptions = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand))),
    [products],
  );

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        !searchText ||
        p.name.toLowerCase().includes(searchText.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchText.toLowerCase());
      const matchesBrand = !brand || p.brand === brand;
      const matchesStatus = !status || p.status === status;
      return matchesSearch && matchesBrand && matchesStatus;
    });
  }, [products, searchText, brand, status]);

  function handleResetFilters() {
    setSearchText("");
    setBrand(undefined);
    setStatus(undefined);
  }

  function handleAddClick() {
    setFormMode("add");
    setSelectedProduct(null);
    setFormOpen(true);
  }

  function handleEditClick(product: Product) {
    setFormMode("edit");
    setSelectedProduct(product);
    setFormOpen(true);
  }

  function handleViewClick(product: Product) {
    setViewProduct(product);
    setViewOpen(true);
  }

  async function handleFormSubmit(values: ProductFormValues) {
    setSubmitLoading(true);
    try {
      if (formMode === "add") {
        const created = await addProduct(values);
        setProducts((prev) => [created, ...prev]);
        message.success("Product added successfully");
      } else if (selectedProduct) {
        const updated = await updateProduct(selectedProduct.id, values);
        setProducts((prev) =>
          prev.map((p) => (p.id === updated.id ? updated : p)),
        );
        message.success("Product updated successfully");
      }
      setFormOpen(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      message.error(msg);
    } finally {
      setSubmitLoading(false);
    }
  }

  async function handleDelete(product: Product) {
    try {
      await deleteProduct(product.id);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      message.success("Product deleted successfully");
    } catch (err) {
      message.error("Failed to delete product");
    }
  }

  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Product Inventory Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Manage helmet products, stock, and pricing.
        </p>
      </div>

      <div className="card-surface p-5">
        <FilterBar
          searchText={searchText}
          onSearchChange={setSearchText}
          brand={brand}
          onBrandChange={setBrand}
          status={status}
          onStatusChange={setStatus}
          brandOptions={brandOptions}
          onAddClick={handleAddClick}
          onResetFilters={handleResetFilters}
        />

        {errorMsg ? (
          <div className="text-red-500 text-sm py-6 text-center">
            {errorMsg}
          </div>
        ) : !loading && filteredProducts.length === 0 ? (
          <EmptyState message="No products match your filters" />
        ) : (
          <ProductTable
            products={filteredProducts}
            loading={loading}
            onView={handleViewClick}
            onEdit={handleEditClick}
            onDelete={handleDelete}
          />
        )}
      </div>

      <ProductFormModal
        open={formOpen}
        mode={formMode}
        initialValues={selectedProduct}
        confirmLoading={submitLoading}
        onCancel={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <ProductViewModal
        open={viewOpen}
        product={viewProduct}
        onClose={() => setViewOpen(false)}
      />
    </div>
  );
}
