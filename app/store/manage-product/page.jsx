"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import Image from "next/image";
import Loading from "@/components/Loading";
import axios from "axios";
import { Switch } from "@/components/ui/switch";
import { useSession } from "next-auth/react";
import { Check } from "lucide-react";

export default function StoreManageProducts() {
  const { status } = useSession();
  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";

  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [moqDrafts, setMoqDrafts] = useState({}); // 🔥 local edit buffer

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("/api/store/product");
      const sorted = data.products.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      );

      setProducts(sorted);

      // initialize draft MOQ
      const draft = {};
      sorted.forEach((p) => (draft[p.id] = p.moq));
      setMoqDrafts(draft);
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleStock = async (productId) => {
    const promise = axios.post("/api/store/stock-toggle", { productId });

    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, inStock: !p.inStock } : p)),
    );

    await promise;
  };

  const updateMOQ = async (productId) => {
    const moq = moqDrafts[productId];

    return axios.post("/api/store/update-moq", {
      productId,
      moq,
    });
  };

  useEffect(() => {
    if (status === "authenticated") fetchProducts();
    if (status === "unauthenticated") setLoading(false);
  }, [status]);

  if (status === "loading" || loading) return <Loading />;

  return (
    <>
      <h1 className="text-2xl text-slate-500 mb-5">
        Manage <span className="text-slate-800 font-medium">Products</span>
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full max-w-5xl text-sm ring-1 ring-slate-200 rounded-md">
          <thead className="bg-slate-50 text-gray-700 uppercase">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3 hidden md:table-cell">MRP</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3 text-center">MOQ</th>
              <th className="px-4 py-3 text-center">Stock</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => {
              const dirty = moqDrafts[product.id] !== product.moq;

              return (
                <tr key={product.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        width={40}
                        height={40}
                        className="rounded"
                      />
                      <span>{product.name}</span>
                    </div>
                  </td>

                  <td className="px-4 py-3 hidden md:table-cell">
                    {currency} {product.mrp.toLocaleString()}
                  </td>

                  <td className="px-4 py-3">
                    {currency} {product.price.toLocaleString()}
                  </td>

                  {/* MOQ EDIT */}
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <input
                        type="number"
                        min={1}
                        value={moqDrafts[product.id]}
                        onChange={(e) =>
                          setMoqDrafts((prev) => ({
                            ...prev,
                            [product.id]: Math.max(1, Number(e.target.value)),
                          }))
                        }
                        className="w-16 text-center border rounded px-2 py-1"
                      />

                      <button
                        disabled={!dirty}
                        onClick={() =>
                          toast.promise(updateMOQ(product.id), {
                            loading: "Updating MOQ...",
                            success: () => {
                              setProducts((prev) =>
                                prev.map((p) =>
                                  p.id === product.id
                                    ? { ...p, moq: moqDrafts[product.id] }
                                    : p,
                                ),
                              );
                              return "MOQ updated";
                            },
                            error: "Failed to update MOQ",
                          })
                        }
                        className={`
                          p-1 rounded
                          ${
                            dirty
                              ? "text-green-600 hover:bg-green-50"
                              : "text-gray-300 cursor-not-allowed"
                          }
                        `}
                      >
                        <Check size={18} />
                      </button>
                    </div>
                  </td>

                  {/* STOCK */}
                  <td className="px-4 py-3 text-center">
                    <Switch
                      checked={product.inStock}
                      onCheckedChange={() =>
                        toast.promise(toggleStock(product.id), {
                          loading: "Updating stock...",
                        })
                      }
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
