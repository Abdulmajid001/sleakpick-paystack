import { NextResponse } from "next/server";
import { supabase } from "@/app/_lib/supabase";

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
const PAYSTACK_BASE_URL = "https://api.paystack.co";

export async function GET(request, { params }) {
  if (!PAYSTACK_SECRET_KEY) {
    return NextResponse.json(
      { error: "Paystack secret key is not configured." },
      { status: 500 },
    );
  }

  const reference = params?.reference;
  if (!reference || typeof reference !== "string") {
    return NextResponse.json(
      { error: "Missing payment reference." },
      { status: 400 },
    );
  }

  const verifyResponse = await fetch(
    `${PAYSTACK_BASE_URL}/transaction/verify/${encodeURIComponent(reference)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
      },
    },
  );

  const verifyData = await verifyResponse.json().catch(() => null);
  if (!verifyResponse.ok || !verifyData?.status) {
    if (verifyData?.data?.status === "failed" || verifyData?.message) {
      await supabase
        .from("orders")
        .update({ status: "failed" })
        .eq("order_id", reference);
    }

    return NextResponse.json(
      {
        success: false,
        message: verifyData?.message || "Unable to verify Paystack payment.",
        status: verifyData?.data?.status || "unknown",
      },
      { status: 502 },
    );
  }

  const transaction = verifyData.data;
  const paymentStatus = transaction.status;
  const isSuccess = paymentStatus === "success";

  const updateStatus = isSuccess ? "paid" : "failed";
  const { data: order, error: updateError } = await supabase
    .from("orders")
    .update({ status: updateStatus })
    .eq("order_id", reference)
    .select()
    .single();

  if (updateError) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Payment was verified, but the order status could not be updated.",
      },
      { status: 500 },
    );
  }

  return NextResponse.json({
    success: isSuccess,
    status: paymentStatus,
    order: order,
  });
}
