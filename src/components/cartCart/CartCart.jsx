import React from 'react'
import { RiDeleteBinLine } from "react-icons/ri";
// import image1 from "../../assets/image1.jpg"

import "./CartCart.css"
import { useDispatch } from 'react-redux';
import { RemoveItem } from '../../redux/cartSlice';
function CartCart({name , image,price,id}) {
    let dispathch = useDispatch()
  return (
    <div className='Cartcart'>
        <div className="left-cart">
            <img src={image} alt="" />
            <div className="name-price">
                <span>{name}</span>
                <span className='price'>Rs {price}/-</span>
            </div>
        </div>
        <div className="right-cart">
           <button onClick={()=>{
            dispathch(RemoveItem(id))
                      alert("Product Remove successfully..")

           }}>Remove <RiDeleteBinLine /></button>
        </div>
      
    </div>
  )
}

export default CartCart
