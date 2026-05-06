import Hero from "./_sections/Hero";
import Categories from "./_sections/Categories";
import FeaturedProducts from "./_sections/FeaturedProducts";
import NewArrivals from "./_sections/NewArrivals";
import Gallery from "./_sections/Gallery";
import { Suspense } from "react";
import ListSkeleton from "./_components/ListSkeleton";

function page() {
  return (
    <>
      <Hero />
      <Categories />
      <Suspense fallback={<ListSkeleton length={4} />}>
        <FeaturedProducts />
      </Suspense>
      <NewArrivals />
      <Gallery />
    </>
  );
}

export default page;
