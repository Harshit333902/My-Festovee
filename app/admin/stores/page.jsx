"use client";

import StoreInfo from "@/components/admin/StoreInfo";
import Loading from "@/components/Loading";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Switch } from "@/components/ui/switch";
import { useSession } from "next-auth/react";

export default function AdminStores() {
  const { status } = useSession();

  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStores = async () => {
    try {
      const { data } = await axios.get("/api/admin/stores");
      setStores(data.stores);
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleIsActive = async (storeId) => {
    try {
      const { data } = await axios.post("/api/admin/toggle-store", { storeId });
      await fetchStores();
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      fetchStores();
    }

    if (status === "unauthenticated") {
      setLoading(false);
    }
  }, [status]);

  if (status === "loading" || loading) return <Loading />;

  return (
    <div className="text-slate-500 dark:text-muted-foreground mb-28">
      <h1 className="text-2xl">
        Live{" "}
        <span className="text-slate-800 dark:text-foreground font-medium">
          Stores
        </span>
      </h1>

      {stores.length ? (
        <div className="flex flex-col gap-4 mt-4">
          {stores.map((store) => (
            <div
              key={store.id}
              className="
                bg-border/40
                border border-slate-200 dark:border-border/60
                rounded-lg shadow-lg dark:shadow-2xl
                p-6 flex max-md:flex-col gap-4 md:items-end
                max-w-4xl
              "
            >
              <StoreInfo store={store} />

              <div className="flex items-center gap-3 pt-2 flex-wrap">
                <p className="text-slate-700 dark:text-foreground">Active</p>

                <Switch
                  checked={store.isActive}
                  onCheckedChange={() =>
                    toast.promise(toggleIsActive(store.id), {
                      loading: "Updating data...",
                    })
                  }
                  className="data-[state=checked]:bg-brand-accent"
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-80">
          <h1 className="text-3xl text-slate-400 dark:text-muted-foreground font-medium">
            No stores Available
          </h1>
        </div>
      )}
    </div>
  );
}
