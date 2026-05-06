"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

function AccountTab() {
  const pathname = usePathname();
  return (
    <div className="flex justify-start">
      <div className="flex border border-brand-green p-1 rounded-full gap-2">
        {[
          { name: "Orders", href: "/account" },
          { name: "Profile", href: "/account/profile" },
        ].map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.name}
              href={tab.href}
              className={`px-8 py-3 text-xl font-semibold rounded-full transition-all ${
                active ? "bg-brand-green text-white shadow-md" : "text-gray-700"
              }`}
            >
              {tab.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default AccountTab;
