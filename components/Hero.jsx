// "use client";
// import { assets } from "@/assets/assets";
// import { ArrowRightIcon, ChevronRightIcon } from "lucide-react";
// import Image from "next/image";
// import React from "react";
// import CategoriesMarquee from "./CategoriesMarquee";

// const Hero = () => {
//   const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";

//   return (
//     <div className="mx-6">
//       <div className="flex max-xl:flex-col gap-8 max-w-7xl mx-auto my-10">
//         <div className="relative flex-1 flex flex-col bg-green-200 rounded-3xl xl:min-h-100 group">
//           <div className="p-5 sm:p-16">
//             <div className="inline-flex items-center gap-3 bg-green-300 text-green-600 pr-4 p-1 rounded-full text-xs sm:text-sm">
//               <span className="bg-green-600 px-3 py-1 max-sm:ml-1 rounded-full text-white text-xs">
//                 NEWS
//               </span>{" "}
//               Free Shipping on Orders Above ₹100!{" "}
//               <ChevronRightIcon
//                 className="group-hover:ml-2 transition-all"
//                 size={16}
//               />
//             </div>
//             <h2 className="text-3xl sm:text-5xl leading-[1.2] my-3 font-medium bg-linear-to-r from-slate-600 to-[#A0FF74] bg-clip-text text-transparent max-w-xs  sm:max-w-md">
//               Gadgets you'll love. Prices you'll trust.
//             </h2>
//             <div className="text-slate-800 text-sm font-medium mt-4 sm:mt-8">
//               <p>Starts from</p>
//               <p className="text-3xl">{currency}4.90</p>
//             </div>
//             <button className="bg-slate-800 text-white text-sm py-2.5 px-7 sm:py-5 sm:px-12 mt-4 sm:mt-10 rounded-md hover:bg-slate-900 hover:scale-103 active:scale-95 transition">
//               LEARN MORE
//             </button>
//           </div>
//           <Image
//             className="sm:absolute bottom-0 right-0 md:right-10 w-full sm:max-w-sm"
//             src={assets.hero_model_img}
//             alt=""
//           />
//         </div>
//         <div className="flex flex-col md:flex-row xl:flex-col gap-5 w-full xl:max-w-sm text-sm text-slate-600">
//           <div className="flex-1 flex items-center justify-between w-full bg-orange-200 rounded-3xl p-6 px-8 group">
//             <div>
//               <p className="text-3xl font-medium bg-linear-to-r from-slate-800 to-[#FFAD51] bg-clip-text text-transparent max-w-40">
//                 Best products
//               </p>
//               <p className="flex items-center gap-1 mt-4">
//                 View more{" "}
//                 <ArrowRightIcon
//                   className="group-hover:ml-2 transition-all"
//                   size={18}
//                 />{" "}
//               </p>
//             </div>
//             <Image className="w-35" src={assets.hero_product_img1} alt="" />
//           </div>
//           <div className="flex-1 flex items-center justify-between w-full bg-blue-200 rounded-3xl p-6 px-8 group">
//             <div>
//               <p className="text-3xl font-medium bg-linear-to-r from-slate-800 to-[#78B2FF] bg-clip-text text-transparent max-w-40">
//                 20% discounts
//               </p>
//               <p className="flex items-center gap-1 mt-4">
//                 View more{" "}
//                 <ArrowRightIcon
//                   className="group-hover:ml-2 transition-all"
//                   size={18}
//                 />{" "}
//               </p>
//             </div>
//             <Image className="w-35" src={assets.hero_product_img2} alt="" />
//           </div>
//         </div>
//       </div>
//       <CategoriesMarquee />
//     </div>
//   );
// };

// export default Hero;

"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CategoriesMarquee from "./CategoriesMarquee";

const Hero = () => {
  return (
    <section className="mx-6">
      {/* HERO CARD */}
      <div className="max-w-7xl mx-auto mt-10">
        <div
          className="
            relative rounded-3xl
            border border-green-200/60
            bg-linear-to-br from-green-50 via-white to-green-100
            shadow-lg px-6 sm:px-10 py-14
          "
        >
          {/* Navigation arrows (visual only) */}
          {/* <button
            aria-label="Previous"
            className="
              hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2
              w-10 h-10 items-center justify-center rounded-full
              bg-white border border-green-200 text-green-700
              hover:bg-green-50 transition
            "
          >
            <ChevronLeft size={18} />
          </button> */}

          {/* <button
            aria-label="Next"
            className="
              hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2
              w-10 h-10 items-center justify-center rounded-full
              bg-white border border-green-200 text-green-700
              hover:bg-green-50 transition
            "
          >
            <ChevronRight size={18} />
          </button> */}

          {/* Content */}
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 leading-tight">
              Festovee — India’s Trusted{" "}
              <span className="text-green-600">B2B E-Commerce Store</span>
            </h1>

            <p className="mt-5 text-slate-600 text-sm sm:text-base leading-relaxed">
              Empowering customers, distributors, and brands through seamless
              B2C, omnichannel, exports, and distribution.
            </p>

            <p className="mt-2 text-slate-500 text-sm">
              Building global opportunities from Indian manufacturing.
            </p>

            <div className="mt-8">
              <button
                className="
                  inline-flex items-center justify-center
                  rounded-lg bg-green-600 px-7 py-3
                  text-white font-medium
                  hover:bg-green-700 active:scale-95 transition
                "
              >
                Know More
              </button>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 text-center">
          <Stat value="5+" label="Countries we’re active in" />
          <Stat value="1 thousand+" label="Factories Trust Us" />
          <Stat value="100+" label="Product categories" />
          <Stat value="10,000+" label="Products" />
        </div>
      </div>

      {/* CATEGORIES MARQUEE */}
      <div className="mt-10">
        <CategoriesMarquee />
      </div>
    </section>
  );
};

export default Hero;

/* ---------------- Components ---------------- */

function Stat({ value, label }) {
  return (
    <div>
      <div className="text-2xl sm:text-3xl font-semibold text-green-600">
        {value}
      </div>
      <div className="mt-1 text-sm text-slate-600">{label}</div>
    </div>
  );
}
