import React from 'react'
import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
  return (
    <div>
      <div id='about-container'>
        <img src="/image/aboutbackground.jpg" alt="background image" id='about-image'/>


        <div id='about-firstnav'>
        <h1>Dappa-<span id='kart'>Kart</span></h1>
      </div>
      <ul id='about-middle'>
        <li className='middle'>
          <Link to="/">Home</Link>
        </li >
        <li className='middle'>
          <Link to="/Shopping">Shopping</Link>
        </li>
        <li className='middle'>
          <Link to="/About">About</Link>
        </li>
        <li className='middle'>
          <Link to="/contact">Contact Us</Link>
        </li>
      </ul>
      <ul id='about-last'>
        <li className='middle'>
          <Link to="/signin">Sign In</Link>
        </li>
      </ul>
        <div id="abouts-header">
          <h1 id='about-us'>About Us</h1>
        </div>
      <div id='about-header'>
        
        <h2 id='about-para1'>Welcome to TrendZone Dabba-Kart.</h2>
      </div>  
      <div id="about-para">
        <p>
          We’re here to bring you the latest styles in men’s and women’s fashion, 
          along with premium watches that complete your look. Our mission is simple — to offer 
          high-quality products at affordable prices, with designs that match today’s trends.
        </p>
        <p>
          We believe that fashion is not just about clothing; it’s about confidence. 
          Whether you're getting ready for an important meeting, a casual day out, or 
          a special occasion, we’ve got outfits and accessories that help you feel your best.
        </p>
        <p>
          At TrendZone, every product is handpicked with care. We focus on quality, comfort, 
          and style so you get a shopping experience that is smooth, reliable, and enjoyable.
        </p>
        <h5>
          Thank you for choosing us.<br></br>Your style journey starts here.
        </h5>
      </div>
      </div>
      
    </div>
    
  )
}

export default About