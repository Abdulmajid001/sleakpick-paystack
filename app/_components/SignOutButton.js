import { HiArrowRightOnRectangle } from "react-icons/hi2";
import { signOutAction } from "../_lib/actions";

function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button className="flex items-center gap-2 text-lg md:text-xl bg-brand-green py-2 px-6 text-white rounded-full cursor-pointer">
        <HiArrowRightOnRectangle className="text-2xl text-red-500" />
        <span className=" ">Log out</span>
      </button>
    </form>
  );
}

export default SignOutButton;
