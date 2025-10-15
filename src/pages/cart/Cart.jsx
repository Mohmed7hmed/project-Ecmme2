import React from 'react'
import "./Cart.css"
import CartCart from '../../components/cartCart/CartCart'
import { useSelector } from 'react-redux'
import ec from "../../assets/emptycart.png"


function Cart() {
  // جلب بيانات السلة من Redux
  const items = useSelector(state => state.cart)
let total = items.reduce((a, b) => a + b.price, 0)

  return (
   
   
      
    <div className="cart">
         <div className="price-section">
        <span>Total Product : {items.length}</span>
         <span>Total Product : {total}</span>
      </div>
        
      {items.length <= 0 ? (
        <div className='empty-cart'>
          <img src={ec} alt="Empty cart" />
          <h1>Empty Cart</h1>
        </div>
      ) :
       <div className="cartCart-section">
        {items.map((item) => (
  <CartCart 
    key={item.id} 
    name={item.name}  
    price={item.price}  
    image={item.image}  
    id={item.id} 
  />
))}
       </div>
      }
     
    </div>
   
  )
}

export default Cart
