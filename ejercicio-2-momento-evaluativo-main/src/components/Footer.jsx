import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>URBAN THREADS</h3>
          <p>Redefining urban style with minimalist designs and premium quality.</p>
        </div>
        
        <div className="footer-section">
          <h4>LINKS</h4>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>HELP</h4>
          <ul>
            <li>Size Guide</li>
            <li>Shipping</li>
            <li>Returns</li>
            <li>FAQ</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 Urban Threads. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;