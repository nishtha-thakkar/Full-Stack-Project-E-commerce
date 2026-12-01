import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../components/product/productSlice"
import cartReducer from "../components/cart/cartSlice"
import authReducer from "../components/auth/authSlice"
import orderReducer from "../components/order/orderSlice"

const initialReducer = (state = {}) => state;

export const store = configureStore({
    reducer:{
        product:productReducer,
        cart : cartReducer,
        auth : authReducer,
        // authReducer : to manage registration state
        //auth:authReducer: redux store ma auth name no data rakhe che
        order : orderReducer,
    },
})



//  configureStore - redux store banave che
// reducer : cart , login , product add krvanu

// store - website no shared state manage krse
