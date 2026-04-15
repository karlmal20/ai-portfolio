import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-content">
        <a href="#hero" className="logo">
          AI<span className="accent">.</span>ENG
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Class Work</a>
          <a href="#contact" className="btn-contact">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
