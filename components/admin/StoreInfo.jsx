"use client";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";

const StoreInfo = ({ store }) => {
  return (
    <div className="flex-1 space-y-2 text-sm text-slate-700 dark:text-muted-foreground">
      {/* Store Logo */}
      <Image
        width={100}
        height={100}
        src={store.logo}
        alt={store.name}
        className="
          max-w-20 max-h-20 object-contain rounded-full
          shadow-sm dark:shadow-none
          max-sm:mx-auto
        "
      />

      {/* Name + Username + Status */}
      <div className="flex flex-col sm:flex-row gap-3 items-center">
        <h3 className="text-xl font-semibold text-slate-800 dark:text-foreground">
          {store.name}
        </h3>

        <span className="text-sm text-slate-500 dark:text-muted-foreground">
          @{store.username}
        </span>

        {/* Status Badge */}
        <span
          className={`
            text-xs font-semibold px-4 py-1 rounded-full
            ${
              store.status === "pending"
                ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-500/15 dark:text-yellow-400"
                : store.status === "rejected"
                  ? "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-400"
                  : "bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-400"
            }
          `}
        >
          {store.status}
        </span>
      </div>

      {/* Description */}
      <p className="my-5 max-w-2xl text-muted-foreground">
        {store.description}
      </p>

      {/* Contact Info */}
      <p className="flex items-center gap-2">
        <MapPin
          size={16}
          className="text-slate-400 dark:text-muted-foreground"
        />
        {store.address}
      </p>

      <p className="flex items-center gap-2">
        <Phone
          size={16}
          className="text-slate-400 dark:text-muted-foreground"
        />
        {store.contact}
      </p>

      <p className="flex items-center gap-2">
        <Mail size={16} className="text-slate-400 dark:text-muted-foreground" />
        {store.email}
      </p>

      {/* Applied Info */}
      <p className="mt-5 text-slate-600 dark:text-muted-foreground">
        Applied on{" "}
        <span className="text-xs">
          {new Date(store.createdAt).toLocaleDateString()}
        </span>{" "}
        by
      </p>

      {/* User */}
      <div className="flex items-center gap-2 text-sm">
        <Image
          width={36}
          height={36}
          src={store.user.image}
          alt={store.user.name}
          className="w-9 h-9 rounded-full"
        />
        <div>
          <p className="font-medium text-slate-700 dark:text-foreground">
            {store.user.name}
          </p>
          <p className="text-slate-400 dark:text-muted-foreground">
            {store.user.email}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StoreInfo;
