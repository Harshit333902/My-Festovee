import { PlusIcon, SquarePenIcon, XIcon } from "lucide-react";
import React, { useState } from "react";
import AddressModal from "./AddressModal";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Protect, useAuth, useUser } from "@clerk/nextjs";
import axios from "axios";
import { fetchCart } from "@/lib/features/cart/cartSlice";

const OrderSummary = ({ totalPrice, items }) => {
  const { user } = useUser();
  const dispatch = useDispatch();
  const { getToken } = useAuth();
  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";
  const router = useRouter();

  const addressList = useSelector((state) => state.address.list);

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [couponCodeInput, setCouponCodeInput] = useState("");
  const [coupon, setCoupon] = useState("");

  /* ---------------- handlers unchanged ---------------- */

  return (
    <div
      className="
        w-full max-w-lg lg:max-w-85
        bg-background dark:bg-muted/40
        border border-border
        text-sm text-muted-foreground
        rounded-xl p-7
      "
    >
      <h2 className="text-xl font-medium text-foreground">Payment Summary</h2>

      <p className="text-xs my-4 text-muted-foreground">Payment Method</p>

      {/* Payment method */}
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

      {/* Address */}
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
                className="
                  w-full my-3 p-2 rounded
                  bg-background
                  border border-border
                  outline-none
                "
                onChange={(e) =>
                  setSelectedAddress(addressList[e.target.value])
                }
              >
                <option value="">Select Address</option>
                {addressList.map((address, index) => (
                  <option key={index} value={index}>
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

      {/* Price breakdown */}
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
            <p>
              <Protect plan="plus" fallback={`${currency}50`}>
                Free
              </Protect>
            </p>
            {coupon && (
              <p>
                -{currency}
                {((coupon.discount / 100) * totalPrice).toFixed(2)}
              </p>
            )}
          </div>
        </div>

        {/* Coupon */}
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
              className="
                flex-1 p-2 rounded
                bg-background
                border border-border
                outline-none
              "
            />
            <button
              className="
                bg-[#ea8813ff] text-white
                px-4 rounded
                hover:bg-[#d97706]
                active:scale-95 transition
              "
            >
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
              onClick={() => setCoupon("")}
            />
          </div>
        )}
      </div>

      {/* Total */}
      <div className="flex justify-between py-4 font-medium text-foreground">
        <p>Total</p>
        <p>
          <Protect
            plan="plus"
            fallback={`${currency}${
              coupon
                ? (
                    totalPrice +
                    50 -
                    (coupon.discount / 100) * totalPrice
                  ).toFixed(2)
                : (totalPrice + 50).toLocaleString()
            }`}
          >
            {currency}
            {coupon
              ? (totalPrice - (coupon.discount / 100) * totalPrice).toFixed(2)
              : totalPrice.toLocaleString()}
          </Protect>
        </p>
      </div>

      <button
        onClick={(e) =>
          toast.promise(handlePlaceOrder(e), { loading: "Placing Order..." })
        }
        className="
          w-full py-2.5 rounded
          bg-[#363737] text-white
          hover:bg-[#d97706]
          active:scale-95 transition
        "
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
