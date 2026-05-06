import React, { Suspense } from "react";
import CheckoutLayer from "./CheckoutLayer";
import ListSkeleton from "../_components/ListSkeleton";

export const metadata = {
  title: "Checkout",
  robots: {
    index: false,
    follow: false,
  },
};

function page() {
  return (
    <Suspense fallback={<ListSkeleton length={1} />}>
      <CheckoutLayer />
    </Suspense>
  );
}

export default page;
