// 'use client'
// import { Suspense } from "react"
// import ProductCard from "@/components/ProductCard"
// import { MoveLeftIcon } from "lucide-react"
// import { useRouter, useSearchParams } from "next/navigation"
// import { useSelector } from "react-redux"

//  function ShopContent() {

//     // get query params ?search=abc
//     const searchParams = useSearchParams()
//     const search = searchParams.get('search')
//     const router = useRouter()

//     const products = useSelector(state => state.product.list)

//     const filteredProducts = search
//         ? products.filter(product =>
//             product.name.toLowerCase().includes(search.toLowerCase())
//         )
//         : products;

//     return (
//         <div className="min-h-[70vh] mx-6">
//             <div className=" max-w-7xl mx-auto">
//                 <h1 onClick={() => router.push('/shop')} className="text-2xl text-slate-500 my-6 flex items-center gap-2 cursor-pointer"> {search && <MoveLeftIcon size={20} />}  All <span className="text-slate-700 font-medium">Products</span></h1>
//                 <div className="grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-12 mx-auto mb-32">
//                     {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default function Shop() {
//   return (
//     <Suspense fallback={<div>Loading shop...</div>}>
//       <ShopContent />
//     </Suspense>
//   );
// }

// "use client";
// import { useSearchParams, useRouter } from "next/navigation";
// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import ProductCard from "@/components/ProductCard";
// import { MoveLeftIcon } from "lucide-react";

// export default function Shop() {
//   const searchParams = useSearchParams();
//   const router = useRouter();
//   const search = searchParams.get("search");

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // cache for instant repopulation
//   const allProductsRef = useRef([]);

//   useEffect(() => {
//     let ignore = false;

//     const fetchProducts = async () => {
//       setLoading(true);

//       try {
//         // SEARCH MODE
//         if (search) {
//           const { data } = await axios.get(
//             `/api/search/fast?q=${encodeURIComponent(search)}`,
//           );
//           if (!ignore) setProducts(data.products);
//         }

//         // ALL PRODUCTS MODE
//         else {
//           // 👇 instant repopulation
//           if (allProductsRef.current.length > 0) {
//             setProducts(allProductsRef.current);
//           }

//           // 👇 background refresh
//           const { data } = await axios.get("/api/products");
//           allProductsRef.current = data.products;
//           if (!ignore) setProducts(data.products);
//         }
//       } finally {
//         if (!ignore) setLoading(false);
//       }
//     };

//     fetchProducts();

//     return () => {
//       ignore = true;
//     };
//   }, [search]);

//   return (
//     <div className="mx-6 min-h-[70vh]">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <h1
//           onClick={() => router.push("/shop")}
//           className="text-2xl my-6 flex items-center gap-2 cursor-pointer text-slate-500"
//         >
//           {search && <MoveLeftIcon size={20} />}
//           {search ? (
//             <>
//               Results for <span className="font-medium">{search}</span>
//             </>
//           ) : (
//             <>
//               All <span className="text-slate-700 font-medium">Products</span>
//             </>
//           )}
//         </h1>

//         {/* Products */}
//         <div className="grid grid-cols-2 sm:flex flex-wrap gap-6 mb-32">
//           {products.map((p) => (
//             <ProductCard key={p.id} product={p} />
//           ))}
//         </div>

//         {/* Empty state */}
//         {!loading && products.length === 0 && (
//           <p className="text-slate-500 mt-10">No products found</p>
//         )}
//       </div>
//     </div>
//   );
// }

import { Suspense } from "react";
import ShopClient from "./shop-client";

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopSkeleton />}>
      <ShopClient />
    </Suspense>
  );
}

function ShopSkeleton() {
  return (
    <div className="mx-6 min-h-[70vh]">
      <div className="max-w-7xl mx-auto mt-10 text-slate-400">
        Loading products…
      </div>
    </div>
  );
}
