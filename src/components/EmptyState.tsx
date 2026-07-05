import { Empty } from "antd";

interface EmptyStateProps {
  message?: string;
}

export default function EmptyState({ message = "No products found" }: EmptyStateProps) {
  return (
    <div className="flex justify-center items-center py-16">
      <Empty description={message} />
    </div>
  );
}