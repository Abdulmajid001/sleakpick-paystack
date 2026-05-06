import { formatCurrency, formatDateTime } from "../_lib/utils/helpers";
import StatusBadge from "./StatusBadge";
import CancelButton from "./CancelButton";

export default function OrderCard({ order }) {
  const { id, order_id, status, orderPrice, created_at, cart } = order;
  return (
    <div className="bg-gray-50 rounded-3xl p-8 w-full mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start pb-4">
        <div>
          <p className="text-gray-500 text-lg uppercase">
            {formatDateTime(created_at)}
          </p>
          <h3 className="text-xl md:text-2xl font-bold text-brand-green mt-1">
            Order # <span className="text-red-400">{order_id}</span>
          </h3>
        </div>
        <StatusBadge status={status} />
      </div>

      {/* Order items table */}
      <div className="divide-y text-xl">
        {cart.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center py-3 text-gray-800"
          >
            <p className="font-semibold">{item.name}</p>
            <p className="text-gray-500">{item.quantity}X</p>
            <p className="font-semibold">{formatCurrency(item.price)}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-4 md:pt-6">
        <p className="text-xl md:text-2xl font-bold">
          Total:{" "}
          <span className="text-black">{formatCurrency(orderPrice)}</span>
        </p>
        {status.toLowerCase() === "pending" && (
          <CancelButton id={id}>Cancel order</CancelButton>
        )}
      </div>
    </div>
  );
}
