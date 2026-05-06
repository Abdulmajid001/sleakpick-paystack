"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SiNike, SiAdidas, SiPuma, SiNewbalance, SiReebok } from "react-icons/si";

const brands = [
  { name: "All", icon: null, href: "/shop" },
  { name: "Nike", icon: <SiNike />, href: "/shop/nike" },
  { name: "Adidas", icon: <SiAdidas />, href: "/shop/adidas" },
  { name: "Puma", icon: <SiPuma />, href: "/shop/puma" },
  { name: "New Balance", icon: <SiNewbalance />, href: "/shop/newbalance" },
  { name: "Reebok", icon: <SiReebok />, href: "/shop/reebok" },
];

export default function BrandNav() {
  const pathname = usePathname()

  return (
      <div
        className="flex items-center gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent py-4 mb-6"
      >
        {brands.map((brand) => {
          const isActive = pathname === brand.href;
          return (
            <Link
              href={brand.href}
              key={brand.name}
              className={`flex items-center gap-2 px-6 py-3 rounded-full min-w-max transition-all duration-300 snap-center cursor-pointer
                ${
                  isActive
                    ? "bg-brand-green text-brand-light"
                    : "border border-brand-green text-dark"
                }`}
            >
              {brand.icon && (
                <span
                  className={`text-2xl ${
                    isActive ? "text-white" : "text-gray-700"
                  }`}
                >
                  {brand.icon}
                </span>
              )}
              <span className="font-semibold text-base">{brand.name}</span>
            </Link>
          );
        })}
      </div>
  );
}



