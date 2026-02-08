"use client";

import { addToCart, removeFromCart } from "@/lib/features/cart/cartSlice";
import { useDispatch, useSelector } from "react-redux";

const Counter = ({ productId }) => {
  const dispatch = useDispatch();

  const { cartItems } = useSelector((state) => state.cart);

  const product = useSelector((state) =>
    state.product.list.find((p) => p.id === productId),
  );

  // Defensive defaults
  const quantity = cartItems[productId] || 0;
  const moq = product?.moq ?? 1;

  const addToCartHandler = () => {
    dispatch(addToCart({ productId }));
  };

  const removeFromCartHandler = () => {
    if (quantity <= moq) return; // 🚫 hard stop
    dispatch(removeFromCart({ productId }));
  };

  return (
    <div className="inline-flex items-center gap-1 sm:gap-3 px-3 py-1 rounded border border-slate-200 max-sm:text-sm text-muted-foreground">
      <button
        onClick={removeFromCartHandler}
        disabled={quantity <= moq}
        className={`
          p-1 select-none
          ${
            quantity <= moq
              ? "opacity-40 cursor-not-allowed"
              : "hover:text-foreground"
          }
        `}
      >
        -
      </button>

      <p className="p-1 min-w-6 text-center text-foreground">{quantity}</p>

      <button
        onClick={addToCartHandler}
        className="p-1 select-none hover:text-foreground"
      >
        +
      </button>
    </div>
  );
};

export default Counter;
