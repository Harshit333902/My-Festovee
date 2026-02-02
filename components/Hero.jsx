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
