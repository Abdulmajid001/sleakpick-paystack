import { cacheLife } from "next/cache";
import OrderCard from "../_components/OrderCard";
import { getOrdersByEmail } from "../_lib/api-orders";
import { Suspense } from "react";
import ListSkeleton from "../_components/ListSkeleton";
import { auth } from "@/app/_lib/auth";

export const metadata = {
  title: "My Account",
};

export default function Page() {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-8">My Orders</h3>
      <Suspense fallback={<ListSkeleton length={1} />}>
        <OrderSection />
      </Suspense>
    </div>
  );
}

async function OrderSection() {
  const { user } = await auth();

  const orders = await getOrdersByEmail(user?.email);
  // console.log("order", orders);

  if (orders.length === 0)
    return (
      <p className="text-gray-500 text-xl">
        You haven&apos;t placed any orders yet.
      </p>
    );

  return (
    <div className="space-y-6">
      {orders.map((order) => (
        <OrderCard key={order.order_id} order={order} />
      ))}
    </div>
  );
}
