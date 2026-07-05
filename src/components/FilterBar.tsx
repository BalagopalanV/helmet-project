import { Input, Select, Button } from "antd";
import { PlusOutlined, ReloadOutlined } from "@ant-design/icons";

interface FilterBarProps {
  searchText: string;
  onSearchChange: (value: string) => void;
  brand: string | undefined;
  onBrandChange: (value: string | undefined) => void;
  status: string | undefined;
  onStatusChange: (value: string | undefined) => void;
  brandOptions: string[];
  onAddClick: () => void;
  onResetFilters: () => void;
}

export default function FilterBar({
  searchText,
  onSearchChange,
  brand,
  onBrandChange,
  status,
  onStatusChange,
  brandOptions,
  onAddClick,
  onResetFilters,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 justify-between mb-4">
      <div className="flex flex-wrap items-center gap-3">
        <Input.Search
          placeholder="Search by name or SKU"
          allowClear
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{ width: 260 }}
        />
        <Select
          placeholder="Filter by Brand"
          allowClear
          value={brand}
          onChange={onBrandChange}
          style={{ width: 170 }}
          options={brandOptions.map((b) => ({ label: b, value: b }))}
        />
        <Select
          placeholder="Filter by Status"
          allowClear
          value={status}
          onChange={onStatusChange}
          style={{ width: 150 }}
          options={[
            { label: "Active", value: "Active" },
            { label: "Inactive", value: "Inactive" },
          ]}
        />
        <Button icon={<ReloadOutlined />} onClick={onResetFilters}>
          Reset
        </Button>
      </div>

      <Button type="primary" icon={<PlusOutlined />} onClick={onAddClick}>
        Add Product
      </Button>
    </div>
  );
}