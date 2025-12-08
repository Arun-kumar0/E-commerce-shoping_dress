import React, { useState } from 'react'
import './contact.css'
import { Link } from 'react-router-dom'


const Contact = () => {
  const [popup, setPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPopup(true);  // show popup
  };
  return (
    <div id='contact-container'>
        <div id="contact-nav">
              <div id='contant-firstnav'>
                    <h1>Dappa-<span id='kart'>Kart</span></h1>
                  </div>
                  <ul id='contant-middle'>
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
                  <ul id='contant-last'>
                    <li className='middle'>
                      <Link to="/signin">Sign In</Link>
                    </li>
                    
                  </ul>
        </div>
        <div id="contact-container1">
      
      {/* Popup */}
      {popup && (
        <div className="popup">
          <div className="popup-box">
            <h3>Thank You!</h3>
            <p>Your message has been received.</p>
            <button onClick={() => setPopup(false)}>OK</button>
          </div>
        </div>
      )}
      <div id="contact-container1">
      <div id="contact-box">
        <h2>Contact Us</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
      </div>
    </div>
    </div>
  
  )
}

export default Contact