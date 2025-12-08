import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Forgetpassword.css';

const Forgetpassword = () => {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✔ Password validation INSIDE submit
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setError("");

    // If everything is ok → redirect
    navigate("/login");
  };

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

      <div id="forger-container">
        <div id="forger-box">
          <form onSubmit={handleSubmit}>

            <input
              type="email"
              placeholder="Enter your Email"
              required
            />

            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="Confirm Password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {error && <p style={{ color: "red" }}>{error}</p>}

            <button type="submit">Submit</button>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Forgetpassword
