import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk(
  "product/fetchProducts",
  async ({ storeId }, thunkAPI) => {
    try {
      const { data } = await axios.get(
        "/api/products" + (storeId ? `?storeId=${storeId}` : ""),
      );

      // ✅ normalize MOQ here
      const normalizedProducts = data.products.map((product) => ({
        ...product,
        moq:
          Number.isInteger(product.moq) && product.moq >= 1 ? product.moq : 1,
      }));

      return normalizedProducts;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  },
);

const productSlice = createSlice({
  name: "product",
  initialState: {
    list: [],
  },
  reducers: {
    setProduct: (state, action) => {
      // ✅ normalize here too (manual set safety)
      state.list = action.payload.map((product) => ({
        ...product,
        moq:
          Number.isInteger(product.moq) && product.moq >= 1 ? product.moq : 1,
      }));
    },
    clearProduct: (state) => {
      state.list = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.list = action.payload;
    });
  },
});

export const { setProduct, clearProduct } = productSlice.actions;

export default productSlice.reducer;
