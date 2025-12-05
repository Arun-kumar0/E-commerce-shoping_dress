import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Signin.css";

const Signin = () => {
  const [popup, setPopup] = useState(false);
  const [userName, setUserName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setPopup(true);
  };

  // 🟢 useEffect will run ONLY when popup = true
  useEffect(() => {
    if (popup) {
      const timer = setTimeout(() => {
        setPopup(false);
      }, 3000);

      return () => clearTimeout(timer); // cleanup
    }
  }, [popup]);

  return (
    <div>
      <div id="about-firstnav">
        <h1>
          Dappa-<span id="kart">Kart</span>
        </h1>
      </div>

      <ul id="about-middle">
        <li className="middle"><Link to="/">Home</Link></li>
        <li className="middle"><Link to="/Shopping">Shopping</Link></li>
        <li className="middle"><Link to="/About">About</Link></li>
        <li className="middle"><Link to="/contact">Contact Us</Link></li>
      </ul>

      <ul id="about-last">
        <li className="middle"><Link to="/signin">Sign In</Link></li>
      </ul>

      <div id="selection">
        {popup && (
          <div className="popup">
            <div className="popup-box">
              <h3>Thank You!</h3>
              <p>Successfully signed in</p>
              <p>Welcome back, {userName}</p>
            </div>
          </div>
        )}

        <div id="signin-container">
          <div id="signin-box">
            <h2>Sign in</h2>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />

              <input type="tel" placeholder="Phone Number" required />
              <input type="password" placeholder="Password" required />
              <input type="email" placeholder="Email" required />

              <button type="submit">Sign In</button>

              <p>
                Already have Account? <Link to="/login">Log In</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signin;
