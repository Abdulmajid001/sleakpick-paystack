import { NextResponse } from "next/server";
import { supabase } from "@/app/_lib/supabase";

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
const PAYSTACK_CALLBACK_URL =
  process.env.PAYSTACK_CALLBACK_URL ||
  process.env.NEXTAUTH_URL ||
  "http://localhost:3000";
const PAYSTACK_BASE_URL = "https://api.paystack.co";

function validateOrderPayload(payload) {
  if (!payload) return "Request body is required.";
  const { customerName, gmail, mobile, address, cart, orderPrice } = payload;
  if (!customerName || typeof customerName !== "string") {
    return "Name is required.";
  }
  if (!gmail || typeof gmail !== "string") {
    return "Email is required.";
  }
  if (!mobile || typeof mobile !== "string") {
    return "Mobile number is required.";
  }
  if (!address || typeof address !== "string") {
    return "Delivery address is required.";
  }
  if (!Array.isArray(cart) || cart.length === 0) {
    return "Cart cannot be empty.";
  }
  if (
    typeof orderPrice !== "number" ||
    Number.isNaN(orderPrice) ||
    orderPrice <= 0
  ) {
    return "Order total must be a positive number.";
  }
  return null;
}

export async function POST(request) {
  if (!PAYSTACK_SECRET_KEY) {
    return NextResponse.json(
      { error: "Paystack secret key is not configured." },
      { status: 500 },
    );
  }

  const body = await request.json().catch(() => null);
  const validationError = validateOrderPayload(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const {
    customerName,
    gmail,
    mobile,
    address,
    whatsApp,
    cart,
    orderPrice,
    deliveryFee = 0,
  } = body;

  const amountInKobo = Math.round(
    (Number(orderPrice) + Number(deliveryFee || 0)) * 100,
  );

  const orderPayload = {
    customerName,
    gmail,
    mobile,
    whatsApp,
    address,
    cart,
    orderPrice: Number(orderPrice),
    deliveryFee: Number(deliveryFee),
    status: "pending",
  };

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert([orderPayload])
    .select()
    .single();

  if (orderError || !order) {
    return NextResponse.json(
      { error: "Unable to create a payment order. Please try again." },
      { status: 500 },
    );
  }

  const reference = order.order_id;
  const callbackUrl = `${PAYSTACK_CALLBACK_URL.replace(/\/$/, "")}/checkout/success?reference=${encodeURIComponent(reference)}`;

  const paystackResponse = await fetch(
    `${PAYSTACK_BASE_URL}/transaction/initialize`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: gmail,
        amount: amountInKobo,
        currency: "NGN",
        reference,
        callback_url: callbackUrl,
        metadata: {
          order_id: reference,
          customerName,
          mobile,
        },
      }),
    },
  );

  const paystackData = await paystackResponse.json().catch(() => null);
  if (!paystackResponse.ok || !paystackData?.status) {
    await supabase
      .from("orders")
      .update({ status: "failed" })
      .eq("order_id", reference);

    return NextResponse.json(
      {
        error:
          paystackData?.message || "Unable to initialize Paystack payment.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    authorization_url: paystackData.data.authorization_url,
    reference,
    order_id: reference,
  });
}
