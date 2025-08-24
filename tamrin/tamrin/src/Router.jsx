import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './Pages/Landing/Landing'
import About from './Pages/About/About'
import Contact from './Pages/Contact/Contact'
import Shop from './Pages/Services/Dropdown/Shop'
import Printing from './Pages/Services/Dropdown/Printing'
import Product from './Pages/Services/Dropdown/Product'
function Routing() {
    return (
        <Routes>
            <Route path="/" element={<Landing/>}/>
            <Route path="/about" element={<About/>}/>     
            <Route path="/services/shop" element={<Shop/>}/>
            <Route path="/services/printing" element={<Printing/>}/>
            <Route path="/services/product" element={<Product/>}/>
            <Route path="/contact" element={<Contact/>}/>   
        </Routes>
    )
}
export default Routing