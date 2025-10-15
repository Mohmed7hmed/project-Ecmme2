import React, { useState } from 'react'
import "./Shop.css"
import { FaShopify } from "react-icons/fa";

import { category } from '../../Category'
import Prodect from '../../components/prodect/prodect' // تأكد الاسم مطابق لاسم الملف بالضبط
import { dummydata } from '../../dummydata'

function Shop() {

  const [cate, setCate] = useState(dummydata)

  function filterProducts(category) {
    if(category==="All"){
      setCate(dummydata)
    }else{
          
    const updatedata = dummydata.filter((item) => item.category === category)
    setCate(updatedata)
    }
  }

  return (
    <div className='shop'>
      <div className="heading">
        <span>Shop</span>
         <FaShopify />
      </div>
      <div className="category-section">
        {category.map((item, index) => (
          <div key={index} className="category-card" onClick={() => filterProducts(item.name)}>
            <img src={item.image} alt={item.name} />
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      <div className="product-section">
        {cate.map((item) => (
          <Prodect  name={item.name} price={item.price} 
          image={item.image} id={item.id} />
        ))}
      </div>
    </div>
  )
}

export default Shop
