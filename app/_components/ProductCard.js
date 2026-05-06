import Image from "next/image";
import Link from "next/link";
import React from "react";
import { formatCurrency } from "../_lib/utils/helpers";

export default function ProductCard({ product }) {
  const { id, image, name, brand, price } = product;

  return (
    <div className="flex-shrink-0 bg-white rounded-2xl shadow-lg overflow-hidden text-xl">
      {/* Image area */}
      <div className="aspect-square relative w-full h-64 md:h-80 lg:h-96 overflow-hidden">
        <Image src={image} alt={name} fill className="object-cover" />

        {/* Top-left badge */}
        {/* <div className="absolute left-3 top-3 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold">
            Best Seller
          </div> */}
      </div>

      {/* Card body */}
      <div className="p-4 text-left">
        <h3 className="font-semibold mb-2">{name}</h3>
        <div className="flex justify-between pb-4">
          <p className="opacity-60 mb-3">{brand}</p>

          <div className="font-semibold text-xl md:text-2xl">
            {formatCurrency(price)}
          </div>
        </div>
        <Link
          href={`/products/${id}`}
          className="ml-auto inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm md:text-xl shadow-md"
        >
          Buy Now
        </Link>
      </div>
    </div>
  );
}
