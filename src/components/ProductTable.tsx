import { Table, Tag, Space, Button, Image, Popconfirm } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type { Product } from "../models/product";
import helmet from "../assets/images/type_1.jpg";
interface ProductTableProps {
  products: Product[];
  loading: boolean;
  onView: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export default function ProductTable({
  products,
  loading,
  onView,
  onEdit,
  onDelete,
}: ProductTableProps) {
  const columns: ColumnsType<Product> = [
    {
      title: "Image",
      dataIndex: "image",
      width: 70,
      render: (src: string) => {
        console.log("src", src);
        return (
          <Image
            src={helmet}
            width={44}
            height={44}
            style={{ borderRadius: 6, objectFit: "cover" }}
          />
        );
      },
    },
    {
      title: "SKU",
      dataIndex: "sku",
      sorter: (a, b) => a.sku.localeCompare(b.sku),
    },
    {
      title: "Product Name",
      dataIndex: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Brand",
      dataIndex: "brand",
    },
    {
      title: "Category",
      dataIndex: "category",
    },
    {
      title: "Selling Price",
      dataIndex: "sellingPrice",
      sorter: (a, b) => a.sellingPrice - b.sellingPrice,
      render: (price: number) => `₹${price.toLocaleString()}`,
    },
    {
      title: "Stock",
      dataIndex: "stock",
      sorter: (a, b) => a.stock - b.stock,
      render: (stock: number) =>
        stock === 0 ? <Tag color="red">Out of stock</Tag> : stock,
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (status: string) => (
        <Tag color={status === "Active" ? "green" : "default"}>{status}</Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      render: (_, record) => (
        <Space size="small">
          <Button
            size="small"
            icon={<EyeOutlined />}
            onClick={() => onView(record)}
          />
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          />
          <Popconfirm
            title="Delete this product?"
            description="This action cannot be undone."
            okText="Delete"
            okButtonProps={{ danger: true }}
            onConfirm={() => onDelete(record)}
          >
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];
  console.log("products", products);

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={products}
      loading={loading}
      pagination={{ pageSize: 5, showSizeChanger: false }}
      scroll={{ x: 900 }}
    />
  );
}
