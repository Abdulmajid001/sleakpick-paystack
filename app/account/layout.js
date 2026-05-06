import AccountTab from "../_components/AccountTab";
import AccountHeading from "../_components/AccountHeading";
import { Suspense } from "react";
import ListSkeleton from "../_components/ListSkeleton";

export default function AccountLayout({ children }) {
  return (
    <div className="max-w-6xl mx-auto py-[9.6rem] md:pt-[12rem] px-[2rem] sm:px-[4.6rem]">
      {/* Modern Tabs */}
      <Suspense fallback={<ListSkeleton length={1} />}>
        <AccountHeading />
      </Suspense>
      <AccountTab />

      {/* Sub-page content */}
      <section className="mt-6">{children}</section>
    </div>
  );
}
