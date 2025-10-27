import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-icon">🍱</div>
              <span>Tiffinbox</span>
            </div>
            <p>
              Experience authentic South Indian cuisine crafted with love and tradition. 
              Every meal tells a story of heritage and flavor.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="YouTube">📺</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#menu">Our Menu</a></li>
              <li><a href="#chef">Meet Chef</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>
                <p>123 Spice Street</p>
                <p>Flavor District, Chennai 600001</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <p>+91 98765 43210</p>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <p>hello@tiffinbox.com</p>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Opening Hours</h4>
            <div className="hours-item">
              <span>Monday - Friday</span>
              <span>11:00 AM - 10:00 PM</span>
            </div>
            <div className="hours-item">
              <span>Saturday - Sunday</span>
              <span>10:00 AM - 11:00 PM</span>
            </div>
            <div className="newsletter">
              <h5>Newsletter</h5>
              <div className="newsletter-form">
                <input type="email" placeholder="Your email" />
                <button className="subscribe-btn">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <p>&copy; 2024 Tiffinbox. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;