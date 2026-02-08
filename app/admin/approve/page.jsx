"use client";

import StoreInfo from "@/components/admin/StoreInfo";
import Loading from "@/components/Loading";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";

export default function AdminApprove() {
  const { status } = useSession();

  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStores = async () => {
    try {
      const { data } = await axios.get("/api/admin/approve-store");
      setStores(data.stores);
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async ({ storeId, status }) => {
    try {
      const { data } = await axios.post("/api/admin/approve-store", {
        storeId,
        status,
      });
      toast.success(data.message);
      await fetchStores();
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
      <h1 className="text-2xl text-slate-800 dark:text-foreground">
        Approve <span className="font-medium">Stores</span>
      </h1>

      {stores.length ? (
        <div className="flex flex-col gap-4 mt-4">
          {stores.map((store) => (
            <div
              key={store.id}
              className="
                bg-background dark:bg-muted/40
                border border-slate-200 dark:border-border
                rounded-lg
                shadow-sm dark:shadow-none
                p-6
                flex max-md:flex-col gap-4 md:items-end
                max-w-4xl
              "
            >
              <StoreInfo store={store} />

              <div className="flex gap-3 pt-2 flex-wrap">
                <button
                  onClick={() =>
                    toast.promise(
                      handleApprove({
                        storeId: store.id,
                        status: "approved",
                      }),
                      { loading: "Approving…" },
                    )
                  }
                  className="
                    px-4 py-2 rounded text-sm font-medium
                    bg-orange-600 hover:bg-[#d97706]
                    text-white
                    transition active:scale-95
                  "
                >
                  Approve
                </button>

                <button
                  onClick={() =>
                    toast.promise(
                      handleApprove({
                        storeId: store.id,
                        status: "rejected",
                      }),
                      { loading: "Rejecting…" },
                    )
                  }
                  className="
                    px-4 py-2 rounded text-sm font-medium
                    bg-slate-600 dark:bg-muted
                    text-white dark:text-foreground
                    hover:bg-slate-700 dark:hover:bg-muted/70
                    transition active:scale-95
                  "
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-80">
          <h1 className="text-3xl text-slate-400 dark:text-muted-foreground font-medium">
            No Application Pending
          </h1>
        </div>
      )}
    </div>
  );
}
