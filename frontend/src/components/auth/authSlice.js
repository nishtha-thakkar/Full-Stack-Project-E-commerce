import{createAsyncThunk, createSlice} from "@reduxjs/toolkit"
import axios from "axios"
import API_URL from "../../pages/config/api.js"

// registration new user using bakend api

export const registerNewUser = (
    createAsyncThunk (
        "auth/registerNewUser",

        async(registrationDetails , {rejectWithValue}) => {
            try{

                const response = await axios.post(`${API_URL}/giva/website/register` , 
                    registrationDetails,{
                        withCredentials : true
                    }
                );

                return response.data;

            }catch(error){

                return rejectWithValue(
                    error.response?.data?.message || "Registration failed"
                )


            }
        }
    )
);

// login user using bakend api


export const loginUser = createAsyncThunk(
    // loginuser - login api call krtu redux async thunk che
    "auth/loginUser",

    async({email , password} , 
        {rejectWithValue}) => {
            try{
                const response = await axios.post(`${API_URL}/giva/website/login` , 
                    {
                        email,
                        password
                    },

                    {
                        withCredentials : true
                    }
                );

                return response.data

            }catch(error){

                return rejectWithValue (
                    error.response?.data?.message || "Login failed. please try again."
                )
            }
        }
)


// ==========================================
 // LOGOUT USER ASYNC THUNK
 // ==========================================

export const logoutUser = createAsyncThunk(
    "auth/logoutUser",

    async (_, { rejectWithValue }) => {
        try {

            // Backend logout API call
            const response = await axios.post(
                `${API_URL}/giva/website/logout`,
                {},
                {
                    withCredentials: true
                }
            );

            // Return backend response
            return response.data;

        } catch (error) {

            // Return backend error to Redux
            return rejectWithValue(
                error.response?.data?.message ||
                "Logout failed. Please try again."
            );
        }
    }
);

// fetch current logged-in user profile

export const getUserProfile = createAsyncThunk(
    "auth/getUserProfile",

    async(_, {rejectWithValue}) => {

        try{

            const response = await axios.get(`${API_URL}/giva/website/profile` , 
                {
                    withCredentials :true,
                }
            );

            return response.data.user;

        }catch(error){

            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch user profile"
            )

        }
    }
)

// initial state

const initialState = {
    registeredUser : null,
    isRegistering : false,
    registrationError : null,
    registrationMessage : null,


    // login states

    isLoggingIn : false,
    loginError :null,
    loginMessage: null,
    loggedInUser :null,

    // logout

isLoggingOut : false,
logoutError : null,

//get profile

isFetchingProfile : false,
profileError : null,


// Step 15: Authentication Loading State બનાવીશું.
// અત્યારે Page Refresh થાય ત્યારે Redux State ફરી initialize થાય છે અને Backend માંથી User Profile આવવામાં થોડો સમય લાગે છે.
// આ દરમિયાન Navbar માં Login/Register દેખાઈ શકે છે, ભલે User પહેલેથી Logged In હોય.

authChecked : false,

// false- i have not checked login session yet 
// true - i have checked login session

}



// authentication redux slice

const authSlice = createSlice ({
    name : "auth",

    initialState,

    reducers:{},

    extraReducers : (builder) => {
        builder

        // registration api

        .addCase(registerNewUser.pending , (state) => {
            state.isRegistering = true;
            state.registrationError = null;
            state.registrationMessage = null;
        })

        .addCase(registerNewUser.fulfilled , (state , action) => {
            state.isRegistering = false;
            state.registeredUser = action.payload.user;
            state.registrationMessage = action.payload.message;
        })

        .addCase(registerNewUser.rejected , (state , action) => {
            state.isRegistering = false;
            state.registrationError = action.payload;
        })

        // login api

        .addCase(loginUser.pending , (state) => {
            state.isLoggingIn = true;
            state.loginError = null;
            state.loginMessage = null;
        })

        .addCase(loginUser.fulfilled , (state ,action) => {
            state.isLoggingIn = false;
            state.loggedInUser = action.payload.user;
            state.loginMessage = action.payload.message;
            state.loginError = null;
        })

        .addCase(loginUser.rejected , (state , action) => {
            state.isLoggingIn = false;
            state.loginError = action.payload || "Login failed";
            state.loginMessage = null;
        })

        // logout api

        .addCase(logoutUser.pending , (state) => {
            state.isLoggingOut = true;
            state.logoutError = null;
        })

        .addCase(logoutUser.fulfilled , (state ) => {
            state.isLoggingOut = false;
            state.loggedInUser = null;
            state.loginMessage = null;
            state.loginError = null;
            state.logoutError = null;
            
        })

        .addCase(logoutUser.rejected , (state , action) => {
            state.isLoggingOut = false;
            state.logoutError = action.payload || "Logout failed"
        })


        // get profile api

        .addCase(getUserProfile.pending , (state) => {
        state.isFetchingProfile = true;
        state.profileError = null;
        })

        .addCase(getUserProfile.fulfilled , (state , action) => {
            state.isFetchingProfile = false;
            state.loggedInUser = action.payload;

            // authentication check complete
             state.authChecked = true;

            state.profileError = null;
        })

        .addCase(getUserProfile.rejected , (state ,action) => {
            state.isFetchingProfile = false;

            // authentication check complete

            state.authChecked = true;
            state.profileError = action.payload || action.error.message
        })

        
    }

    // registerduser-details of register user
    //isregistering - register requet start che ke nai



    
})


export default authSlice.reducer;
