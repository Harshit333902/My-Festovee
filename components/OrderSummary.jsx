"use client";

import { PlusIcon, SquarePenIcon, XIcon } from "lucide-react";
import React, { useState } from "react";
import AddressModal from "./AddressModal";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import axios from "axios";
import { fetchCart } from "@/lib/features/cart/cartSlice";
import { useSession } from "next-auth/react";

const OrderSummary = ({ totalPrice, items }) => {
  const { status } = useSession();
  const dispatch = useDispatch();
  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";
  const router = useRouter();

  const addressList = useSelector((state) => state.address.list);

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [couponCodeInput, setCouponCodeInput] = useState("");
  const [coupon, setCoupon] = useState(null);

  const isPlusMember = false; // replace later with your own membership logic

  const handleCouponCode = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/coupon", {
        code: couponCodeInput,
      });
      setCoupon(data.coupon);
      toast.success("Coupon applied");
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }
  };

  const handlePlaceOrder = async () => {
    if (status !== "authenticated") {
      return toast.error("Please login to continue");
    }

    if (!selectedAddress) {
      return toast.error("Please select an address");
    }

    try {
      const { data } = await axios.post("/api/orders", {
        addressId: selectedAddress.id,
        items,
        couponCode: coupon?.code,
        paymentMethod,
      });

      if (data.session?.url) {
        window.location.href = data.session.url;
        return;
      }

      dispatch(fetchCart());
      router.push("/orders");
      toast.success("Order placed successfully");
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }
  };

  const shippingCost = isPlusMember ? 0 : 50;
  const couponDiscount = coupon ? (coupon.discount / 100) * totalPrice : 0;

  const total = totalPrice + shippingCost - couponDiscount;

  return (
    <div className="w-full max-w-lg bg-background dark:bg-muted/40 border border-border text-sm text-muted-foreground rounded-xl p-7">
      <h2 className="text-xl font-medium text-foreground">Payment Summary</h2>

      <p className="text-xs my-4 text-muted-foreground">Payment Method</p>

      <div className="space-y-1">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            checked={paymentMethod === "COD"}
            onChange={() => setPaymentMethod("COD")}
            className="accent-[#ea8813ff]"
          />
          COD
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            checked={paymentMethod === "STRIPE"}
            onChange={() => setPaymentMethod("STRIPE")}
            className="accent-[#ea8813ff]"
          />
          Stripe Payment
        </label>
      </div>

      <div className="my-4 py-4 border-y border-border">
        <p className="mb-2">Address</p>

        {selectedAddress ? (
          <div className="flex items-center gap-2">
            <p>
              {selectedAddress.name}, {selectedAddress.city},{" "}
              {selectedAddress.state}, {selectedAddress.zip}
            </p>
            <SquarePenIcon
              size={16}
              className="cursor-pointer hover:text-[#ea8813ff]"
              onClick={() => setSelectedAddress(null)}
            />
          </div>
        ) : (
          <>
            {addressList.length > 0 && (
              <select
                className="w-full my-3 p-2 rounded bg-background border border-border outline-none"
                onChange={(e) => {
                  const selected = addressList[e.target.value];
                  if (selected && selected.name) {
                    setSelectedAddress(selected);
                  }
                }}
              >
                <option value="">Select Address</option>
                {addressList
                  .filter(
                    (address) =>
                      address &&
                      typeof address === "object" &&
                      address.name &&
                      address.city,
                  )
                  .map((address, index) => (
                    <option key={address.id ?? index} value={index}>
                      {address.name}, {address.city}
                    </option>
                  ))}
              </select>
            )}

            <button
              onClick={() => setShowAddressModal(true)}
              className="flex items-center gap-1 text-foreground hover:text-[#ea8813ff]"
            >
              Add Address <PlusIcon size={16} />
            </button>
          </>
        )}
      </div>

      <div className="pb-4 border-b border-border">
        <div className="flex justify-between">
          <div className="space-y-1">
            <p>Subtotal</p>
            <p>Shipping</p>
            {coupon && <p>Coupon</p>}
          </div>

          <div className="space-y-1 font-medium text-right text-foreground">
            <p>
              {currency}
              {totalPrice.toLocaleString()}
            </p>
            <p>{shippingCost === 0 ? "Free" : `${currency}${shippingCost}`}</p>
            {coupon && (
              <p>
                -{currency}
                {couponDiscount.toFixed(2)}
              </p>
            )}
          </div>
        </div>

        {!coupon ? (
          <form
            onSubmit={(e) =>
              toast.promise(handleCouponCode(e), {
                loading: "Checking Coupon...",
              })
            }
            className="flex gap-3 mt-3"
          >
            <input
              value={couponCodeInput}
              onChange={(e) => setCouponCodeInput(e.target.value)}
              placeholder="Coupon Code"
              className="flex-1 p-2 rounded bg-background border border-border outline-none"
            />
            <button className="bg-[#ea8813ff] text-white px-4 rounded hover:bg-[#d97706] active:scale-95 transition">
              Apply
            </button>
          </form>
        ) : (
          <div className="flex items-center justify-center gap-2 text-xs mt-2">
            <span className="font-semibold">{coupon.code}</span>
            <span>{coupon.description}</span>
            <XIcon
              size={16}
              className="cursor-pointer hover:text-red-500"
              onClick={() => setCoupon(null)}
            />
          </div>
        )}
      </div>

      <div className="flex justify-between py-4 font-medium text-foreground">
        <p>Total</p>
        <p>
          {currency}
          {total.toFixed(2)}
        </p>
      </div>

      <button
        onClick={() =>
          toast.promise(handlePlaceOrder(), {
            loading: "Placing Order...",
          })
        }
        className="w-full py-2.5 rounded bg-[#363737] text-white hover:bg-[#d97706] active:scale-95 transition"
      >
        Place Order
      </button>

      {showAddressModal && (
        <AddressModal setShowAddressModal={setShowAddressModal} />
      )}
    </div>
  );
};

export default OrderSummary;
