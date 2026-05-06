"use client";
import { FaOpencart } from "react-icons/fa";
import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function EmptyCart() {
  const router = useRouter();

  return (
    // <div className="w-full h-screen p-6 flex flex-col items-center text-center">
    <div className="max-w-[130rem] flex flex-col items-center mx-auto text-center py-[9.6rem] px-[2rem] md:px-[4.6rem]">
      {/* Icon */}
      <div className="w-20 h-20 mb-20 flex items-center justify-center rounded-full bg-brand-green">
        <FaOpencart className="w-10 h-10 text-white" />
      </div>

      {/* Title */}
      <h2 className="text-3xl font-semibold mb-2">Your cart is empty</h2>
      <p className="text-gray-700 text-xl md:text-2xl mb-8">
        Looks like you haven&apos;t added anything yet.
      </p>

      {/* Buttons */}
      <div className="flex items-center gap-4">
        {/* GO BACK BUTTON */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 px-6 py-3 border-2 border-brand-green rounded-full text-lg transition"
        >
          <FiArrowLeft className="w-5 h-5" />
          Go Back
        </button>

        {/* CONTINUE SHOPPING */}
        <Link
          href="/shop"
          className="px-8 py-3 bg-brand-green border-2 border-brand-green text-white rounded-full text-lg font-medium"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
