 import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

 
export const fetchWishlist = createAsyncThunk("wishlist/fetch", async (_, thunkAPI) => {
  try {
    const res = await api.get("/wishlist");
    return res.data;  
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || "Failed to fetch wishlist");
  }
});

 
export const addToWishlist = createAsyncThunk("wishlist/add", async (productId, thunkAPI) => {
  try {
    await api.post(`/wishlist/add/${productId}`);
    return productId;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || "Failed to add to wishlist");
  }
});

 
export const removeFromWishlist = createAsyncThunk("wishlist/remove", async (productId, thunkAPI) => {
  try {
    await api.delete(`/wishlist/remove/${productId}`);
    return productId;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || "Failed to remove from wishlist");
  }
});

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
       
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

       
      .addCase(addToWishlist.fulfilled, (state, action) => {
        if (!state.items.includes(action.payload)) {
          state.items.push(action.payload);
        }
      })

       
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.items = state.items.filter((id) => id !== action.payload);
      });
  },
});

export default wishlistSlice.reducer;
