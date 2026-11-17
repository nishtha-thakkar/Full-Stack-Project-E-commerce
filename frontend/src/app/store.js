import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../components/product/productSlice"

const initialReducer = (state = {}) => state;

export const store = configureStore({
    reducer:{
        product:productReducer,
    },
})



//  configureStore - redux store banave che
// reducer : cart , login , product add krvanu

// store - website no shared state manage krse
