// "use client";
// import React from "react";
// import Title from "./Title";
// import ProductCard from "./ProductCard";
// import { useSelector } from "react-redux";

// const LatestProducts = () => {
//   const displayQuantity = 4;
//   const products = useSelector((state) => state.product.list);

//   return (
//     <div className="px-6 my-30 max-w-6xl mx-auto">
//       <Title
//         title={
//           <>
//             Latest <span className="text-[#ea8813ff]">Products</span>
//           </>
//         }
//         description={`Showing ${
//           products.length < displayQuantity ? products.length : displayQuantity
//         } of ${products.length} products`}
//         href="/shop"
//       />

//       <div className="mt-12 grid grid-cols-2 sm:flex flex-wrap gap-6 justify-between">
//         {products
//           .slice()
//           .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
//           .slice(0, displayQuantity)
//           .map((product, index) => (
//             <ProductCard key={index} product={product} />
//           ))}
//       </div>
//     </div>
//   );
// };

// export default LatestProducts;

"use client";
import React from "react";
import Title from "./Title";
import ProductCard from "./ProductCard";
import { useSelector } from "react-redux";

const LatestProducts = () => {
  const displayQuantity = 4;
  const products = useSelector((state) => state.product.list);

  return (
    <section className="px-6 my-30 max-w-6xl mx-auto">
      <Title
        title={
          <>
            <span className="dark:text-[#fbf9f7]">Latest</span>{" "}
            <span className="text-brand-accent">Products</span>
          </>
        }
        description={`Showing ${
          products.length < displayQuantity ? products.length : displayQuantity
        } of ${products.length} products`}
        href="/shop"
      />

      <div
        className="
          mt-12
          grid grid-cols-2
          sm:flex sm:flex-wrap
          gap-6 xl:gap-10
        "
      >
        {products
          .slice()
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, displayQuantity)
          .map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>
    </section>
  );
};

export default LatestProducts;
