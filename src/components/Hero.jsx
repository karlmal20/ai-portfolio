import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero section">
      <div className="container hero-content">
        <h2 className="greeting">Hello, I'm</h2>
        <h1 className="name">Computer Science Major</h1>
        <h3 className="role">Aspiring <span className="highlight">AI Engineer</span></h3>
        <p className="description">
          Passionate about artificial intelligence, system architecture, and building intelligent solutions. Currently focusing on machine learning and optimizing data structures.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-secondary">Get in Touch</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
