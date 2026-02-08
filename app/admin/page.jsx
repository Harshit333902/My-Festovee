"use client";

import Loading from "@/components/Loading";
import OrdersAreaChart from "@/components/OrdersAreaChart";
import axios from "axios";
import {
  CircleDollarSignIcon,
  ShoppingBasketIcon,
  StoreIcon,
  TagsIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Card, CardContent } from "@/components/ui/card";
import { useSession } from "next-auth/react";

export default function AdminDashboard() {
  const { status } = useSession();
  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";

  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    products: 0,
    revenue: 0,
    orders: 0,
    stores: 0,
    allOrders: [],
  });

  const dashboardCardsData = [
    {
      title: "Total Products",
      value: dashboardData.products,
      icon: ShoppingBasketIcon,
    },
    {
      title: "Total Revenue",
      value: currency + dashboardData.revenue,
      icon: CircleDollarSignIcon,
    },
    {
      title: "Total Orders",
      value: dashboardData.orders,
      icon: TagsIcon,
    },
    {
      title: "Total Stores",
      value: dashboardData.stores,
      icon: StoreIcon,
    },
  ];

  const fetchDashboardData = async () => {
    try {
      const { data } = await axios.get("/api/admin/dashboard");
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
  }, [status]);

  if (status === "loading" || loading) return <Loading />;

  return (
    <div className="text-slate-500 dark:text-muted-foreground">
      <h1 className="text-2xl">
        Admin{" "}
        <span className="text-slate-800 dark:text-foreground font-medium">
          Dashboard
        </span>
      </h1>

      <div className="flex flex-wrap gap-5 my-10 mt-4">
        {dashboardCardsData.map((card, index) => (
          <Card key={index} className="border-slate-200 dark:border-border/60">
            <CardContent className="flex items-center gap-10 px-6 py-4">
              <div className="flex flex-col gap-3 text-xs">
                <p className="text-muted-foreground">{card.title}</p>
                <b className="text-2xl font-medium text-foreground">
                  {card.value}
                </b>
              </div>

              <card.icon
                size={50}
                className="w-11 h-11 p-2.5 rounded-full bg-muted text-muted-foreground"
              />
            </CardContent>
          </Card>
        ))}
      </div>

      <OrdersAreaChart allOrders={dashboardData.allOrders} />
    </div>
  );
}
