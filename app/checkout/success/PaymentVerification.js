"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useDispatch } from "react-redux";
import Link from "next/link";
import { clearCart } from "@/app/cart/cartSlice";

export default function PaymentVerification() {
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("Verifying payment. Please wait...");
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    const reference = searchParams?.get("reference");
    if (!reference) {
      setStatus("error");
      setMessage(
        "Payment reference is missing. Please return to checkout and try again.",
      );
      return;
    }

    async function verifyPayment() {
      try {
        const response = await fetch(
          `/api/paystack/verify/${encodeURIComponent(reference)}`,
        );
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          setStatus("failed");
          setMessage(
            payload.message ||
              "Payment verification failed. If your account was charged, contact support with your order reference.",
          );
          setOrderId(reference);
          return;
        }

        dispatch(clearCart());
        setOrderId(payload.order?.order_id || reference);
        setStatus("success");
        setMessage(
          "Payment confirmed. Your order has been placed successfully.",
        );
      } catch (error) {
        setStatus("failed");
        setMessage(
          "Unable to verify payment. Please refresh this page or contact support if the issue continues.",
        );
        setOrderId(reference);
      }
    }

    verifyPayment();
  }, [dispatch, searchParams]);

  const statusConfig = {
    loading: {
      title: "Verifying payment...",
      description: message,
      badge: "text-blue-700 bg-blue-100",
    },
    success: {
      title: "Payment complete",
      description: message,
      badge: "text-emerald-700 bg-emerald-100",
    },
    failed: {
      title: "Payment not completed",
      description: message,
      badge: "text-red-700 bg-red-100",
    },
    error: {
      title: "Invalid payment reference",
      description: message,
      badge: "text-red-700 bg-red-100",
    },
  }[status];

  return (
    <div className="min-h-screen max-w-4xl mx-auto py-[9.6rem] px-6 sm:px-8">
      <div className="rounded-3xl border border-gray-200 bg-white p-10 shadow-sm">
        <div
          className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${statusConfig.badge}`}
        >
          {status === "loading" ? "Checking payment" : statusConfig.title}
        </div>
        <h1 className="mt-6 text-3xl font-bold text-slate-900">
          {statusConfig.title}
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          {statusConfig.description}
        </p>

        {orderId && (
          <div className="mt-8 rounded-2xl border border-gray-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Order Reference
            </p>
            <p className="mt-2 text-xl font-semibold text-slate-900">
              {orderId}
            </p>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          {status === "success" ? (
            <Link
              href="/account"
              className="inline-flex items-center justify-center rounded-full bg-brand-green px-8 py-4 text-lg font-semibold text-white transition hover:bg-brand-dark"
            >
              View order in account
            </Link>
          ) : (
            <Link
              href="/checkout"
              className="inline-flex items-center justify-center rounded-full border border-brand-green px-8 py-4 text-lg font-semibold text-brand-green transition hover:bg-brand-green hover:text-white"
            >
              Return to checkout
            </Link>
          )}

          <Link
            href={`/support/track-order/${orderId || ""}`}
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-4 text-lg font-semibold text-white transition hover:bg-slate-700"
          >
            Track order status
          </Link>
        </div>
      </div>
    </div>
  );
}
