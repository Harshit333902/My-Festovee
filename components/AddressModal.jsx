"use client";

import { addAddress } from "@/lib/features/address/addressSlice";
import axios from "axios";
import { XIcon } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { useSession } from "next-auth/react";

const AddressModal = ({ setShowAddressModal }) => {
  const { status } = useSession();
  const dispatch = useDispatch();

  const [address, setAddress] = useState({
    name: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phone: "",
  });

  const handleAddressChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status !== "authenticated") {
      return toast.error("Please login to continue");
    }

    try {
      const { data } = await axios.post("/api/address", { address });
      dispatch(addAddress(data.address));
      toast.success(data.message);
      setShowAddressModal(false);
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  return (
    <form
      onSubmit={(e) =>
        toast.promise(handleSubmit(e), { loading: "Adding Address..." })
      }
      className="fixed inset-0 z-50 bg-background/60 backdrop-blur h-screen flex items-center justify-center p-4"
    >
      <div className="flex flex-col gap-5 text-foreground bg-white dark:bg-slate-900 shadow-2xl rounded-2xl p-6 md:p-8 relative w-full max-w-md border border-border">
        <h2 className="text-2xl">
          Add New <span className="font-semibold text-orange-500">Address</span>
        </h2>

        <XIcon
          size={24}
          className="absolute top-6 right-6 text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
          onClick={() => setShowAddressModal(false)}
        />

        <input
          name="name"
          onChange={handleAddressChange}
          value={address.name}
          className="p-2.5 px-4 outline-none border border-slate-200 dark:border-slate-700 bg-background rounded-lg w-full focus:border-orange-500 transition-colors"
          type="text"
          placeholder="Enter your name"
          required
        />

        <input
          name="email"
          onChange={handleAddressChange}
          value={address.email}
          className="p-2.5 px-4 outline-none border border-slate-200 dark:border-slate-700 bg-background rounded-lg w-full focus:border-orange-500 transition-colors"
          type="email"
          placeholder="Email address"
          required
        />

        <input
          name="street"
          onChange={handleAddressChange}
          value={address.street}
          className="p-2.5 px-4 outline-none border border-slate-200 dark:border-slate-700 bg-background rounded-lg w-full focus:border-orange-500 transition-colors"
          type="text"
          placeholder="Street address"
          required
        />

        <div className="flex gap-4">
          <input
            name="city"
            onChange={handleAddressChange}
            value={address.city}
            className="p-2.5 px-4 outline-none border border-slate-200 dark:border-slate-700 bg-background rounded-lg w-full focus:border-orange-500 transition-colors"
            type="text"
            placeholder="City"
            required
          />
          <input
            name="state"
            onChange={handleAddressChange}
            value={address.state}
            className="p-2.5 px-4 outline-none border border-slate-200 dark:border-slate-700 bg-background rounded-lg w-full focus:border-orange-500 transition-colors"
            type="text"
            placeholder="State"
            required
          />
        </div>

        <div className="flex gap-4">
          <input
            name="zip"
            onChange={handleAddressChange}
            value={address.zip}
            className="p-2.5 px-4 outline-none border border-slate-200 dark:border-slate-700 bg-background rounded-lg w-full focus:border-orange-500 transition-colors"
            type="number"
            placeholder="Zip code"
            required
          />
          <input
            name="country"
            onChange={handleAddressChange}
            value={address.country}
            className="p-2.5 px-4 outline-none border border-slate-200 dark:border-slate-700 bg-background rounded-lg w-full focus:border-orange-500 transition-colors"
            type="text"
            placeholder="Country"
            required
          />
        </div>

        <input
          name="phone"
          onChange={handleAddressChange}
          value={address.phone}
          className="p-2.5 px-4 outline-none border border-slate-200 dark:border-slate-700 bg-background rounded-lg w-full focus:border-orange-500 transition-colors"
          type="text"
          placeholder="Phone number"
          required
        />

        <button className="bg-orange-500 text-white text-sm font-medium mt-2 py-3 rounded-lg hover:bg-orange-600 active:scale-95 transition-all">
          SAVE ADDRESS
        </button>
      </div>
    </form>
  );
};

export default AddressModal;
