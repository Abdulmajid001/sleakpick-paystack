import Image from "next/image";
import Heading from "../_components/Heading";
import ProductCard from "../_components/ProductCard";
import { cacheLife } from "next/cache";
import { getNewArrivals } from "../_lib/api-products";

// const newArrivals = [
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

export default async function NewArrivals() {
  "use cache";
  cacheLife("minutes"); // Cache for 60 seconds

  const newArrivals = await getNewArrivals();
  return (
    <section className="max-w-[130rem] m-auto py-[9.6rem] px-[2rem] md:px-[9rem] bg-gray-50">
      {/* Section heading */}
      <Heading
        h="New Arrivals"
        p="Check out the latest sneaker drops this season"
        hClass="text-brand-dark text-center"
        pClass="text-brand-dark text-center"
      />

      {/* Product grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-10 mt-12">
        {newArrivals.map((product, index) => (
          <ProductCard product={product} key={index} />
        ))}
      </div>
    </section>
  );
}
