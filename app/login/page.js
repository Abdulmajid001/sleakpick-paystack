import Image from "next/image";
import SignInAndOutButton from "../_components/SignInAndOutButton";
import { signInAction } from "../_lib/actions";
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
        <h2 className="text-xl sm:text-3xl font-bold">
          Sign in to access your account
        </h2>
        <p className="text-lg sm:text-2xl">
          Sign in to Sleakpick using your Google account
        </p>
        <p>
          By cintinuing, you agree to Sleakpick{" "}
          <Link className="text-blue-500 font-semibold" href="/company/terms">
            condition of use{" "}
          </Link>
        </p>
        <SignInAndOutButton
          action={signInAction}
          label="Continue with Google"
        />
      </div>
    </div>
  );
}
