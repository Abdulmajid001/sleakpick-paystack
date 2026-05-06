"use client";
import Image from "next/image";
import Link from "next/link";
import { FaOpencart } from "react-icons/fa";
import { useSelector } from "react-redux";
import { getTotalCartQuantity } from "../cart/cartSlice";

function Header() {
  const cartQuantity = useSelector(getTotalCartQuantity);
  return (
    <header className="max-w-[130rem] fixed top-0 left-1/2 -translate-x-1/2 px-[2rem] sm:px-[4.8rem] flex justify-between items-center w-full z-50 transition-all duration-300 text-xl sm:text-2xl md:text-semibold md:text-3xl h-[7rem] bg-brand-orange">
      <Link href="/">
        <Image
          src="/sleakpick-logo.png"
          alt="sleakpick logo"
          width={150}
          height={70}
        />
      </Link>

      <nav className="hidden md:flex">
        <ul className="flex gap-10 md:gap-20 items-center">
          <li>
            <Link
              href="/shop"
              className="hover:underline underline-offset-4 transition-all"
            >
              Shop
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="hover:underline underline-offset-4 transition-all"
            >
              Contact
            </Link>
          </li>
          <li>
            <Link
              href="/account"
              className="hover:underline underline-offset-4 transition-all"
            >
              Account
            </Link>
          </li>
        </ul>
      </nav>

      <Link
        className="relative p-3 rounded-full bg-brand-green/15 backdrop-blur-lg shadow-lg"
        href="/cart"
      >
        <FaOpencart className="text-5xl" />
        {cartQuantity > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full text-xl w-6 h-6 flex items-center justify-center">
            {cartQuantity}
          </span>
        )}
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-sm flex items-center justify-center">
          cart
        </span>
      </Link>
    </header>
  );
}

export default Header;
