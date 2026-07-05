import { useEffect } from "react";
import { Modal, Form, Input, InputNumber, Select } from "antd";
import type { Product, ProductFormValues } from "../models/product";

interface ProductFormModalProps {
  open: boolean;
  mode: "add" | "edit";
  initialValues?: Product | null;
  confirmLoading: boolean;
  onCancel: () => void;
  onSubmit: (values: ProductFormValues) => void;
}

const CATEGORY_OPTIONS = ["Full Face", "Open Face", "Modular", "Half Face"];
const BRAND_OPTIONS = ["Steelbird", "Vega", "Studds", "AXOR", "LS2"];

export default function ProductFormModal({
  open,
  mode,
  initialValues,
  confirmLoading,
  onCancel,
  onSubmit,
}: ProductFormModalProps) {
  const [form] = Form.useForm<ProductFormValues>();

  useEffect(() => {
    if (open) {
      if (mode === "edit" && initialValues) {
        form.setFieldsValue(initialValues);
      } else {
        form.resetFields();
        form.setFieldsValue({
          status: "Active",
          image: "https://placehold.co/60x60?text=New",
        });
      }
    }
  }, [open, mode, initialValues, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => onSubmit(values))
      .catch(() => {});
  };

  return (
    <Modal
      title={mode === "add" ? "Add Product" : "Edit Product"}
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      confirmLoading={confirmLoading}
      okText={mode === "add" ? "Add Product" : "Save Changes"}
      destroyOnClose
      width={560}
    >
      <Form form={form} layout="vertical" requiredMark={false}>
        <Form.Item
          label="Product Name"
          name="name"
          rules={[{ required: true, message: "Product name is required" }]}
        >
          <Input placeholder="e.g. Steelbird Air Helmet" />
        </Form.Item>

        <Form.Item
          label="SKU"
          name="sku"
          rules={[
            { required: true, message: "SKU is required" },
            { min: 5, message: "SKU must be at least 5 characters" },
          ]}
        >
          <Input placeholder="e.g. SB-AIR-001" />
        </Form.Item>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            label="Brand"
            name="brand"
            rules={[{ required: true, message: "Brand is required" }]}
          >
            <Select
              placeholder="Select brand"
              options={BRAND_OPTIONS.map((b) => ({ label: b, value: b }))}
              showSearch
            />
          </Form.Item>

          <Form.Item
            label="Category"
            name="category"
            rules={[{ required: true, message: "Category is required" }]}
          >
            <Select
              placeholder="Select category"
              options={CATEGORY_OPTIONS.map((c) => ({ label: c, value: c }))}
            />
          </Form.Item>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            label="MRP"
            name="mrp"
            rules={[{ required: true, message: "MRP is required" }]}
          >
            <InputNumber min={0} style={{ width: "100%" }} prefix="₹" />
          </Form.Item>

          <Form.Item
            label="Selling Price"
            name="sellingPrice"
            dependencies={["mrp"]}
            rules={[
              { required: true, message: "Selling price is required" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  const mrp = getFieldValue("mrp");
                  if (value == null || mrp == null || value <= mrp) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error("Selling price cannot exceed MRP"),
                  );
                },
              }),
            ]}
          >
            <InputNumber min={0} style={{ width: "100%" }} prefix="₹" />
          </Form.Item>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            label="Available Stock"
            name="stock"
            rules={[
              { required: true, message: "Stock is required" },
              {
                validator(_, value) {
                  if (value == null || value < 0) {
                    return Promise.reject(
                      new Error("Stock cannot be negative"),
                    );
                  }
                  return Promise.resolve();
                },
              },
            ]}
          >
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="Status"
            name="status"
            rules={[{ required: true, message: "Status is required" }]}
          >
            <Select
              options={[
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
              ]}
            />
          </Form.Item>
        </div>

        <Form.Item label="Image URL" name="image">
          <Input placeholder="https://..." />
        </Form.Item>
      </Form>
    </Modal>
  );
}
