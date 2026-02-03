"use client";

import React from "react";
import CategoriesMarquee from "./CategoriesMarquee";

const Hero = () => {
  return (
    <section className="mx-6">
      {/* HERO CARD */}
      <div className="max-w-7xl mx-auto mt-10">
        <div
          className="
            relative rounded-3xl
            border border-orange-200/60
            bg-linear-to-br from-orange-50 via-white to-orange-100
            shadow-lg
            px-6 sm:px-10 lg:px-14
            py-12 sm:py-14
          "
        >
          {/* Content */}
          <div className="max-w-3xl mx-auto text-center">
            <h1
              className="
                text-3xl sm:text-4xl md:text-5xl
                font-semibold text-slate-900
                leading-tight
              "
            >
              Festovee — India’s Trusted{" "}
              <span className="text-[#ea8813ff]">B2B E-Commerce Store</span>
            </h1>

            <p className="mt-5 text-slate-600 text-sm sm:text-base leading-relaxed">
              Empowering customers, distributors, and brands through seamless
              B2C, omnichannel, exports, and distribution.
            </p>

            <p className="mt-2 text-slate-500 text-sm">
              Building global opportunities from Indian manufacturing.
            </p>

            {/* Primary CTA */}
            <div className="mt-8">
              <button
                className="
                  inline-flex items-center justify-center
                  rounded-full
                  bg-[#ea8813ff] text-white
                  px-7 py-3
                  font-medium
                  transition
                  hover:bg-[#d97706]
                  active:bg-[#c2410c]
                  hover:scale-103
                  active:scale-95
                "
              >
                Know More
              </button>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div
          className="
            grid grid-cols-2 sm:grid-cols-4
            gap-6 sm:gap-8
            mt-10
            text-center
          "
        >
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

/* ---------------- Stats ---------------- */

function Stat({ value, label }) {
  return (
    <div>
      <div className="text-2xl sm:text-3xl font-semibold text-[#ea8813ff]">
        {value}
      </div>
      <div className="mt-1 text-sm text-slate-600">{label}</div>
    </div>
  );
}
