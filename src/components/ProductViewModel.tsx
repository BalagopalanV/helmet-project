import { Modal, Descriptions, Image, Tag } from "antd";
import type { Product } from "../models/product";
import ImageHelmet from "../assets/images/type_1.jpg";

interface ProductViewModalProps {
  open: boolean;
  product: Product | null;
  onClose: () => void;
}

export default function ProductViewModal({
  open,
  product,
  onClose,
}: ProductViewModalProps) {
  if (!product) return null;

  return (
    <Modal
      title="Product Details"
      open={open}
      onCancel={onClose}
      footer={null}
      width={500}
    >
      <div className="flex justify-center mb-4">
        <Image
          src={ImageHelmet}
          width={100}
          height={100}
          style={{ borderRadius: 8, objectFit: "cover" }}
        />
      </div>

      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="Product Name">
          {product.name}
        </Descriptions.Item>
        <Descriptions.Item label="SKU">{product.sku}</Descriptions.Item>
        <Descriptions.Item label="Brand">{product.brand}</Descriptions.Item>
        <Descriptions.Item label="Category">
          {product.category}
        </Descriptions.Item>
        <Descriptions.Item label="MRP">
          ₹{product.mrp.toLocaleString()}
        </Descriptions.Item>
        <Descriptions.Item label="Selling Price">
          ₹{product.sellingPrice.toLocaleString()}
        </Descriptions.Item>
        <Descriptions.Item label="Available Stock">
          {product.stock}
        </Descriptions.Item>
        <Descriptions.Item label="Status">
          <Tag color={product.status === "Active" ? "green" : "default"}>
            {product.status}
          </Tag>
        </Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}
