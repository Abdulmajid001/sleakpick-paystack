"use client";
import Image from "next/image";
import { FiX } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { deleteItem } from "../cart/cartSlice";
import UpdateItemQuantity from "../products/_components/UpdateItemQuantity";
import { formatCurrency } from "../_lib/utils/helpers";

export default function CartItem({ item }) {
  const {
    id,
    name,
    price,
    quantity,
    totalPrice,
    selectedColor,
    selectedSize,
    brand,
    image,
  } = item;

  const dispatch = useDispatch();

  return (
    <div className="w-full bg-white rounded-2xl p-5 mb-6 flex items-center gap-4 md:gap-6 shadow-sm">
      {/* IMAGE */}
      <div className="relative rounded-xl overflow-hidden w-40 h-40 md:w-50 md:h-50 bg-gray-50">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover w-full h-full"
        />
      </div>

      {/* CONTENT */}
      <div className="flex-1">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            {/* NAME + BRAND */}
            <div className="flex items-center gap-5 flex-wrap">
              <h3 className="text-2xl font-semibold text-left">{name}</h3>
              <span className="text-gray-500 text-base font-medium tracking-wide">
                {" "}
                ({brand}){" "}
              </span>
            </div>

            {/* COLOR + SIZE */}
            <p className="text-left text-xl text-gray-500 mt-1">
              {selectedColor && <span>Color: {selectedColor} · </span>}
              {selectedSize && <span>Size: {selectedSize}</span>}
            </p>
          </div>

          {/* REMOVE */}
          <button
            onClick={() => dispatch(deleteItem(id))}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
          >
            <FiX className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          {/* PRICE */}
          <div>
            <div className="text-left text-2xl">
              {formatCurrency(totalPrice)}
            </div>
            <div className="text-xl text-gray-500">
              ({formatCurrency(price)}/item)
            </div>
          </div>

          {/* QUANTITY CONTROL */}
          <UpdateItemQuantity quantity={quantity} itemId={id} />
        </div>
      </div>
    </div>
  );
}
