"use client";

import { useState } from "react";
// import AddToCartBtn from "./AddToCartBtn";
// import RemoveFromCartBtn from "./RemoveFromCartBtn";
import { useSelector } from "react-redux";
import { getCartItemQuantity } from "@/app/cart/cartSlice";
import {
  BuyOnWhatsAppBtn,
  RemoveFromCartBtn,
  AddToCartBtn,
} from "./CartButtons";
import UpdateItemQuantity from "./UpdateItemQuantity";
import { formatCurrency } from "@/app/_lib/utils/helpers";
import { p } from "framer-motion/client";

export default function ProductDetails({ product }) {
  const { id, name, price, description, sizes, colors, brand, image } = product;

  const currentQuantity = useSelector(getCartItemQuantity(id));
  const isInCart = currentQuantity > 0;

  const [selectedCol, setSelectedCol] = useState(colors?.[0]);
  const [selectedSize, setSelectedSize] = useState(null);

  console.log("product:", product);

  const addedProduct = {
    id,
    name,
    price,
    quantity: 1,
    selectedColor: selectedCol,
    selectedSize,
    brand,
    image,
  };

  return (
    <>
      {/* Category */}
      {/* <p className="text-gray-500 text-xl">{product.category}</p> */}

      {/* Title */}
      <h1 className="text-4xl font-bold">{name}</h1>

      {/* Description */}
      <div className="pt-6 ">
        <h3 className="text-xl font-semibold mb-3">Product Description</h3>
        <p className="text-lg text-gray-700 leading-relaxed">{description}</p>
      </div>

      {/* Price */}
      <p className="text-3xl font-semibold">{formatCurrency(price)}</p>

      {/* Features */}
      <div>
        <h3 className="text-xl font-semibold mb-3">Key Features</h3>
        <ul className="list-disc pl-6 text-lg text-gray-700 space-y-2">
          {product.features.map((feat, i) => (
            <li key={i}>{feat}</li>
          ))}
        </ul>
      </div>

      {/* Brand */}
      {/* <p className="text-lg text-gray-600">{product.brand}</p> */}

      {/* Color Selector */}
      <div>
        <h3 className="text-xl font-semibold mb-3">Color</h3>
        {/* <ColorSelector colors={product.colors} /> */}
        <div className="flex gap-3">
          {colors?.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedCol(color)}
              className={`w-10 h-10 rounded-full border-2 ${
                selectedCol === color ? "border-black" : "border-gray-300"
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Size Selector */}
      <div>
        <h3 className="text-xl font-semibold mb-3">Size</h3>
        <p>
          {!selectedSize && (
            <span className="text-red-500">Please select a size</span>
          )}
        </p>
        <div
          className={`flex flex-wrap gap-3 ${
            !selectedSize && "border border-red-500 p-3 rounded-full"
          }`}
        >
          {sizes?.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-6 py-3 rounded-full text-xl border ${
                selectedSize === size
                  ? "bg-black text-white border-black"
                  : "bg-white text-black border-gray-300"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity Selector */}
      {isInCart && (
        <UpdateItemQuantity quantity={currentQuantity} itemId={id} />
      )}

      {/* Buttons */}
      <div
        className={`flex flex-col md:flex-row gap-4 justify-center ${
          !selectedSize && "hidden"
        }`}
      >
        {!isInCart && <AddToCartBtn product={addedProduct} />}
        {isInCart && <RemoveFromCartBtn productId={addedProduct.id} />}
        <BuyOnWhatsAppBtn />
      </div>

      {/* Delivery / Return */}
      <div className="pt-6 border-t">
        <h3 className="text-xl font-semibold mb-3">Delivery & Returns</h3>
        <p className="text-lg text-gray-700">
          Super fast delivery in 24–48 hours only within Lagos. Free returns
          within 10 days of purchase.
        </p>
      </div>
    </>
  );
}
