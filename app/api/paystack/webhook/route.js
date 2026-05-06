import crypto from "crypto";
import { NextResponse } from "next/server";
import { supabase } from "@/app/_lib/supabase";

const PAYSTACK_WEBHOOK_SECRET = process.env.PAYSTACK_WEBHOOK_SECRET;

function verifyPaystackSignature(payload, signature) {
  if (!PAYSTACK_WEBHOOK_SECRET) {
    return false;
  }
  const computed = crypto
    .createHmac("sha512", PAYSTACK_WEBHOOK_SECRET)
    .update(payload)
    .digest("hex");
  return computed === signature;
}

export async function POST(request) {
  const signature = request.headers.get("x-paystack-signature");
  const payload = await request.text();

  if (!signature || !verifyPaystackSignature(payload, signature)) {
    return NextResponse.json({ received: false }, { status: 400 });
  }

  const event = JSON.parse(payload);
  const reference = event?.data?.reference;
  const status = event?.data?.status;

  if (!reference || !status) {
    return NextResponse.json({ received: false }, { status: 400 });
  }

  if (status === "success") {
    await supabase
      .from("orders")
      .update({ status: "paid" })
      .eq("order_id", reference);
  }

  if (status === "failed") {
    await supabase
      .from("orders")
      .update({ status: "failed" })
      .eq("order_id", reference);
  }

  return NextResponse.json({ received: true });
}
