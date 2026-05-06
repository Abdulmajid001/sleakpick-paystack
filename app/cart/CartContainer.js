"use client";
import { useDispatch, useSelector } from "react-redux";
import CartItem from "../_components/CartItem";
import { clearCart, getCartItems, getTotalCartPrice } from "./cartSlice";
import EmptyCart from "../_components/EmptyCart";
import Link from "next/link";
import { formatCurrency } from "../_lib/utils/helpers";

function CartContainer() {
  const cart = useSelector(getCartItems);
  const totalCartPrice = useSelector(getTotalCartPrice);

  const dispatch = useDispatch();

  if (!cart.length) return <EmptyCart />;

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-left text-3xl font-bold mb-6 text-gray-800 text-center">
        Your Cart
      </h1>
      {cart?.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <div className="bg-white rounded-2xl mt-10 p-6 flex items-center justify-between">
        <h2 className="text-3xl font-semibold text-gray-700">
          Total ({cart?.length} items)
        </h2>
        <p className="text-4xl text-gray-900">
          Total:{formatCurrency(totalCartPrice)}
        </p>
      </div>
      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          className="mt-8 w-full border border-brand-green text-2xl md:text-3xl font-semibold py-5 rounded-full cursor-pointer"
          onClick={() => dispatch(clearCart())}
        >
          Clear Cart
        </button>
        <Link
          href="/checkout"
          className="mt-8 w-full border border-brand-green bg-brand-green text-white text-2xl md:text-3xl font-semibold py-5 rounded-full cursor-pointer"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}

export default CartContainer;
