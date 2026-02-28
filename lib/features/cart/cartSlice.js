import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

let debounceTimer = null;

export const uploadCart = createAsyncThunk(
  "cart/uploadCart",
  async (_, thunkAPI) => {
    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(async () => {
      try {
        const { cartItems } = thunkAPI.getState().cart;

        await axios.post("/api/cart", {
          cart: cartItems,
        });
      } catch (error) {
        // Suppress unhandled promise rejection
        console.error("Failed to upload cart:", error);
      }
    }, 800);
  },
);

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, thunkAPI) => {
    try {
      const { data } = await axios.get("/api/cart");
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    total: 0,
    cartItems: {},
  },
  reducers: {
    addToCart: (state, action) => {
      const { productId, quantity = 1 } = action.payload;

      if (!state.cartItems[productId]) {
        state.cartItems[productId] = quantity;
        state.total += quantity;
      } else {
        state.cartItems[productId] += 1;
        state.total += 1;
      }
    },

    removeFromCart: (state, action) => {
      const { productId } = action.payload;
      if (!state.cartItems[productId]) return;

      state.cartItems[productId]--;
      state.total--;

      if (state.cartItems[productId] === 0) {
        delete state.cartItems[productId];
      }
    },
    deleteItemFromCart: (state, action) => {
      const { productId } = action.payload;
      state.total -= state.cartItems[productId] || 0;
      delete state.cartItems[productId];
    },
    clearCart: (state) => {
      state.cartItems = {};
      state.total = 0;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCart.fulfilled, (state, action) => {
      state.cartItems = action.payload.cart || {};
      state.total = Object.values(state.cartItems).reduce(
        (sum, qty) => sum + qty,
        0,
      );
    });
  },
});

export const { addToCart, removeFromCart, clearCart, deleteItemFromCart } =
  cartSlice.actions;

export default cartSlice.reducer;
