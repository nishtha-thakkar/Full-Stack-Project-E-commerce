import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import API_URL from "../../pages/config/api.js";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (__, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/giva/website/product/get-product`,
      );
      console.log("response", response.data);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        console.log("Error", error),
        error.response?.data?.message || error.message,
      );
    }
  },
);

// admin new product add kari ske

export const addProduct = createAsyncThunk(
  "products/addProduct",

  async (formData, { rejectWithValue }) => {
    // formdata - product details and img send krse

    try {
      const response = await axios.post(
        `${API_URL}/giva/website/product/add-product`,

        formData,
        {
          withCredentials: true,
        },
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

// Admin existing product update kari sake

export const updateProduct = createAsyncThunk(
  "products/updateProduct",

  async ({ id, productData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/giva/website/product/update-product/${id}`,
        productData,
        {
          withCredentials: true,
        },
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update product",
      );
    }
  },
);

// Admin product delete kari sake

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",

  async (id, { rejectWithValue }) => {

    try {

      const response = await axios.delete(
        `${API_URL}/giva/website/product/delete-product/${id}`,
        {
          withCredentials: true
        }
      );

      return {
        id,
        message: response.data.message
      };

    } catch (error) {

      return rejectWithValue(
        error.response?.data?.message ||
        "Failed to delete product"
      );

    }

  }
);

const productSlice = createSlice({
  name: "products",

  initialState: {
    products: [],
    loading: false,
    error: null,

    addLoading: false,
    addError: null,
    message: null,

    updateLoading: false,
    updateError: null,

    deleteLoading : false,
    deleteError : null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        //state = redux store no current state
        // action=api mathi malela result ni information
        state.loading = false;
        //api response format agad confirm krisu
        state.products = action.payload.products || [];
        state.error = null;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add Product Pending

      .addCase(addProduct.pending, (state) => {
        state.addLoading = true;
        state.addError = null;
        state.message = null;
      })

      // Add Product Fulfilled

      .addCase(addProduct.fulfilled, (state, action) => {
        state.addLoading = false;

        state.products.push(action.payload.product);

        state.message = action.payload.message;
        state.addError = null;
      })

      // Add Product Rejected

      .addCase(addProduct.rejected, (state, action) => {
        state.addLoading = false;
        state.addError = action.payload;
      })

      // Update Product - Pending

      .addCase(updateProduct.pending, (state) => {
        state.updateLoading = true;
        state.updateError = null;
        state.message = null;
      })

      // Update Product - Fulfilled

      .addCase(updateProduct.fulfilled, (state, action) => {
        state.updateLoading = false;

        const updatedProduct = action.payload.product;

        state.products = state.products.map((product) =>
          product._id === updatedProduct._id ? updatedProduct : product,
        );

        state.message = action.payload.message;
        state.updateError = null;
      })

      // Update Product - Rejected

      .addCase(updateProduct.rejected, (state, action) => {
        state.updateLoading = false;
        state.updateError = action.payload;
      })

      // Delete Product - Pending

.addCase(deleteProduct.pending, (state) => {

  state.deleteLoading = true;
  state.deleteError = null;
  state.message = null;

})

// Delete Product - Fulfilled

.addCase(deleteProduct.fulfilled, (state, action) => {

  state.deleteLoading = false;

  // Deleted product ne Redux mathi remove karva

  state.products = state.products.filter(
    (product) => product._id !== action.payload.id
  );

  state.message = action.payload.message;

})

// Delete Product - Rejected

.addCase(deleteProduct.rejected, (state, action) => {

    state.deleteLoading = false;
    state.deleteError = action.payload;

});

    }

});

export default productSlice.reducer;