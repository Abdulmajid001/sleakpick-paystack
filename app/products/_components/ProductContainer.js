import ProductMedia from "./ProductMedia";
import { cacheLife } from "next/cache";
import { getProduct } from "@/app/_lib/api-products";
import ProductDetails from "./ProductDetails";

// async function getProduct(id) {
//   return {
//     id,
//     name: "Nike Air Zoom S23",
//     price: 143.5,
//     brand: "Nike",
//     category: "Men's Running Shoes",
//     description:
//       "Lightweight, breathable and designed for speed. The Air Zoom S23 provides premium cushioning and stability for everyday running.",
//     features: [
//       "Breathable mesh upper",
//       "Air Zoom cushioning",
//       "Rubber outsole",
//       "Lightweight design",
//     ],
//     colors: ["#C0C0C0", "#000000", "#8D94A6", "#E2E2E2"],
//     sizes: [8.5, 9, 9.5, 10, 10.5],
//     imageArr: [
//       "/adidas-brown.png",
//       "/nike-air-hero.png",
//       "/nike-blue-1.png",
//       "/nike-blue-2.png",
//     ],
//   };
// }

export default async function ProductContainer({ params }) {
  "use cache";
  cacheLife("minutes"); // Cache for 60 seconds
  const { productId } = await params;

  const product = await getProduct(productId);
  return (
    <div className="space-y-8">
      <ProductMedia images={product?.imgArr} image={product?.image} />
      <ProductDetails product={product} />
    </div>
  );
}
