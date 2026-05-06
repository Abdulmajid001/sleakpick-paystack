"use client";
import { useDispatch } from "react-redux";
import { addItem, deleteItem } from "@/app/cart/cartSlice";
import { FaWhatsapp } from "react-icons/fa";

export function AddToCartBtn({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    const {
      id,
      name,
      image,
      brand,
      price,
      quantity,
      selectedColor,
      selectedSize,
    } = product;

    const newItem = {
      id,
      name,
      price,
      quantity,
      totalPrice: price * quantity,
      brand,
      selectedColor,
      selectedSize,
      image,
    };
    dispatch(addItem(newItem));
  };

  return (
    <button
      onClick={() => handleAddToCart(product)}
      className="px-6 py-4 rounded-full bg-brand-green text-white text-xl font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
    >
      Add to Cart
    </button>
  );
}

export function RemoveFromCartBtn({ productId }) {
  const dispatch = useDispatch();

  return (
    <button
      onClick={() => dispatch(deleteItem(productId))}
      className="px-6 py-4 rounded-full bg-red-400 text-white text-xl font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
    >
      Remove from Cart
    </button>
  );
}

export function BuyOnWhatsAppBtn() {
  return (
    <button className="px-6 py-4 rounded-full border border-brand-green text-brand-green text-xl font-semibold flex items-center gap-3">
      <FaWhatsapp className="text-2xl md:text-3xl text-brand-green cursor-pointer" />
      Order via WhatsApp (coming soon)
    </button>
  );
}
