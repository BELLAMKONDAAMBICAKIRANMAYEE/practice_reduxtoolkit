import React from 'react'
import { addItems,removeItems } from './store/Slices/Electronincs'
import { useSelector,useDispatch } from 'react-redux'
import { addItem,removeItem } from './store/Slices/Fashion'
function App() {
  let items=useSelector(state=>state.Electrical.items)
  let item=useSelector(state=>state.fashion.items)
  const dispatch= useDispatch()
  function getlast(){
    console.log("fashion items",item)
    console.log(dispatch(addItem("hi baby")))
  }
  function GetItemstosee(){
    console.log("items in list",items)
    
  }
  function AddLatestItems(){
    console.log("AddLatestItems")
    console.log(dispatch(addItems("Car")))
    console.log(dispatch(addItems("Bed")))
  }
  function RemoveTheItems(){
    console.log(dispatch(removeItems()))
  }
  return (
    <div>
      <button onClick={GetItemstosee}>GetItemstosee</button>
      <button onClick={AddLatestItems}>AddLatestItems</button>
      <button onClick={RemoveTheItems}>RemoveTheItems</button>
      <button onClick={getlast}>GetFashion</button>
    </div>
  )
}

export default App