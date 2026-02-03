"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import ProductCard from "@/components/ProductCard";
import { MoveLeftIcon } from "lucide-react";

export default function ShopClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const search = searchParams.get("search");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // cache for instant repopulation
  const allProductsRef = useRef([]);

  useEffect(() => {
    let ignore = false;

    const fetchProducts = async () => {
      setLoading(true);

      try {
        if (search) {
          // SEARCH MODE
          const { data } = await axios.get(
            `/api/search/fast?q=${encodeURIComponent(search)}`,
          );
          if (!ignore) setProducts(data.products);
        } else {
          // ALL PRODUCTS MODE

          // instant repopulation
          if (allProductsRef.current.length > 0) {
            setProducts(allProductsRef.current);
          }

          // background refresh
          const { data } = await axios.get("/api/products");
          allProductsRef.current = data.products;
          if (!ignore) setProducts(data.products);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchProducts();
    return () => {
      ignore = true;
    };
  }, [search]);

  return (
    <div className="mx-6 min-h-[70vh]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1
          onClick={() => router.push("/shop")}
          className="text-2xl my-6 flex items-center gap-2 cursor-pointer text-slate-500"
        >
          {search && <MoveLeftIcon size={20} />}
          {search ? (
            <>
              Results for <span className="font-medium">{search}</span>
            </>
          ) : (
            <>
              All <span className="text-slate-700 font-medium">Products</span>
            </>
          )}
        </h1>

        {/* Products */}
        <div className="grid grid-cols-2 sm:flex flex-wrap gap-6 mb-32">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {/* Empty state */}
        {!loading && products.length === 0 && (
          <p className="text-slate-500 mt-10">No products found</p>
        )}
      </div>
    </div>
  );
}
