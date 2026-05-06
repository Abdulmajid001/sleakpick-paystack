
import ListSkeleton from "../_components/ListSkeleton";
import { Suspense } from "react";
import AllProductComp from "../_components/AllProductComp";

function Page() {

  return (
    <section className="max-w-[130rem] items-center mx-auto text-center py-[9.6rem] px-[2rem] md:px-[4.6rem]">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop Our Collection</h1>
      <Suspense fallback={<ListSkeleton />}>
        <AllProductComp />
      </Suspense>
    </section>
  )
}

export default Page