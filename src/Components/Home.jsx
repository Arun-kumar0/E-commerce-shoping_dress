import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css' 

const Home = () => {
  return (
    <div>
      <div id='container'>
      <img src="image/Backgroung.jpg" alt="Shoping image" id='background-image'/>

      <div id="firstnav">
        <h1>Dappa-<span id='kart'>Kart</span></h1>
      </div>
      <ul id='middle'>
        <li className='middle'>
          <Link to="/">Home</Link>
        </li >
        <li className='middle'>
          <Link to="/shopping">Shopping</Link>
        </li>
        <li className='middle'>
          <Link to="/about">About</Link>
        </li>
        <li className='middle'>
          <Link to="/contact">Contact Us</Link>
        </li>
      </ul>
      <ul id='last'>
        <li className='middle'>
          <Link to="/signin">Sign In</Link>
        </li>
      </ul>
      <div id="content">
        <p id='parafront'>Step into a world of style crafted <br></br> for today's generation.</p>
        <p id='parafront1'>Explore handpicked men’s and women’s outfits, along with premium watches that complete your look.<br></br>
Whether it’s casual, classic, or bold, we’ve got something to match your vibe. <br /> Your perfect style starts here</p>
      </div>
    </div>

    <footer id='footer'>
        <hr />
        <h3>Dabba Kart</h3>
        <div id="footers">
          <div id="store">
          <ul>
            <h4>Men's Fashion</h4>
            <li>Shirts</li>
            <li>T-Shirts</li>
            <li>Pants</li>
            <li>Accessories</li>
          </ul>
          <ul>
            <h4>Women's Fashion</h4>
            <li>Dresses</li>
            <li>Tops</li>
            <li>Sarees</li>
            <li>Accessories</li>
          </ul>
          <ul>
            <h4>Support</h4>
            <li>Contact Us</li>
            <li>Return Policy</li>
            <li>FAQs</li>
            <li>Shipping Info</li>
          </ul>
          <ul></ul>
          </div>
          <h3>Follow Us :</h3>
          <div id="icons">
            <img src="image/instagram.png" alt="instagram"/>
            <img src="image/facebook.png" alt="facebook" />
            <img src="image/social.png" alt="Youtube" />
            <img src="image/twitter.png" alt="twitter" />
          </div>
          <h4 id='rights'>© 2025 Dabba-Kart — All Rights Reserved</h4>
          <p>Designed & Developed by <span>Arun Kumar.</span></p>
        </div>
    </footer></div>
  )
}

export default Home