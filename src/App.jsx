import React from 'react'
import Home from './pages/home/home'
import { BrowserRouter, Routes, Route , Navigate } from "react-router-dom"
import Nav from './components/nav/Nav'
import Footer from './components/Footer/Footer'
import Shop from"./pages/shop/shop.jsx"
import Cart from "./pages/cart/Cart.jsx"
import Contact from "./pages/contact/contact.jsx"

// function App() {
//   return (
//     <>
//       <BrowserRouter>
//         <Nav />
//         <Routes>
//           <Route path='/' element={<Home />} />
//           <Route path='/shop' element={<Shop/>} />
//           <Route path='/cart' element={<Cart/>} />
//           <Route path='/contact' element={<Contact/>} />
//   </Routes>
//         <Footer />
//       </BrowserRouter>
//     </>
//   )
// }

// export default App


import ProductDetail from "./components/prodect/ProductDetail.jsx"; // عدّل المسار حسب مكان الملف

function App() {
  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/shop' element={<Shop/>} />
          <Route path='/cart' element={<Cart/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/product/:id' element={<ProductDetail />} /> {/* هنا */}
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App;
