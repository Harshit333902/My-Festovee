// "use client";
// import { ArrowRight, StarIcon } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { useState } from "react";

// const ProductDescription = ({ product }) => {
//   const [selectedTab, setSelectedTab] = useState("Description");

//   return (
//     <div className="my-18 text-sm text-muted-foreground">
//       {/* Tabs */}
//       <div className="flex border-b border-slate-200 mb-6 max-w-2xl">
//         {["Description", "Reviews"].map((tab, index) => (
//           <button
//             className={`${tab === selectedTab ? "border-b-[1.5px] font-semibold" : "text-slate-400"} px-3 py-2 font-medium`}
//             key={index}
//             onClick={() => setSelectedTab(tab)}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* Description */}
//       {selectedTab === "Description" && (
//         <p className="max-w-xl">{product.description}</p>
//       )}

//       {/* Reviews */}
//       {selectedTab === "Reviews" && (
//         <div className="flex flex-col gap-3 mt-14">
//           {product.rating.map((item, index) => (
//             <div key={index} className="flex gap-5 mb-10">
//               <Image
//                 src={item.user.image}
//                 alt=""
//                 className="size-10 rounded-full"
//                 width={100}
//                 height={100}
//               />
//               <div>
//                 <div className="flex items-center">
//                   {Array(5)
//                     .fill("")
//                     .map((_, index) => (
//                       <StarIcon
//                         key={index}
//                         size={18}
//                         className="text-transparent mt-0.5"
//                         fill={item.rating >= index + 1 ? "#EAB308" : "#D1D5DB"}
//                       />
//                     ))}
//                 </div>
//                 <p className="text-sm max-w-lg my-4">{item.review}</p>
//                 <p className="font-medium text-slate-800">{item.user.name}</p>
//                 <p className="mt-3 font-light">
//                   {new Date(item.createdAt).toDateString()}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Store Page */}
//       <div className="flex gap-3 mt-14">
//         <Image
//           src={product.store.logo}
//           alt=""
//           className="size-11 rounded-full ring ring-slate-400"
//           width={100}
//           height={100}
//         />
//         <div>
//           <p className="font-medium text-muted-foreground">
//             Product by {product.store.name}
//           </p>
//           <Link
//             href={`/shop/${product.store.username}`}
//             className="flex items-center gap-1.5 text-orange-500"
//           >
//             {" "}
//             view store <ArrowRight size={14} />
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDescription;

"use client";
import { ArrowRight, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const ProductDescription = ({ product }) => {
  const [selectedTab, setSelectedTab] = useState("Description");

  return (
    <div className="my-18 text-sm text-muted-foreground">
      {/* Tabs */}
      <div className="flex border-b border-border mb-6 max-w-2xl">
        {["Description", "Reviews"].map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`
              px-3 py-2 font-medium transition
              ${
                tab === selectedTab
                  ? "border-b-2 border-[#ea8813ff] text-slate-800"
                  : "text-slate-400 hover:text-[#ea8813ff]"
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Description */}
      {selectedTab === "Description" && (
        <p className="max-w-xl leading-relaxed text-muted-foreground">
          {product.description}
        </p>
      )}

      {/* Reviews */}
      {selectedTab === "Reviews" && (
        <div className="flex flex-col gap-10 mt-10">
          {product.rating.map((item, index) => (
            <div key={index} className="flex gap-5">
              <Image
                src={item.user.image}
                alt={item.user.name}
                className="size-10 rounded-full ring-1 ring-orange-200"
                width={100}
                height={100}
              />

              <div>
                {/* Stars */}
                <div className="flex items-center">
                  {Array(5)
                    .fill("")
                    .map((_, i) => (
                      <StarIcon
                        key={i}
                        size={16}
                        className="text-transparent mt-0.5"
                        fill={item.rating >= i + 1 ? "#EAB308" : "#D1D5DB"}
                      />
                    ))}
                </div>

                {/* Review */}
                <p className="text-sm max-w-lg my-3 text-slate-700">
                  {item.review}
                </p>

                {/* User */}
                <p className="font-medium text-slate-800">{item.user.name}</p>
                <p className="text-xs text-slate-400 mt-1">
                  {new Date(item.createdAt).toDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Store Section */}
      <div className="flex gap-3 mt-14 items-center">
        <Image
          src={product.store.logo}
          alt={product.store.name}
          className="size-11 rounded-full ring-1 ring-orange-200 dark:ring-[#fbf9f7] hover:scale-103 active:scale-95"
          width={100}
          height={100}
        />

        <div>
          <p className="font-medium text-slate-700 dark:text-[#fbf9f7]">
            Product by {product.store.name}
          </p>

          <Link
            href={`/shop/${product.store.username}`}
            className="
              inline-flex items-center gap-1.5 text-sm
              text-[#ea8813ff]
              hover:text-[#d97706]
              transition
            "
          >
            View store <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDescription;
