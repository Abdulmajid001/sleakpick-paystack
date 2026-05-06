'use client';

import Image from "next/image";
import { useState } from "react";

export default function ProductMedia({ images, image }) {
  const [mainImage, setMainImage] = useState(image);

  return (
    <div className="space-y-6">
      {/* Main Image */}
      <div className="w-full h-[420px] bg-white rounded-3xl shadow-sm flex justify-center overflow-hidden relative">
        <Image
          src={mainImage}
          alt="Product Preview"
          fill
          className="object-cover"
        />
      </div>

      {/* Thumbnail Gallery */}
      <div className="grid grid-cols-4 gap-4">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setMainImage(img)}
            className="w-full h-24 md:h-50 bg-white rounded-xl shadow-sm overflow-hidden relative 
              hover:ring-2 hover:ring-black/20 transition"
          >
            <Image
              src={img}
              alt="Product Thumbnail"
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
