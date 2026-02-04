"use client";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";
import { useAuth } from "@clerk/nextjs";
import axios from "axios";

export default function AdminCoupons() {
  const { getToken } = useAuth();

  const [coupons, setCoupons] = useState([]);
  const [newCoupon, setNewCoupon] = useState({
    code: "",
    description: "",
    discount: "",
    forNewUser: false,
    forMember: false,
    expiresAt: new Date(),
  });

  const fetchCoupons = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get("/api/admin/coupon", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCoupons(data.coupons);
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }
  };

  const handleAddCoupon = async (e) => {
    e.preventDefault();
    try {
      const token = await getToken();
      const payload = {
        ...newCoupon,
        discount: Number(newCoupon.discount),
        expiresAt: new Date(newCoupon.expiresAt),
      };

      const { data } = await axios.post(
        "/api/admin/coupon",
        { coupon: payload },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      toast.success(data.message);
      await fetchCoupons();
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }
  };

  const deleteCoupon = async (code) => {
    if (!window.confirm("Delete this coupon?")) return;
    try {
      const token = await getToken();
      await axios.delete(`/api/admin/coupon?code=${code}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchCoupons();
      toast.success("Coupon deleted");
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const inputClass =
    "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#ea8813ff]/30";

  return (
    <div className="mb-40 text-slate-500 dark:text-muted-foreground">
      {/* ---------------- Add Coupon ---------------- */}
      <form
        onSubmit={(e) =>
          toast.promise(handleAddCoupon(e), { loading: "Adding coupon..." })
        }
        className="max-w-sm rounded-lg border border-border bg-background dark:bg-muted/40 p-5"
      >
        <h2 className="text-2xl text-foreground mb-3">
          Add <span className="font-medium">Coupons</span>
        </h2>

        <div className="flex gap-2 max-sm:flex-col">
          <input
            className={inputClass}
            placeholder="Coupon Code"
            value={newCoupon.code}
            onChange={(e) =>
              setNewCoupon({ ...newCoupon, code: e.target.value })
            }
            required
          />
          <input
            type="number"
            min={1}
            max={100}
            className={inputClass}
            placeholder="Discount %"
            value={newCoupon.discount}
            onChange={(e) =>
              setNewCoupon({ ...newCoupon, discount: e.target.value })
            }
            required
          />
        </div>

        <input
          className={`${inputClass} mt-2`}
          placeholder="Description"
          value={newCoupon.description}
          onChange={(e) =>
            setNewCoupon({ ...newCoupon, description: e.target.value })
          }
          required
        />

        <label className="block mt-3">
          <p className="mb-1">Expiry Date</p>
          <input
            type="date"
            className={inputClass}
            value={format(newCoupon.expiresAt, "yyyy-MM-dd")}
            onChange={(e) =>
              setNewCoupon({ ...newCoupon, expiresAt: e.target.value })
            }
          />
        </label>

        {/* Toggles */}
        <div className="mt-4 space-y-2">
          {[
            ["For New User", "forNewUser"],
            ["For Member", "forMember"],
          ].map(([label, key]) => (
            <label key={key} className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={newCoupon[key]}
                onChange={(e) =>
                  setNewCoupon({ ...newCoupon, [key]: e.target.checked })
                }
                className="accent-[#ea8813ff]"
              />
              <span>{label}</span>
            </label>
          ))}
        </div>

        <button className="mt-4 w-full rounded-md bg-foreground text-background py-2 hover:bg-[#d97706] transition active:scale-95">
          Add Coupon
        </button>
      </form>

      {/* ---------------- List Coupons ---------------- */}
      <div className="mt-14">
        <h2 className="text-2xl text-foreground mb-3">
          List <span className="font-medium">Coupons</span>
        </h2>

        <div className="overflow-x-auto max-w-4xl rounded-lg border border-border bg-background dark:bg-muted/40">
          <table className="w-full text-sm">
            <thead className="bg-muted/60">
              <tr>
                {[
                  "Code",
                  "Description",
                  "Discount",
                  "Expires",
                  "New User",
                  "Member",
                  "Action",
                ].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {coupons.map((coupon) => (
                <tr key={coupon.code} className="hover:bg-muted/40 transition">
                  <td className="px-4 py-3 font-medium text-foreground">
                    {coupon.code}
                  </td>
                  <td className="px-4 py-3">{coupon.description}</td>
                  <td className="px-4 py-3">{coupon.discount}%</td>
                  <td className="px-4 py-3">
                    {format(coupon.expiresAt, "yyyy-MM-dd")}
                  </td>
                  <td className="px-4 py-3">
                    {coupon.forNewUser ? "Yes" : "No"}
                  </td>
                  <td className="px-4 py-3">
                    {coupon.forMember ? "Yes" : "No"}
                  </td>
                  <td className="px-4 py-3">
                    <Trash2
                      onClick={() =>
                        toast.promise(deleteCoupon(coupon.code), {
                          loading: "Deleting...",
                        })
                      }
                      className="w-5 h-5 text-red-500 hover:text-red-600 cursor-pointer"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
