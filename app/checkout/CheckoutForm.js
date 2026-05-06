"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector, useDispatch } from "react-redux";
import { getCartItems, getTotalCartPrice } from "../cart/cartSlice";
import { signInActionCheckout } from "../_lib/actions";
import { useRouter } from "next/navigation";
import EmptyCart from "../_components/EmptyCart";

export default function CheckoutForm({ session }) {
  const dispatch = useDispatch();
  const cart = useSelector(getCartItems);
  const orderPrice = useSelector(getTotalCartPrice);
  const router = useRouter();
  const [paymentError, setPaymentError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const deliveryFee = 0;

  const dataSubmit = async (data) => {
    setPaymentError("");
    setIsProcessing(true);

    const orderData = {
      ...data,
      orderPrice,
      deliveryFee,
      cart,
    };

    try {
      const response = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const payload = await response.json();
      if (!response.ok || payload.error) {
        setPaymentError(
          payload.error || "Unable to start payment. Please try again.",
        );
        setIsProcessing(false);
        return;
      }

      if (payload.authorization_url) {
        window.location.href = payload.authorization_url;
        return;
      }

      setPaymentError(
        "Paystack did not return a redirect URL. Please try again.",
      );
      setIsProcessing(false);
    } catch (error) {
      setPaymentError(
        "A network error occurred while trying to start payment. Please check your connection and try again.",
      );
      setIsProcessing(false);
    }
  };

  const handleSignIn = async () => {
    await signInActionCheckout();
  };

  if (cart.length === 0) return <EmptyCart />;

  return (
    <div className="min-h-screen max-w-7xl mx-auto py-[9.6rem] px-8 md:px-[4.6rem]">
      <h2 className="mb-12 text-2xl md:text-3xl font-semibold">
        Ready to order? Lets go!
      </h2>

      <form onSubmit={handleSubmit(dataSubmit)}>
        <div className="mb-6 flex flex-col text-2xl md:text-3xl gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40" htmlFor="customerName">
            Your Name
          </label>
          <div className="grow">
            <input
              className="w-full rounded-full border border-brand-green px-4 py-3 text-xl sm:text-2xl transition-all duration-300 focus:outline-none focus:ring focus:ring-brand-green md:px-6 md:py-3"
              type="text"
              id="customerName"
              defaultValue={session?.user?.name}
              placeholder="eg. Oyinkansola Abiola"
              {...register("customerName", { required: true })}
            />
          </div>
        </div>

        <div className="mb-6 flex flex-col text-2xl md:text-3xl gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40" htmlFor="gmail">
            Gmail
          </label>
          <div className="grow">
            <input
              className="w-full rounded-full border border-brand-green px-4 py-3 text-xl sm:text-2xl transition-all duration-300 focus:outline-none focus:ring focus:ring-brand-green md:px-6 md:py-3"
              type="email"
              id="gmail"
              defaultValue={session?.user?.email}
              placeholder="e.g oyinlola@gmail.com"
              {...register("gmail", {
                required: "Gmail address is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
                  message: "Please enter a valid Gmail address",
                },
              })}
            />
            {errors?.gmail && (
              <p className="text-red-500">{errors?.gmail?.message}</p>
            )}
          </div>
        </div>

        <div className="mb-6 flex flex-col text-2xl md:text-3xl gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40" htmlFor="mobile">
            Mobile No.
          </label>
          <div className="grow">
            <input
              className="w-full rounded-full border border-brand-green px-4 py-3 text-xl sm:text-2xl transition-all duration-300 focus:outline-none focus:ring focus:ring-brand-green md:px-6 md:py-3"
              type="tel"
              id="mobile"
              placeholder="e.g 08033564113"
              {...register("mobile", {
                required: "Mobile number is required",
                pattern: {
                  value: /^(\+234|0)[789][01]\d{8}$/,
                  message: "Please enter a valid Nigerian number",
                },
              })}
            />
            {errors?.mobile && (
              <p className="text-red-500">{errors?.mobile?.message}</p>
            )}
          </div>
        </div>

        <div className="mb-6 flex flex-col text-2xl md:text-3xl gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40" htmlFor="whatsApp">
            WhatsApp No.
          </label>
          <div className="grow">
            <input
              className="w-full rounded-full border border-brand-green px-4 py-3 text-xl sm:text-2xl transition-all duration-300 focus:outline-none focus:ring focus:ring-brand-green md:px-6 md:py-3"
              type="tel"
              id="whatsApp"
              placeholder="WhatsApp number serves as backup"
              {...register("whatsApp", {
                required: "WhatsApp number is required",
                pattern: {
                  value: /^(\+234|0)[789][01]\d{8}$/,
                  message: "Please, enter a valid Nigerian number",
                },
              })}
            />
            {errors?.whatsApp && (
              <p className="text-red-500">{errors?.whatsApp?.message}</p>
            )}
          </div>
        </div>

        <div className="mb-10 flex flex-col text-2xl md:text-3xl gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40" htmlFor="address">
            Address
          </label>
          <div className="grow">
            <input
              className="w-full rounded-full border border-brand-green px-4 py-3 text-xl sm:text-2xl transition-all duration-300 focus:outline-none focus:ring focus:ring-brand-green md:px-6 md:py-3"
              placeholder="e.g 26 Adeshina st, Bariga, Lagos"
              type="text"
              id="address"
              {...register("address", {
                required: "Delivery address is required",
              })}
            />
            {errors?.address && (
              <p className="text-red-500">{errors?.address?.message}</p>
            )}
          </div>
        </div>

        {paymentError && (
          <div className="mb-6 rounded-3xl border border-red-200 bg-red-50 p-5 text-red-700">
            {paymentError}
          </div>
        )}

        <div className="mb-8 rounded-3xl border border-brand-green/30 bg-brand-green/10 p-6 text-slate-700">
          <p className="text-xl font-semibold">Secure payment with Paystack</p>
          <p className="mt-2 text-base text-slate-600">
            After submitting, you will be redirected to Paystack to complete
            your payment. Your order is created securely and finalized only
            after verification.
          </p>
        </div>

        <button
          disabled={isSubmitting || isProcessing}
          className="bg-brand-green text-white inline-block w-full text-2xl rounded-full border-2 font-semibold focus:bg-stone-300 focus:text-stone-800 focus:outline-none focus:ring focus:ring-stone-200 focus:ring-offset-2 px-4 py-3 md:px-6 md:py-3.5"
        >
          {isProcessing ? "Redirecting to Paystack..." : "Pay with Paystack"}
        </button>

        {!session?.user && (
          <div className="flex flex-col gap-2 py-10">
            <div
              onClick={handleSignIn}
              className="flex items-center justify-center gap-4 text-xl md:text-2xl text-white bg-brand-green rounded-full px-6 py-4 cursor-pointer"
            >
              <img
                src="https://authjs.dev/img/providers/google.svg"
                alt="Google logo"
                height="24"
                width="24"
              />
              <span>Sign in to checkout</span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
