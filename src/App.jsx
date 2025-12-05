import { useState } from 'react'
import Home from '../e-commerce/Components/Home'
import About from '../e-commerce/Components/About'
import Contact from '../e-commerce/Components/Contact'
import Shopping from '../e-commerce/Components/Shopping'
import Signin from '../e-commerce/Components/Signin'
import Login from '../e-commerce/Components/Login'
import Forgetpassword from '../e-commerce/Components/Forgetpassword'


import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <>
     <Router>
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shopping" element={<Shopping />} />
        <Route path="/about" element={<About />} />  
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forget" element={<Forgetpassword />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
