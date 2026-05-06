import Image from "next/image";
import Heading from "../_components/Heading";
import Link from "next/link";
import ProductCard from "../_components/ProductCard";
import { getFeaturedProducts } from "../_lib/api-products";
import { cacheLife } from "next/cache";

// const featuredProducts = [
//   {
//     id: 1,
//     image:
//       "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/Ralph_Sampson_Low.jpg",
//     name: "Air Max Runner",
//     brand: "Nike",
//     price: 120,
//   },
//   {
//     id: 2,
//     image:
//       "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/Ralph_Sampson_Low.jpg",
//     name: "Ultraboost Light",
//     brand: "Adidas",
//     price: 140,
//   },
//   {
//     id: 3,
//     image:
//       "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/Ralph_Sampson_Low.jpg",
//     name: "Classic Leather",
//     brand: "Reebok",
//     price: 95,
//   },
//   {
//     id: 4,
//     image:
//       "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/Ralph_Sampson_Low.jpg",
//     name: "RS-X Sneakers",
//     brand: "Puma",
//     price: 110,
//   },
//   {
//     id: 5,
//     image:
//       "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/Ralph_Sampson_Low.jpg",
//     name: "Chuck Taylor High",
//     brand: "Converse",
//     price: 75,
//   },
//   {
//     id: 6,
//     image:
//       "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/Ralph_Sampson_Low.jpg",
//     name: "Old Skool",
//     brand: "Vans",
//     price: 85,
//   },
//   {
//     id: 7,
//     image:
//       "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/Ralph_Sampson_Low.jpg",
//     name: "Gel-Kayano 30",
//     brand: "ASICS",
//     price: 160,
//   },
//   {
//     id: 8,
//     image:
//       "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/Ralph_Sampson_Low.jpg",
//     name: "Fresh Foam 1080",
//     brand: "New Balance",
//     price: 150,
//   },
//   {
//     id: 9,
//     image:
//       "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/Ralph_Sampson_Low.jpg",
//     name: "Wave Rider 27",
//     brand: "Mizuno",
//     price: 130,
//   },
//   {
//     id: 10,
//     image:
//       "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/Ralph_Sampson_Low.jpg",
//     name: "Cloud 5",
//     brand: "On Running",
//     price: 140,
//   },
// ];

export default async function FeaturedSection() {
  "use cache";
  cacheLife("minutes"); // cache for 60 seconds

  const featuredProducts = await getFeaturedProducts();
  return (
    <section className="max-w-[130rem] m-auto py-[6rem] px-[2rem] md:px-[6rem]">
      <Heading
        h="Featured Products"
        p="Explore our most popular sneakers this season"
        hClass="text-brand-dark text-center"
        pClass="text-brand-dark text-center"
      />

      {/* Horizontal scroll container */}
      <div className="flex gap-6 overflow-x-auto scroll-smooth pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-500 transition-colors">
        {featuredProducts.map((product, index) => (
          <ProductCard product={product} key={index} />
        ))}
      </div>
    </section>
  );
}
