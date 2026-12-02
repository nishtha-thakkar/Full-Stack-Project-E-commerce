import BASE_URL from "../../pages/config/api.js"
const API_URL = `${BASE_URL}/giva/website/order`;
import { createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";


// user no order place krva mate

export const placeOrder = createAsyncThunk(
    "order/placeOrder",

    async(shippingAddress , {rejectWithValue}) => {
        try{

            const response = await axios.post(`${API_URL}/place-order` , 
                {shippingAddress},
                {withCredentials:true}
            );

            return response.data;

        }catch(error){

            return rejectWithValue(
                error.response?.data?.message || "Failed to place order"
            )

        }

    }
);


// login thayela user no order melavava

export const getMyOrder = createAsyncThunk(
    "order/getMyOrder",

    async(_, {rejectWithValue}) => {
        try{

            const response = await axios.get(`${API_URL}/my-order` ,
                {withCredentials : true}
            );

            return response.data;

        }catch(error){

            return rejectWithValue(
                error.response?.data?.message || "failed to fetch product"
            )

        }
    }
)

//Admin seee all products of user

export const getAllOrder = createAsyncThunk(
    "order/getAllOrder",

    async(_, {rejectWithValue}) => {

        try{
            const response = await axios.get(`${API_URL}/all-order` ,
                {withCredentials : true}
            )
            return response.data
        }catch(error){
            return rejectWithValue(
            error.response?.data?.message || "failed to fetch all product"
            )
        }
    }
)

// admin order status update kri ske

export const updateOrderStatus = createAsyncThunk(
    "order/updateOrderStatus",

    async({orderId , status} , {rejectWithValue}) => {

        try{
            const response = await axios.patch(`${API_URL}/update-status/${orderId}` ,
                {status},
                {withCredentials : true}
            )

            return response.data;

        }catch(error){
            error.response?.data?.message ||"failed to update order status"

        }
    }
)

// to get single orderdetails

export const getSingleOrder = createAsyncThunk(
    "order/getSingleOrder",

    async(orderId , {rejectWithValue}) => {

        try{

            const response = await axios.get(`${API_URL}/single-order/${orderId}` , 
                {withCredentials : true}
            );

            return response.data

        }catch(error){
            return rejectWithValue(
            error.response?.data?.message || "Failed to fetch order"
            );

        }
    }
)

// Get logged-in user's orders // login thayela user na order get krse

export const getMyOrders = createAsyncThunk(
  "order/getMyOrders",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
       `${API_URL}/my-orders`,
        {
          withCredentials: true
        }
      );

      return response.data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        "Failed to fetch orders"
      );
    }
  }
);

// initial state

const initialState = {
    myOrders : [],
    allOrders : [],
    singleOrder : null,
    placeOrder : null,
    loading :false,
    error : null,
    message : null,
    ordersLoading : false,
    ordersError : null
}

// order slice

const orderSlice = createSlice ({
    name : "order",

    initialState,

    reducers : {

        clearOrderMessage: (state) => {
            state.message = null;
            state.error= null;
        },

        clearOrderState : () =>initialState,

    },

    extraReducers :(builder) => {
        builder

        // place order

        .addCase(placeOrder.pending , (state) => {
            state.loading = true;
            state.error = null;
            state.message = null;
            state.placeOrder = null;
        })

        .addCase(placeOrder.fulfilled , (state, action) => {
            state.loading = false;
            state.placeOrder = action.payload.order;
            state.message = action.payload.message;
        })

        .addCase(placeOrder.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload;
        })

        // // get my order

        .addCase(getMyOrder.pending , (state) => {
            state.loading = true;
            state.error = null;
            state.myOrders =[];
        })

        .addCase(getMyOrder.fulfilled , (state, action) => {
            state.loading = false;
            state.myOrders= action.payload.orders;
        })

        .addCase(getMyOrder.rejected , (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })

        // get all orders - admin

        .addCase(getAllOrder.pending , (state) => {
            state.loading = true;
            state.allOrders=[];
            state.error = null;
        })

        .addCase(getAllOrder.fulfilled , (state , action) => {
            state.loading = false;
            state.allOrders = action.payload.orders;
        })

        .addCase(getAllOrder.rejected , (state,action)=>{
            state.loading = false;
            state.error = action.payload
        })

        //update order status

        .addCase(updateOrderStatus.pending , (state) =>{
            state.loading = true;
            state.error = null;
            state.message = null;
        })

        .addCase(updateOrderStatus.fulfilled , (state , action) => {
            state.loading = false;
            
            const updateOrder = action.payload.order;

            state.allOrders = state.allOrders.map((order) => order._id === updateOrder._id ? {...order , status : updateOrder.status}:order)

            if(state.singleOrder?._id === updateOrder._id){
                state.singleOrder.status = updateOrder.status
            }

            state.message = action.payload.message;
        })

        .addCase(updateOrderStatus.rejected , (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })

        // get single order

        .addCase(getSingleOrder.pending , (state) => {
            state.loading = true;
            state.error = null;
            state.singleOrder = null;
        })

        .addCase(getSingleOrder.fulfilled , (state, action) => {
            state.loading = false;
            state.singleOrder = action.payload.order;
        })

        .addCase(getSingleOrder.rejected , (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })

        // Get My Orders - Pending

.addCase(getMyOrders.pending, (state) => {
  state.ordersLoading = true;
  state.ordersError = null;
})

// Get My Orders - Fulfilled

.addCase(getMyOrders.fulfilled, (state, action) => {
  state.ordersLoading = false;
  state.myOrders = action.payload.orders || [];
})

// Get My Orders - Rejected

.addCase(getMyOrders.rejected, (state, action) => {
  state.ordersLoading = false;
  state.ordersError = action.payload;
  state.myOrders = [];
})


    }
});

export const {
    clearOrderMessage,
    clearOrderState
} = orderSlice.actions;

export default orderSlice.reducer;



