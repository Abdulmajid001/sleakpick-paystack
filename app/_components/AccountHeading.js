import React from "react";
import { HiOutlineEnvelopeOpen } from "react-icons/hi2";
import SignOutButton from "./SignOutButton";
import { auth } from "../_lib/auth";

async function AccountHeading() {
  const session = await auth();

  const firstName = session?.user.name.split(" ")[0];

  return (
    <div className="flex gap-8 md:gap-10 items-center mb-15">
      <img
        src={session?.user?.image}
        alt="user's avatar"
        className="w-20 h-20 sm:w-30 sm:h-30 rounded-full"
        referrerPolicy="no-referrer"
      />
      <div className="flex flex-col gap-3 ">
        <h2 className="font-bold text-2xl sm:text-3xl me:text-4xl">
          Hello, {firstName}
        </h2>
        {/* <p className="flex gap-2 items-center ">
          <HiOutlineEnvelopeOpen className="text-3xl" />
          <p className="font-xl sm:text-2xl font-semibold">
            {session?.user?.email}
          </p>
        </p> */}
      </div>
      <div className=" ml-auto flex gap-3 items-center">
        <SignOutButton />
      </div>
    </div>
  );
}

export default AccountHeading;
