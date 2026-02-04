"use client";
import ProductCard from "@/components/ProductCard";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { MailIcon, MapPinIcon, MessageCircleIcon } from "lucide-react";
import Loading from "@/components/Loading";
import Image from "next/image";
import axios from "axios";
import toast from "react-hot-toast";

export default function StoreShop() {
  const { username } = useParams();
  const [products, setProducts] = useState([]);
  const [storeInfo, setStoreInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStoreData = async () => {
    try {
      const { data } = await axios.get(`/api/store/data?username=${username}`);
      setStoreInfo(data.store);
      setProducts(data.store.Product);
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchStoreData();
  }, []);

  return !loading ? (
    <div className="min-h-[70vh] mx-6">
      {/* ---------------- Store Info Banner ---------------- */}
      {storeInfo && (
        <div
          className="
            max-w-7xl mx-auto mt-6
            rounded-xl p-6 md:p-10
            bg-background dark:bg-muted/40
            border border-border
            shadow-sm
          "
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Store Logo */}
            <Image
              src={storeInfo.logo}
              alt={storeInfo.name}
              className="
                size-32 sm:size-38 object-cover
                rounded-md
                border border-border
              "
              width={200}
              height={200}
            />

            {/* Store Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-semibold text-foreground">
                {storeInfo.name}
              </h1>

              <p className="text-sm text-muted-foreground mt-2 max-w-lg">
                {storeInfo.description}
              </p>

              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center justify-center md:justify-start">
                  <MapPinIcon className="w-4 h-4 mr-2" />
                  <span>{storeInfo.address}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start">
                  <MailIcon className="w-4 h-4 mr-2" />
                  <span>{storeInfo.email}</span>
                </div>
              </div>
            </div>

            {/* Chat CTA */}
            <div className="flex md:flex-col items-center md:items-end gap-3">
              <button
                className="
                  inline-flex items-center gap-2
                  rounded-full
                  bg-brand-accent px-6 py-2.5
                  text-white text-sm font-medium
                  hover:bg-[#d97706]
                  transition
                  hover:scale-103 active:scale-95
                "
              >
                <MessageCircleIcon size={16} />
                Chat with Seller
              </button>

              <p className="text-xs text-muted-foreground">
                Typically replies within 24 hrs
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- Products ---------------- */}
      <div className="max-w-7xl mx-auto mb-40">
        <h1 className="text-2xl mt-12 text-foreground">
          Shop <span className="font-medium">Products</span>
        </h1>

        <div className="mt-5 grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
}
