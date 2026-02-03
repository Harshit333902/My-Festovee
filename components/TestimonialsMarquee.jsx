// "use client";

// import Image from "next/image";
// import React from "react";

// /* ---------------- Testimonials Data ---------------- */

// const testimonials = [
//   {
//     name: "Amit Sharma",
//     role: "Manufacturer • Delhi",
//     quote:
//       "Festovee helped us connect with verified buyers across India. The platform feels professional and reliable.",
//     image: "https://randomuser.me/api/portraits/men/32.jpg",
//   },
//   {
//     name: "Sneha Gupta",
//     role: "Export Partner • Jaipur",
//     quote:
//       "Festovee simplified international buyer discovery for us. It’s built for serious business.",
//     image: "https://randomuser.me/api/portraits/women/44.jpg",
//   },
//   {
//     name: "Rohit Verma",
//     role: "Wholesale Distributor • Mumbai",
//     quote:
//       "We scaled our sourcing operations faster with Festovee. Clean workflows and trusted partners.",
//     image: "https://randomuser.me/api/portraits/men/65.jpg",
//   },
//   {
//     name: "Pooja Mehta",
//     role: "Private Label Brand • Surat",
//     quote:
//       "Transparent systems and verified suppliers make Festovee a dependable platform.",
//     image: "https://randomuser.me/api/portraits/women/68.jpg",
//   },
//   {
//     name: "Ankit Jain",
//     role: "Retail Chain Owner • Bengaluru",
//     quote:
//       "Supplier quality and operational clarity are what impressed us the most.",
//     image: "https://randomuser.me/api/portraits/men/71.jpg",
//   },
// ];

// /* ---------------- Main Component ---------------- */

// const TestimonialsMarquee = () => {
//   return (
//     <section className="relative mx-6 mt-16">
//       <div className="max-w-7xl mx-auto">
//         {/* Heading */}
//         <div className="mb-6 text-center">
//           <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
//             Trusted by <span className="text-[#ea8813ff]">Indian Businesses</span>
//           </h2>
//           <p className="mt-1 text-slate-600 text-sm">
//             Real feedback from manufacturers, exporters, and distributors
//           </p>
//         </div>

//         {/* Marquee Wrapper */}
//         <div className="relative overflow-hidden select-none group py-4">
//           {/* Fade edges */}
//           <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-linear-to-r from-white to-transparent" />
//           <div className="absolute right-0 top-0 h-full w-20 z-10 pointer-events-none bg-linear-to-l from-white to-transparent" />

//           {/* Marquee Track */}
//           <div className="flex min-w-[200%] gap-6 animate-[marqueeScroll_35s_linear_infinite] group-hover:[animation-play-state:paused]">
//             {[...testimonials, ...testimonials, ...testimonials].map(
//               (t, index) => (
//                 <TestimonialItem key={index} {...t} />
//               ),
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialsMarquee;

// /* ---------------- Item Wrapper ---------------- */

// function TestimonialItem(props) {
//   return (
//     <div className="min-w-70 sm:min-w-[320px] flex items-stretch">
//       <TestimonialCard {...props} />
//     </div>
//   );
// }

// /* ---------------- Card ---------------- */

// function TestimonialCard({ name, role, quote, image }) {
//   return (
//     <div className="w-full h-full">
//       {/* Inner scaling container */}
//       <div
//         className="
//           bg-white border border-orange-200/60
//           rounded-xl px-6 py-5
//           shadow-sm
//           transition-all duration-300 ease-out
//           hover:scale-[1.06]
//           hover:shadow-xl
//           hover:border-orange-300
//           hover:z-20
//         "
//       >
//         <p className="text-slate-700 text-sm leading-relaxed mb-4">“{quote}”</p>

//         <div className="flex items-center gap-3">
//           <Image
//             src={image}
//             alt={name}
//             width={40}
//             height={40}
//             className="rounded-full object-cover"
//           />

//           <div>
//             <div className="text-sm font-medium text-slate-900">{name}</div>
//             <div className="text-xs text-orange-700">{role}</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import Image from "next/image";
import React from "react";

/* ---------------- Testimonials Data ---------------- */

const testimonials = [
  {
    name: "Amit Sharma",
    role: "Manufacturer • Delhi",
    quote:
      "Festovee helped us connect with verified buyers across India. The platform feels professional and reliable.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sneha Gupta",
    role: "Export Partner • Jaipur",
    quote:
      "Festovee simplified international buyer discovery for us. It’s built for serious business.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Rohit Verma",
    role: "Wholesale Distributor • Mumbai",
    quote:
      "We scaled our sourcing operations faster with Festovee. Clean workflows and trusted partners.",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Pooja Mehta",
    role: "Private Label Brand • Surat",
    quote:
      "Transparent systems and verified suppliers make Festovee a dependable platform.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Ankit Jain",
    role: "Retail Chain Owner • Bengaluru",
    quote:
      "Supplier quality and operational clarity are what impressed us the most.",
    image: "https://randomuser.me/api/portraits/men/71.jpg",
  },
];

/* ---------------- Main Component ---------------- */

export default function TestimonialsMarquee() {
  return (
    <section className="relative mx-6 mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
            Trusted by{" "}
            <span className="text-[#ea8813ff]">Indian Businesses</span>
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Real feedback from manufacturers, exporters, and distributors
          </p>
        </div>

        {/* Marquee Container */}
        <div className="relative overflow-hidden py-6">
          {/* Gradient Fades */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-white to-transparent" />

          {/* Track */}
          <div className="flex w-max gap-6 animate-marquee group-hover:[animation-play-state:paused]">
            {[...testimonials, ...testimonials].map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Card ---------------- */

function TestimonialCard({ name, role, quote, image }) {
  return (
    <div className="w-[260px] sm:w-[300px] md:w-[320px] flex-shrink-0">
      <div
        className="
          h-full rounded-xl border border-orange-200/60 bg-white
          px-5 py-5
          shadow-sm transition
          hover:-translate-y-1
          hover:shadow-lg
          hover:border-orange-300
        "
      >
        <p className="text-sm leading-relaxed text-slate-700 mb-4 line-clamp-4">
          “{quote}”
        </p>

        <div className="flex items-center gap-3">
          <Image
            src={image}
            alt={name}
            width={40}
            height={40}
            className="rounded-full object-cover"
          />

          <div className="leading-tight">
            <div className="text-sm font-medium text-slate-900">{name}</div>
            <div className="text-xs text-[#d97706]">{role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
