import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchAddress = createAsyncThunk(
  "address/fetchAddress",
  async (_, thunkAPI) => {
    try {
      const { data } = await axios.get("/api/address");
      return Array.isArray(data?.addresses) ? data.addresses : [];
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  },
);

const isValidAddress = (addr) =>
  addr &&
  typeof addr === "object" &&
  addr.name &&
  addr.city &&
  addr.state &&
  addr.zip;

const addressSlice = createSlice({
  name: "address",
  initialState: {
    list: [],
  },
  reducers: {
    addAddress: (state, action) => {
      if (isValidAddress(action.payload)) {
        state.list.unshift(action.payload);
      }
    },
    removeAddress: (state, action) => {
      state.list = state.list.filter((addr) => addr.id !== action.payload);
    },
    clearAddress: (state) => {
      state.list = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAddress.fulfilled, (state, action) => {
      state.list = (action.payload || []).filter(isValidAddress);
    });
  },
});

export const { addAddress, removeAddress, clearAddress } = addressSlice.actions;
export default addressSlice.reducer;
