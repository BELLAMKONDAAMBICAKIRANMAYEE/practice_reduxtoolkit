import { createSlice } from "@reduxjs/toolkit";

const Electronincs=createSlice({
    name:"Electrical",
    initialState:{
        items:["Washing Machine","AC","Fridge"]
    },
    reducers:{
        addItems:(state,action)=>{
            console.log("items",action.payload)
            state.items.push(action.payload)
        },
        removeItems:(state,action)=>{
         state.items=[]
        }
    }
})

export const {addItems,removeItems}= Electronincs.actions;
export default Electronincs.reducer