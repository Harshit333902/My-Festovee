// "use client";
// import { StarIcon } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import React from "react";

// const ProductCard = ({ product }) => {
//   const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";

//   // calculate the average rating of the product
//   const rating = Math.round(
//     product.rating.reduce((acc, curr) => acc + curr.rating, 0) /
//       product.rating.length,
//   );

//   return (
//     <Link href={`/product/${product.id}`} className=" group max-xl:mx-auto">
//       <div className="bg-[#F5F5F5] h-40  sm:w-60 sm:h-68 rounded-lg flex items-center justify-center">
//         <Image
//           width={500}
//           height={500}
//           className="max-h-30 sm:max-h-40 w-auto group-hover:scale-115 transition duration-300"
//           src={product.images[0]}
//           alt=""
//         />
//       </div>
//       <div className="flex justify-between gap-3 text-sm text-slate-800 pt-2 max-w-60">
//         <div>
//           <p>{product.name}</p>
//           <div className="flex">
//             {Array(5)
//               .fill("")
//               .map((_, index) => (
//                 <StarIcon
//                   key={index}
//                   size={14}
//                   className="text-transparent mt-0.5"
//                   fill={rating >= index + 1 ? "#EAB308" : "#D1D5DB"}
//                 />
//               ))}
//           </div>
//         </div>
//         <p>
//           {currency}
//           {product.price}
//         </p>
//       </div>
//     </Link>
//   );
// };

// export default ProductCard;

"use client";
import { StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ProductCard = ({ product }) => {
  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";

  const rating =
    product.rating?.length > 0
      ? Math.round(
          product.rating.reduce((acc, curr) => acc + curr.rating, 0) /
            product.rating.length,
        )
      : 0;

  return (
    <Link href={`/product/${product.id}`} className="group max-xl:mx-auto">
      {/* Image Card */}
      <div
        className="
          bg-[#F9FAFB]
          border border-orange-100
          h-40 sm:w-60 sm:h-68
          rounded-lg
          flex items-center justify-center
          transition
          group-hover:border-border
          group-hover:shadow-lg
          dark:bg-card dark:border-border/60
          dark:group-hover:shadow-none
        "
      >
        <Image
          width={500}
          height={500}
          src={product.images[0]}
          alt={product.name}
          className="
            max-h-30 sm:max-h-40 w-auto
            transition
            group-hover:scale-103
            group-active:scale-95
          "
        />
      </div>

      {/* Info */}
      <div className="flex justify-between gap-3 text-sm text-slate-800 dark:text-muted-foreground pt-2 max-w-60">
        <div>
          <p className="line-clamp-2 dark:text-foreground">{product.name}</p>

          <div className="flex">
            {Array(5)
              .fill("")
              .map((_, index) => (
                <StarIcon
                  key={index}
                  size={14}
                  className="text-transparent mt-0.5"
                  fill={rating >= index + 1 ? "#EAB308" : "#D1D5DB"}
                />
              ))}
          </div>
        </div>

        <p className="font-medium text-slate-900 dark:text-foreground">
          {currency}
          {product.price}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
