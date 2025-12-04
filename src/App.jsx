import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Home from '../Components/Home'
import About from '../Components/About'
import Contact from '../Components/Contact'
import Shopping from '../Components/Shopping'
import Signin from '../Components/Signin'
import Login from '../Components/login'
import Forgetpassword from '../Components/Forgetpassword'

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
