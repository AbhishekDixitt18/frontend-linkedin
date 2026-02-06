// This file willl contain actions + reducers along with the initial state for the user slice of the store

import { createSlice } from "@reduxjs/toolkit";

//create initial state

const initialState = {
    //initially no user has loged in
    currentUser: null
}

//create user slice
const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        //action
        //state -> initialState
        loginSuccessful : (state, action) => {
            //modify the initial state
            state.currentUser = action.payload;
            //payload is the data that u pass when you call this action
        }
    }
})

//export the action
export const { loginSuccessful } = userSlice.actions;

//export the reducer
export default userSlice.reducer;