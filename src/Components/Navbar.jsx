import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav id="navbar">
      <h1 id="logo">
        Dappa-<span id="kart">Kart</span>
      </h1>

      <ul id="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shopping">Shopping</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
      </ul>

      <ul id="nav-auth">
        <li><Link to="/signin">Sign In</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
