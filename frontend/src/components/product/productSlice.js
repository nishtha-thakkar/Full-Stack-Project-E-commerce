import { createAsyncThunk , createSlice } from "@reduxjs/toolkit"
import axios from "axios";

export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async(__, {rejectWithValue}) =>{
        try{

            const response = await axios.get("http://localhost:8080/giva/website/product/get-product");
            console.log("response" , response.data)
            return response.data



        }catch(error){
            return rejectWithValue(
                console.log("Error" , error),
                error.response?.data?.message || error.message
            )
        }
    }
)

const productSlice = createSlice({
    name : "products",

    initialState :{
        products :[],
        loading:false,
        error:null,

        
    },

    reducers:{},

    extraReducers:(builder) => {
        builder
        .addCase(fetchProducts.pending , (state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(fetchProducts.fulfilled , (state , action) => {
            //state = redux store no current state
            // action=api mathi malela result ni information
            state.loading = false;
            //api response format agad confirm krisu
         state.products = action.payload.products || [];
         state.error= null;

        })

        .addCase(fetchProducts.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload


        })
    }
})

export default productSlice.reducer;