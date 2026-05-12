import { configureStore } from "@reduxjs/toolkit";
import Electronincs from './Slices/Electronincs'
import Fashion from './Slices/Fashion'
const store=configureStore({
    reducer:{
     Electrical:Electronincs,
     fashion:Fashion
    }
})
export default store;