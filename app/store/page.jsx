"use client";

import Loading from "@/components/Loading";
import axios from "axios";
import {
  CircleDollarSignIcon,
  ShoppingBasketIcon,
  StarIcon,
  TagsIcon,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";

export default function Dashboard() {
  const { status } = useSession();
  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalProducts: 0,
    totalEarnings: 0,
    totalOrders: 0,
    ratings: [],
  });

  const dashboardCardsData = [
    {
      title: "Total Products",
      value: dashboardData.totalProducts,
      icon: ShoppingBasketIcon,
    },
    {
      title: "Total Earnings",
      value: currency + dashboardData.totalEarnings,
      icon: CircleDollarSignIcon,
    },
    {
      title: "Total Orders",
      value: dashboardData.totalOrders,
      icon: TagsIcon,
    },
    {
      title: "Total Ratings",
      value: dashboardData.ratings.length,
      icon: StarIcon,
    },
  ];

  const fetchDashboardData = async () => {
    try {
      const { data } = await axios.get("/api/store/dashboard");
      setDashboardData(data.dashboardData);
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      fetchDashboardData();
    }

    if (status === "unauthenticated") {
      setLoading(false);
    }
  }, [status]);

  if (status === "loading" || loading) return <Loading />;

  return (
    <div className="mb-28 text-slate-500 dark:text-muted-foreground">
      <h1 className="text-2xl">
        Seller{" "}
        <span className="text-slate-800 dark:text-foreground font-medium">
          Dashboard
        </span>
      </h1>

      {/* Stat cards */}
      <div className="flex flex-wrap gap-5 my-10 mt-4">
        {dashboardCardsData.map((card, index) => (
          <div
            key={index}
            className="
              flex items-center gap-11
              border border-slate-200 dark:border-border/60
              bg-background
              p-3 px-6 rounded-lg
            "
          >
            <div className="flex flex-col gap-3 text-xs">
              <p>{card.title}</p>
              <b className="text-2xl font-medium text-slate-700 dark:text-foreground">
                {card.value}
              </b>
            </div>

            <card.icon
              size={50}
              className="
                w-11 h-11 p-2.5 rounded-full
                text-slate-400 dark:text-muted-foreground
                bg-slate-100 dark:bg-muted
              "
            /> 
          </div>
        ))}
      </div>

      <h2 className="text-slate-700 dark:text-foreground">Total Reviews</h2>

      {/* Reviews */}
      <div className="mt-5">
        {dashboardData.ratings.map((review, index) => (
          <div
            key={index}
            className="
              flex max-sm:flex-col gap-5 sm:items-center justify-between
              py-6 border-b border-slate-200 dark:border-border/60
              text-sm text-muted-foreground
              max-w-4xl
            "
          >
            <div>
              <div className="flex gap-3">
                <Image
                  src={review.user?.image || "/avatar.png"}
                  alt=""
                  className="w-10 aspect-square rounded-full"
                  width={40}
                  height={40}
                />
                <div>
                  <p className="font-medium text-slate-800 dark:text-foreground">
                    {review.user?.name}
                  </p>
                  <p className="font-light text-slate-500 dark:text-muted-foreground">
                    {new Date(review.createdAt).toDateString()}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-slate-500 dark:text-muted-foreground max-w-xs leading-6">
                {review.review}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 sm:items-end">
              <div className="flex flex-col sm:items-end">
                <p className="text-slate-400 dark:text-muted-foreground">
                  {review.product?.category}
                </p>
                <p className="font-medium text-slate-800 dark:text-foreground">
                  {review.product?.name}
                </p>

                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon
                      key={i}
                      size={17}
                      className="mt-0.5"
                      fill={review.rating >= i + 1 ? "#EAB308" : "#D1D5DB"}
                      stroke="none"
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={() => router.push(`/product/${review.product.id}`)}
                className="
                  bg-slate-100 dark:bg-muted
                  px-5 py-2 rounded
                  hover:bg-slate-200 dark:hover:bg-muted/70
                  transition-all
                "
              >
                View Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
