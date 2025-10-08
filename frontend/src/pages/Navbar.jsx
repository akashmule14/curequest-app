import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/main.css';
import logo from '../assets/curequest-logo.avif'; 

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="CureQuest Logo" className="navbar-logo" />
        <span className="navbar-brand">CureQuest</span>
      </div>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
};

export default Navbar;
