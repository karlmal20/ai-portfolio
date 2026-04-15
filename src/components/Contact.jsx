import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <footer id="contact" className="section contact">
      <div className="container contact-container">
        <div className="contact-info">
          <h2 className="section-title">Let's Connect</h2>
          <p>
            Whether you have a question, want to discuss an AI project, or just want to say hi, I'll try my best to get back to you!
          </p>
          <a href="mailto:hello@example.com" className="btn-contact-large">Say Hello</a>
        </div>
        <div className="social-links">
          <a href="#" className="social-link">GitHub</a>
          <a href="#" className="social-link">LinkedIn</a>
          <a href="#" className="social-link">Twitter</a>
        </div>
      </div>
      <div className="copyright">
        <p>&copy; {new Date().getFullYear()} AI Engineer Student. Designed & Built for the Future.</p>
      </div>
    </footer>
  );
};

export default Contact;
