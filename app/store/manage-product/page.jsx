"use client";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import Image from "next/image";
import Loading from "@/components/Loading";
import { useAuth, useUser } from "@clerk/nextjs";
import axios from "axios";
import { Switch } from "@/components/ui/switch";

export default function StoreManageProducts() {
  const { getToken } = useAuth();
  const { user } = useUser();
  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";

  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get("/api/store/product", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(
        data.products.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        ),
      );
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  const toggleStock = async (productId) => {
    try {
      const token = await getToken();
      const { data } = await axios.post(
        "/api/store/stock-toggle",
        { productId },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setProducts((prev) =>
        prev.map((product) =>
          product.id === productId
            ? { ...product, inStock: !product.inStock }
            : product,
        ),
      );

      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }
  };

  useEffect(() => {
    if (user) fetchProducts();
  }, [user]);

  if (loading) return <Loading />;

  return (
    <>
      <h1 className="text-2xl text-slate-500 dark:text-muted-foreground mb-5">
        Manage{" "}
        <span className="text-slate-800 dark:text-foreground font-medium">
          Products
        </span>
      </h1>

      <div className="overflow-x-auto">
        <table
          className="
            w-full max-w-4xl text-left text-sm
            rounded-md overflow-hidden
            ring-1 ring-slate-200 dark:ring-border/60
            bg-background
          "
        >
          <thead className="bg-slate-50 dark:bg-muted text-gray-700 dark:text-muted-foreground uppercase tracking-wider">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3 hidden md:table-cell">Description</th>
              <th className="px-4 py-3 hidden md:table-cell">MRP</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3 text-center">Stock</th>
            </tr>
          </thead>

          <tbody className="text-slate-700 dark:text-muted-foreground">
            {products.map((product) => (
              <tr
                key={product.id}
                className="
                  border-t border-gray-200 dark:border-border/60
                  hover:bg-gray-50 dark:hover:bg-muted/50
                "
              >
                <td className="px-4 py-3">
                  <div className="flex gap-2 items-center">
                    <Image
                      width={40}
                      height={40}
                      className="p-1 shadow rounded cursor-pointer"
                      src={product.images[0]}
                      alt=""
                    />
                    <span className="text-slate-800 dark:text-foreground">
                      {product.name}
                    </span>
                  </div>
                </td>

                <td className="px-4 py-3 max-w-md hidden md:table-cell truncate">
                  {product.description}
                </td>

                <td className="px-4 py-3 hidden md:table-cell">
                  {currency} {product.mrp.toLocaleString()}
                </td>

                <td className="px-4 py-3">
                  {currency} {product.price.toLocaleString()}
                </td>

                <td className="px-4 py-3 text-center">
                  <Switch
                    checked={product.inStock}
                    onCheckedChange={() =>
                      toast.promise(toggleStock(product.id), {
                        loading: "Updating data...",
                      })
                    }
                    className="
                      data-[state=checked]:bg-brand-accent
                    "
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
