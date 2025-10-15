import React from 'react';
// import image1 from "../../assets/image1.jpg";
import "./Prodect.css"
import {useDispatch} from "react-redux"
import { AddItem } from '../../redux/cartSlice';
function Product({name , image,price,id}) {
   let dispatch= useDispatch()
  return (
    <div className='product'>
      <img src={image} alt="Samsung Galaxy M14 5G" />
      <div className="product-details">
        <span className='name'>{name}</span>
        <div className="price">Rs {price}</div>
        <button onClick={()=>{
          dispatch(AddItem({name:name, image:image , price:price , id:id}))
          alert("Product Added successfully..")
        }}>Add +</button>
      </div>
    </div>
  );
}

export default Product;
