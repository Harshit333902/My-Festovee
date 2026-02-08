"use client";
import Counter from "@/components/Counter";
import OrderSummary from "@/components/OrderSummary";
import PageTitle from "@/components/PageTitle";
import { deleteItemFromCart } from "@/lib/features/cart/cartSlice";
import { Trash2Icon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Cart() {
  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";

  const { cartItems } = useSelector((state) => state.cart);
  const products = useSelector((state) => state.product.list);

  const dispatch = useDispatch();

  const [cartArray, setCartArray] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const createCartArray = () => {
    let total = 0;
    const arr = [];

    for (const [productId, rawQty] of Object.entries(cartItems)) {
      const product = products.find((p) => p.id === productId);

      if (!product) continue;

      // ✅ MOQ CLAMP (critical fix)
      const safeQuantity = Math.max(Number(rawQty) || 0, product.moq ?? 1);

      arr.push({
        ...product,
        quantity: safeQuantity,
      });

      total += product.price * safeQuantity;
    }

    setCartArray(arr);
    setTotalPrice(total);
  };

  const handleDeleteItemFromCart = (productId) => {
    dispatch(deleteItemFromCart({ productId }));
  };

  useEffect(() => {
    if (products.length > 0) {
      createCartArray();
    }
  }, [cartItems, products]);

  return cartArray.length > 0 ? (
    <div className="min-h-screen mx-6 text-foreground">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <PageTitle
          heading="My Cart"
          text="items in your cart"
          linkText="Add more"
        />

        <div className="flex items-start justify-between gap-5 max-lg:flex-col">
          {/* Cart Table */}
          <table className="w-full max-w-4xl table-auto text-sm text-muted-foreground">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2">Product</th>
                <th className="text-center">Quantity</th>
                <th className="text-center">Total Price</th>
                <th className="text-center max-md:hidden">Remove</th>
              </tr>
            </thead>

            <tbody>
              {cartArray.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-border last:border-none"
                >
                  <td className="flex gap-3 py-4">
                    <div
                      className="
                        flex items-center justify-center
                        bg-muted/40 dark:bg-muted
                        size-18 rounded-md
                        border border-border
                      "
                    >
                      <Image
                        src={item.images[0]}
                        className="h-14 w-auto"
                        alt=""
                        width={45}
                        height={45}
                      />
                    </div>

                    <div>
                      <p className="max-sm:text-sm text-foreground">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.category}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Min order: {item.moq}
                      </p>
                      <p className="font-medium text-foreground">
                        {currency}
                        {item.price}
                      </p>
                    </div>
                  </td>

                  <td className="text-center">
                    <Counter productId={item.id} />
                  </td>

                  <td className="text-center font-medium text-foreground">
                    {currency}
                    {(item.price * item.quantity).toLocaleString()}
                  </td>

                  <td className="text-center max-md:hidden">
                    <button
                      onClick={() => handleDeleteItemFromCart(item.id)}
                      className="
                        text-red-500
                        hover:bg-red-500/10
                        p-2.5 rounded-full
                        active:scale-95
                        transition
                      "
                    >
                      <Trash2Icon size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Summary */}
          <OrderSummary totalPrice={totalPrice} items={cartArray} />
        </div>
      </div>
    </div>
  ) : (
    <div className="min-h-[80vh] mx-6 flex items-center justify-center text-muted-foreground">
      <h1 className="text-2xl sm:text-4xl font-semibold">Your cart is empty</h1>
    </div>
  );
}
