import { createSlice } from "@reduxjs/toolkit";

const Fashion=createSlice({
    name:"fashion",
    initialState:{
        items:["kids","men","women"]
    },
    reducers:{
        addItem:(state,action)=>{
            console.log("items",action.payload)
            state.items.push(action.payload)
        },
        removeItem:(state,action)=>{
         state.items=[]
        }
    }
})

export const {addItem,removeItem}= Fashion.actions;
export default Fashion.reducer