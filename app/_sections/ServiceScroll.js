// // import React from "react";

// export default function ServiceScroll({ items }) {
// //   const serviceItems = [
// //   "Designing",
// //   "Graphics",
// //   "Animations",
// //   "Web UI",
// //   "Prototyping",
// // ];

//   return (
//     <section className="border-t border-b border-gray-300/70 max-w-[130rem] mx-auto relative w-full overflow-hidden bg-brand-light py-4">
//       {/* Marquee Wrapper */}
//       <div className="relative">
//         {/* Left Fade */}
//         <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-brand-light to-transparent z-10" />
//         {/* Right Fade */}
//         <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-brand-light to-transparent z-10" />

//         {/* Marquee Track */}
//         <div className="flex gap-8 whitespace-nowrap group">
//           <MarqueeRow items={items} />
//           <MarqueeRow items={items} ariaHidden />
//         </div>
//       </div>

//       {/* Animation Styles */}
//       <style>{`
//         @keyframes marquee {
//           0%   { transform: translateX(0); }
//           100% { transform: translateX(-50%); }
//         }
//         .marquee {
//           animation: marquee 40s linear infinite;
//         }
//         .group:hover .marquee {
//           animation-play-state: paused;
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .marquee { animation: none; }
//         }
//       `}</style>
//     </section>
//   );
// }


// function MarqueeRow({ items, ariaHidden = false }) {
//   return (
//     <div
//       className="marquee flex min-w-max shrink-0 items-center gap-8 px-6"
//       aria-hidden={ariaHidden}
//     >
//       {[...Array(2)].map((_, i) => (
//         <ul key={i} className="flex items-center gap-8">
//           {items.map((text, idx) => (
//             <li
//               key={`${i}-${idx}`}
//               className="text-7xl sm:text-19xl font-semibold tracking-wide text-gray-400/90"
//             >
//               {text}
//               <span className="mx-6 align-middle text-gray-300/70"> ✦</span>
//             </li>
//           ))}
//         </ul>
//       ))}
//     </div>
//   );
// }
