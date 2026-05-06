"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import Button from "../_components/Button";
import Image from "next/image";

export default function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-subtitle", {
        y: 40,
        opacity: 0,
        duration: 0.8,
      })
        .from(
          ".hero-title",
          {
            y: 60,
            opacity: 0,
            duration: 1,
          },
          "-=0.4",
        )
        .from(
          ".hero-image",
          {
            scale: 0.85,
            opacity: 0,
            rotate: -5,
            duration: 1,
          },
          "-=0.6",
        )
        .from(
          ".hero-btn",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.5",
        );
    }, heroRef);

    return () => ctx.revert(); // cleanup
  }, []);

  return (
    <section
      ref={heroRef}
      className="max-w-[130rem] items-center mx-auto text-center py-[9.6rem] px-[2rem] md:px-[4.6rem]"
    >
      <div className="flex flex-col gap-10 justify-center items-center lg:gap-12">
        <h2 className="hero-subtitle text-4xl md:text-5xl tracking-widest">
          Browse Our Collections.
        </h2>

        <h1 className="hero-title text-6xl md:text-7xl lg:text-8xl font-bold">
          Step Into Your Next Chapter
        </h1>
      </div>

      {/* image container */}
      <div className="hero-image relative aspect-square w-[65%] md:w-[40%] mx-auto my-[4rem]">
        <Image
          fill
          src="/nike-air-hero.png"
          alt="Sleakpick hero image"
          className="object-contain"
        />
      </div>

      <div className="hero-btn mt-4">
        <Button text="Shop now →" href="/shopS" />
      </div>
    </section>
  );
}

// import Button from "../_components/Button";
// import Image from "next/image";

// export default function Hero() {
//   return (
//     <section className="max-w-[130rem] items-center mx-auto text-center py-[9.6rem] px-[2rem] md:px-[4.6rem]">
//       <div className="flex flex-col gap-10 justify-center items-center lg:gap-12">
//         <h2 className="text-4xl md:text-5xl tracking-widest">
//           Browse Our Collections.
//         </h2>
//         <h1 className="text-6xl md:text-7xl md:text-8xl lg:text-8xl font-bold">
//           Step Into Your Next Chapter
//         </h1>
//       </div>
//       {/* image container */}
//       <div className="relative aspect-square w-[65%] md:w-[40%] mx-auto my-[4rem]">
//         <Image
//           fill
//           src="/nike-air-hero.png"
//           alt="Sleakpick hero image"
//           className="object-contain"
//         />
//       </div>
//       <div className="mt-4">
//         <Button text="Shop now &rarr;" href="#product" />
//       </div>
//     </section>
//   );
// }
