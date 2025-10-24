import { createSlice } from "@reduxjs/toolkit";


const counterSlice=createSlice({
    name:"counter",
    initialState:{
        count:0
    },
    reducers:{
        increment:(state)=>{
            state.count++
        },
        decrement:(state)=>{
            state.count--
        },
        reset:(state)=>{
            //state.count=0
            return({...state,count:0})
        },
        incrementByValue:(state,action)=>{
            state.count+=action.payload
        }
    }
})

export const {increment,decrement,reset,incrementByValue} = counterSlice.actions
export default counterSlice.reducer