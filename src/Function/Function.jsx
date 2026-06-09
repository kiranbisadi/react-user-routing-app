import { useState } from "react";

function Counter() {
const [count,setCount]= useState(0)
const [clickCount,setClickCount] =useState(0)
 
function Increase(){
  if(count<20){
    setCount(count+1)
    setClickCount(clickCount+1)}
}
function Decrease(){
  if(count>0){
    setCount(count-1)
  setClickCount(clickCount+1)}
}
function Multiply(){
  setCount(count*2)
  setClickCount(clickCount+1)
}
function Division(){
  setCount(count/2)
  setClickCount(clickCount+1)
}
  return (
    // <div className="container">
      
    //  {ProductList.map((item) =>(
//       <Product 
//       key={item.id}
//       imageUrl={item.imageUrl}
//       productName={item.productName} 
//       price={item.price}
//       stockStatus={item.stockStatus}
//       />
//     ))}
//     </div>
//   )
    <div className="container">
      <h1>{count}</h1>
      <div>
        <button className="counter-btn" onClick={Increase}>Increase</button>
        <button className="counter-btn" onClick={Decrease}>Decrease</button>
        <button className="counter-btn" onClick={Multiply}>Multiply</button>
        <button className="counter-btn" onClick={Division}>Division</button>
      </div>
      <p>Clicked {clickCount} times</p>
    </div>
  )
}
export default Counter;