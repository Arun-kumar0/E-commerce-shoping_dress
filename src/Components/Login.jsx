import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Signin.css";
import "./Login.css";

const Login = () => {
  const [popup, setPopup] = useState(false);
  const [userName, setUserName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setPopup(true);
  };

  // Auto-hide popup after 3 seconds
  useEffect(() => {
    if (popup) {
      const timer = setTimeout(() => {
        setPopup(false);
      }, 3000);

      return () => clearTimeout(timer);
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
        <li className="middle"><Link to="/shopping">Shopping</Link></li>
        <li className="middle"><Link to="/about">About</Link></li>
        <li className="middle"><Link to="/contact">Contact Us</Link></li>
      </ul>

      <ul id="about-last">
        <li className="middle"><Link to="/signin">Sign In</Link></li>
      </ul>

      <div id="selection">

        {/* Popup */}
        {popup && (
          <div className="popup">
            <div className="popup-box">
              <h3>Welcome Back {userName}!</h3>
              <p>You have successfully logged in.</p>
            </div>
          </div>
        )}

        {/* Signin form */}
        <div id="signin-container">
          <div id="signin-box">
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="UserName or Email"
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}  // FIXED
              />

              <input 
                type="password" 
                placeholder="Password" 
                required 
              />

              <button type="submit">Log In</button>
              <p>
                Don't Have Account? <Link to="/signin">Sign IN</Link>
              </p>

              <Link to="/forget" id="forget-password">Forget Password</Link>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
