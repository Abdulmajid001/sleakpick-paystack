import { FaFacebook, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-green text-gray-100 py-16 px-6 md:px-20 pb-[9rem] md:pb-[4rem]">
      <div className="max-w-[130rem] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-20">
        {/* Brand Section */}
        <Link href="/" className="inline-block">
          <Image src="/logo.png" alt="sleakpick logo" width={60} height={60} />
        </Link>

        {/* SHOP */}
        <div>
          <h3 className="text-2xl font-semibold mb-5 text-white">Shop</h3>
          <ul className="space-y-3 text-xl text-gray-200">
            <li>
              <Link
                href="/shop"
                className="hover:text-white hover:underline underline-offset-4 transition-all"
              >
                All Sneakers
              </Link>
            </li>
            <li>
              <Link
                href=""
                className="hover:text-white hover:underline underline-offset-4 transition-all"
              >
                New Arrivals
              </Link>
            </li>
            <li>
              <Link
                href=""
                className="hover:text-white hover:underline underline-offset-4 transition-all"
              >
                Graduation Edition
              </Link>
            </li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="text-2xl font-semibold mb-5 text-white">Support</h3>
          <ul className="space-y-3 text-xl text-gray-200">
            <li>
              <Link
                href="/support/faqs"
                className="hover:text-white hover:underline underline-offset-4 transition-all"
              >
                FAQs
              </Link>
            </li>
            <li>
              <Link
                href="/support/shipping-and-returns"
                className="hover:text-white hover:underline underline-offset-4 transition-all"
              >
                Shipping & Returns
              </Link>
            </li>
            <li>
              <Link
                href="/support/track-order"
                className="hover:text-white hover:underline underline-offset-4 transition-all"
              >
                Track Order
              </Link>
            </li>
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="text-2xl font-semibold mb-5 text-white">Company</h3>
          <ul className="space-y-3 text-xl text-gray-200">
            <li>
              <Link
                href="/company/about"
                className="hover:text-white hover:underline underline-offset-4 transition-all"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/company/privacy-policy"
                className="hover:text-white hover:underline underline-offset-4 transition-all"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/company/terms"
                className="hover:text-white hover:underline underline-offset-4 transition-all"
              >
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/20 mt-16 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Social Icons */}
        <div className="flex gap-6 text-3xl">
          {[FaFacebook, FaInstagram, FaTwitter, FaTiktok].map((Icon, i) => (
            <Icon
              key={i}
              className="cursor-pointer hover:text-white hover:scale-110 transition-transform duration-200"
            />
          ))}
        </div>

        {/* Copyright */}
        <p className="text-xl text-gray-200 text-center">
          <span className="font-semibold text-white">Sneakpick</span>. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
