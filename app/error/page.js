import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="flex flex-col gap-10 mt-10 items-center">
        {/* <div className="bg-brand-green p-10 rounded-full"> */}
        <div className="relative w-[7rem] h-[7rem] lg:w-[10rem] lg:h-[10rem]">
          <Image
            fill
            className="object-cover"
            src="/logo.png"
            alt="sleakpick logo"
          />
        </div>
        {/* </div> */}
        <h2 className="text-xl text-red-800 sm:text-3xl font-bold">
          There was an error during sign in
        </h2>
        <Link
          href="/"
          className="text-xl sm:text-2xl bg-brand-green text-white rounded-full px-10 py-6 font-medium cursor-pointer"
        >
          Go to homepage
        </Link>
      </div>
    </div>
  );
}
