
import{createAsyncThunk, createSlice} from "@reduxjs/toolkit"
import axios from "axios"
// add to cart
import API_URL from "../../pages/config/api.js"

export const addToCart = createAsyncThunk(

    "cart/addToCart",

    async ({productId , quantity},
    {rejectWithValue}) => {
        try{

            const response = await axios.post(`${API_URL}/giva/website/cart/add-to-cart` , 

                {
                    productId,
                    quantity
                },

                {
                    withCredentials : true
                }
            );

            return response.data

        }catch(error){
            return rejectWithValue(
                error.response?.data?.message || "Failed to add product to cart"
            )

        }
    }



);

// get cart

export const getCart = createAsyncThunk(

    "cart/getCart",

    async(__, {rejectWithValue}) => { // _- api ma koi argument mokalvani nthi
        try{

            const response = await axios.get(`${API_URL}/giva/website/cart/get-cart` , 
                {
                    withCredentials : true // to send jwt cookies

            })

            return response.data

        }catch(error){

            return rejectWithValue(
                // rejectwithvalue - to handle error
                error.response?.data?.message || "Failed to fetch cart"
            )

        }
    }
)

// upadte cart -inc and dec quantity

export const updateCartQuantity = createAsyncThunk(

    "cart/updateCartQuantity",

    async({productId , quantity} , 
        {rejectWithValue}) => {
            try{

                const response = await axios.put(`${API_URL}/giva/website/cart/update-cart` , 
                    {
                        productId,
                        quantity
                    },
                    {
                        withCredentials : true
                    }
                );

                return response.data

            }catch(error){

                return rejectWithValue (  
                    //rejectwithvalue - to get error in bakend

                    error.response?.data?.message || "Failed to update cart quantity"
                )

            }
        }
)


// remove in the cart or delete in the cart

export const removeFromCart = createAsyncThunk (

    "cart/removeFromCart",

    async(productId ,
         {rejectWithValue}) => {
        try{

            const response = await axios.delete(`${API_URL}/giva/website/cart/remove-from-cart` , 
                {
                    data:{productId},
                    withCredentials : true  // login cookie send krva mate
                }
            );

            return response.data

        }catch(error){
            return rejectWithValue (
                // rejectwithvalue - to get error in bakend
                error.response?.data?.message || "Failed to remove product from cart"
            )

        }
    }
)

// Initial state

const initialState = {
    items:[],
    loading : false,
    error : null,
    message:null
};

//create cart slice

const cartSlice = createSlice({
    name : "cart",

    initialState,

    reducers:{},

    extraReducers:(builder) => {
        builder

        //addtocart api

        .addCase(addToCart.pending , (state) => {
            state.loading = true;
            state.error = null;
            state.message = null;
        })

      

        .addCase(addToCart.fulfilled , (state , action) => {
            state.loading = false;
            state.items = action.payload.cart.items;
            state.message = action.payload.message;
        })

       

        .addCase(addToCart.rejected , (state , action) => {
            state.loading = false,
            state.error = action.payload 
        })

       // get cart api

        .addCase(getCart.pending , (state) => {
            state.loading = true;
            state.error = null;
        })

     

        .addCase(getCart.fulfilled , (state , action) => {
            state.loading = false;
            state.items = action.payload.cart?.items || [];

            // if the cart in mongodb , so all items are stored in redux store and if we have no cart - to save empty array []
        })

        

        .addCase(getCart.rejected , (state, action) => {
            state.loading = false;
            state,error = action.payload
        })


        //  update cart api

        .addCase(updateCartQuantity.pending , (state) => {
            state.loading = true;
            state.error = null;
            state.message = null;
        })

        .addCase(updateCartQuantity.fulfilled , (state , action) => {
            state.loading = false;
            state.items = action.payload.cart.items;
            state.message = action.payload.message;
        })

        .addCase(updateCartQuantity.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload

        })

        // remove from the cart

        .addCase(removeFromCart.pending , (state) => {
            state.loading = true;
            state.error = null;
            state.message = null;
        })

        .addCase(removeFromCart.fulfilled , (state , action) => {
            state.loading = false;
            state.items.filter((item) => {
                const productId = item.product?._id || item.product;
                return productId !==action.meta.arg;   //action.meta.arg = delete krva matemokleli productid
            });

            state.message = action.payload.message;

        })

        .addCase(removeFromCart.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload;

        })


    }
})

export default cartSlice.reducer;