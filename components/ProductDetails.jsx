"use client";

import { addToCart } from "@/lib/features/cart/cartSlice";
import {
  StarIcon,
  TagIcon,
  EarthIcon,
  CreditCardIcon,
  UserIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import Counter from "./Counter";
import { useDispatch, useSelector } from "react-redux";

const ProductDetails = ({ product }) => {
  const productId = product.id;
  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";

  const cart = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const router = useRouter();

  const [mainImage, setMainImage] = useState(product.images[0]);

  const addToCartHandler = () => {
    dispatch(
      addToCart({
        productId,
        quantity: product.moq,
      }),
    );
  };

  const averageRating =
    product.rating.length > 0
      ? product.rating.reduce((acc, item) => acc + item.rating, 0) /
        product.rating.length
      : 0;

  return (
    <div className="flex max-lg:flex-col gap-12">
      {/* Images */}
      <div className="flex max-sm:flex-col-reverse gap-3">
        <div className="flex sm:flex-col gap-3">
          {product.images.map((image, index) => (
            <div
              key={index}
              onClick={() => setMainImage(image)}
              className="
                bg-muted/40 dark:bg-muted
                border border-border
                flex items-center justify-center
                size-26 rounded-lg
                cursor-pointer
                transition
                hover:border-primary
              "
            >
              <Image
                src={image}
                alt=""
                width={45}
                height={45}
                className="transition hover:scale-103 active:scale-95"
              />
            </div>
          ))}
        </div>

        <div
          className="
            flex justify-center items-center
            h-100 sm:size-113
            bg-muted/40 dark:bg-muted
            border border-border
            rounded-lg
          "
        >
          <Image src={mainImage} alt="" width={250} height={250} />
        </div>
      </div>

      {/* Details */}
      <div className="flex-1">
        <h1 className="text-3xl font-semibold text-foreground">
          {product.name}
        </h1>

        {/* Rating */}
        <div className="flex items-center mt-2">
          {Array(5)
            .fill("")
            .map((_, index) => (
              <StarIcon
                key={index}
                size={14}
                className="text-transparent mt-0.5"
                fill={averageRating >= index + 1 ? "#EAB308" : "#D1D5DB"}
              />
            ))}
          <p className="text-sm ml-3 text-muted-foreground">
            {product.rating.length} Reviews
          </p>
        </div>

        {/* Price */}
        <div className="mt-6">
          <div className="flex items-end gap-3 text-2xl font-semibold">
            <p className="text-foreground">
              {currency}
              {product.price}
            </p>
            <p className="text-xl text-muted-foreground line-through">
              {currency}
              {product.mrp}
            </p>
          </div>

          {/* MOQ — visually separated */}
          <div
            className="
              mt-2 inline-flex items-center gap-2
              rounded-md bg-amber-50 dark:bg-muted
              border border-amber-200 dark:border-border
              px-3 py-1.5 text-sm
            "
          >
            <span className="font-medium text-amber-700 dark:text-foreground">
              Minimum order:
            </span>
            <span className="font-semibold text-foreground">
              {product.moq} units
            </span>
          </div>
        </div>

        {/* Discount */}
        <div className="flex items-center gap-2 text-brand-accent mt-4">
          <TagIcon size={14} />
          <p>
            Save{" "}
            {(((product.mrp - product.price) / product.mrp) * 100).toFixed(0)}%
            right now
          </p>
        </div>

        {/* CTA */}
        <div className="flex items-end gap-5 mt-10">
          {cart[productId] && (
            <div className="flex flex-col gap-3">
              <p className="text-lg font-semibold text-foreground">Quantity</p>
              <Counter productId={productId} />
            </div>
          )}

          <button
            onClick={() =>
              !cart[productId] ? addToCartHandler() : router.push("/cart")
            }
            className="
              bg-primary text-white
              px-10 py-3 text-sm font-medium
              rounded-lg
              transition
              hover:bg-[#d97706]
              active:bg-[#c2410c]
              hover:scale-103
              active:scale-95
            "
          >
            {!cart[productId] ? "Add to Cart" : "View Cart"}
          </button>
        </div>

        <hr className="border-border my-6" />

        {/* Trust Indicators */}
        <div className="flex flex-col gap-4 text-muted-foreground">
          <p className="flex gap-3 items-center">
            <EarthIcon />
            Free shipping worldwide
          </p>
          <p className="flex gap-3 items-center">
            <CreditCardIcon />
            100% Secured Payment
          </p>
          <p className="flex gap-3 items-center">
            <UserIcon />
            Trusted by top brands
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
