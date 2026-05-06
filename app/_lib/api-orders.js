import { cacheLife } from "next/cache";
import { supabase } from "./supabase";

export async function getOrdersByEmail(email) {
  "use cache";
  cacheLife("minutes");

  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      id,
      order_id,
      status,
      orderPrice,
      cart,
      created_at
    `
    )
    .eq("gmail", email)
    .order("created_at", { ascending: false });

  if (error) {
    // console.error("Error fetching orders:", error.message);
    throw new Error("Failed to fetch orders");
  }

  return data;
}

export async function getOrderById(orderId) {
  const { data, error } = await supabase
    .from("orders")
    .select(
      "order_id, created_at, status, orderPrice, customerName, gmail, mobile, whatsApp, cart"
    )
    .eq("order_id", orderId)
    .single();

  if (error) {
    // console.log("Error fetching order:", error.message);
    // throw new Error(
    //   "Could not get Order details, check order ID and try again."
    // );
    return {
      success: false,
      data: {},
    };
  }

  return {
    success: true,
    data: data,
  };
}
