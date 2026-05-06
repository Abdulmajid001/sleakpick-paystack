"use client";
import {
  decreaseItemQuantity,
  increaseItemQuantity,
} from "@/app/cart/cartSlice";
import { useDispatch } from "react-redux";

export default function UpdateItemQuantity({ quantity, itemId }) {
  const dispatch = useDispatch();
  //   console.log(itemId, quantity);
  return (
    <div>
      <h3 className="text-xl font-semibold mb-3">Quantity</h3>
      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(decreaseItemQuantity(itemId))}
          className="w-10 h-10 text-xl border rounded-full flex items-center justify-center"
        >
          -
        </button>
        <p className="text-2xl font-semibold">{quantity}</p>
        <button
          onClick={() => dispatch(increaseItemQuantity(itemId))}
          className="w-10 h-10 text-xl border rounded-full flex items-center justify-center"
        >
          +
        </button>
      </div>
    </div>
  );
}
