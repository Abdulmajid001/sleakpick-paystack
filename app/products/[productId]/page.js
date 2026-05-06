import { Suspense } from "react";
import ListSkeleton from "@/app/_components/ListSkeleton";
import ProductContainer from "../_components/ProductContainer";

export default function ProductPage(props) {
  return (
    <div className="max-w-[90rem] mx-auto py-[9.6rem] px-[2rem] md:px-[4.6rem]">
      {/* DETAILS SECTION */}
      <Suspense fallback={<ListSkeleton length={1} />}>
        <ProductContainer params={props.params} />
      </Suspense>
    </div>
  );
}
