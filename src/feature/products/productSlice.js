import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchData = createAsyncThunk("product", async () => {
  const res = await fetch("https://fakestoreapi.com//Products");
  const jsonRes = await res.json();
  return jsonRes.products;
});

const initialState = {
  items: [],
  status: undefined,
  error: null,
};
const productSlice = createSlice({
  name: "productSlice",

  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchData.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.items = action.payload;
    });
  },
});

export default productSlice.reducer;
