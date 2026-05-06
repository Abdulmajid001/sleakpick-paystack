"use client";
import { useTransition } from "react";
import { cancelOrder } from "../_lib/actions";

function CancelButton({ id }) {
  const [isPending, startTransition] = useTransition();

  function handleCancel() {
    const confirmed = confirm(
    "Are you sure you want to cancel this order?"
  );

if (!confirmed) return;
    startTransition(() => cancelOrder(id));
  }

  return (
    <button
      onClick={handleCancel}
      disabled={isPending}
      className="bg-brand-green px-4 py-1 text-lg md:text-xl rounded-full text-brand-light cursor-pointer hover:bg-brand-green/90 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
    >
      {isPending ? "Cancelling" : "Cancel Order"}
    </button>
  );
}

export default CancelButton;
