import { createSlice } from "@reduxjs/toolkit";


const addressSlice = createSlice({
    name:"user",
    initialState:{
        value:[],
    },
    reducers:{
        setValue(state,action){
            state.value.push(action.payload)
        }
    }
})
export const {setValue} = addressSlice.actions

export default addressSlice.reducer