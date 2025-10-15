// import React from 'react'
// import { FaShopify } from "react-icons/fa";
// import { FiShoppingCart } from "react-icons/fi";
// import { IoSearchOutline } from "react-icons/io5";
// import { Link } from 'react-router-dom';
// import "./Nav.css"
// import  { useDispatch, useSelector } from"react-redux"

// function Nav() {
  
  
//   let dispatch= useDispatch()
//   let items=useSelector(state=>state)
//   console.log(items);
  
//   return (
//     <div className='nav'>
//       <div className="top-nav">
//         <Link to="">
//         <div className="logo">
//             <span>V-Shop</span>
//             <FaShopify />
//             </div>
//         </Link>
//         <form className="search-box">
//           <input type="text" placeholder="Search products..."/>
//           <button ><IoSearchOutline /></button>
//         </form>
               

//         <Link to="/cart"><div className="cart-box">
//            <FiShoppingCart />
//            <span>{items.cart.length}</span>
//            </div>
//         </Link>

        
      

//       </div>
//       <div className="bottom-nav">
//        <Link to="/"> <li>Home</li></Link>
//        <Link to="/shop"> <li>Shop</li></Link>
//         <Link to="/cart"><li>Cart</li></Link>
//        <Link to="/contact"> <li>Contact</li></Link>
//       </div>
//     </div>
//   )
// }

// export default Nav



import React, { useState } from "react";
import { FaShopify } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { IoSearchOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AddItem, RemoveItem } from "../../redux/cartSlice"; // عدّل المسار حسب مكان slice
import { dummydata } from "../../dummydata";
import "./Nav.css";

function Nav() {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart); // slice name: cart

  // فلترة المنتجات حسب أول حرف
  const filteredProducts = dummydata.filter((product) =>
    product.name.toLowerCase().startsWith(searchTerm.toLowerCase())
  );

  const handleAdd = (product) => {
    dispatch(AddItem(product));
    setSearchTerm(""); // مسح البحث بعد الإضافة
  };

  return (
    <div className="nav">
      <div className="top-nav">
        <Link to="/">
          <div className="logo">
            <span>V-Shop</span>
            <FaShopify />
          </div>
        </Link>

        {/* Search Box */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <IoSearchOutline className="search-icon" />

          {searchTerm && (
            <div className="search-results">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div key={product.id} className="search-item">
                    <img src={product.image} alt={product.name} />
                    <span>{product.name}</span>
                    <button className="add-btn" onClick={() => handleAdd(product)}>
                      Add
                    </button>
                  </div>
                ))
              ) : (
                <div className="search-item">No products found</div>
              )}
            </div>
          )}
        </div>

        <Link to="/cart">
          <div className="cart-box">
            <FiShoppingCart />
            <span>{cartItems.length}</span>
          </div>
        </Link>
      </div>

      <div className="bottom-nav">
        <Link to="/"> <li>Home</li> </Link>
        <Link to="/shop"> <li>Shop</li> </Link>
        <Link to="/cart"> <li>Cart</li> </Link>
        <Link to="/contact"> <li>Contact</li> </Link>
      </div>
    </div>
  );
}

export default Nav;
