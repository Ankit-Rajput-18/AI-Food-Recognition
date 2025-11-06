import React from 'react';
import { Link } from 'react-router-dom';
import { FaUtensils, FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="f-col">
          <div className="f-brand">
            <FaUtensils className="f-icon" />
            <span>AI FoodHub</span>
          </div>
          <p>Your AI-powered cooking companion. Recognize dishes, get smart suggestions, and cook better.</p>
          <div className="f-social">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook/></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram/></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter/></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin/></a>
          </div>
        </div>

        <div className="f-col">
          <h4>Product</h4>
          <ul>
            <li><Link to="/recognize">AI Recognize</Link></li>
            <li><Link to="/suggest">AI Suggest</Link></li>
            <li><Link to="/cook-with-me">Cook With Me</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
          </ul>
        </div>

        <div className="f-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/privacy">Privacy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
          </ul>
        </div>

        <div className="f-col">
          <h4>Get updates</h4>
          <form className="f-news" onSubmit={(e)=>e.preventDefault()}>
            <input type="email" placeholder="Your email" />
            <button type="submit" className="btn btn-primary btn-sm">Subscribe</button>
          </form>
          <small>Get tips, new recipes and features in your inbox.</small>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} AI FoodHub. All rights reserved.</p>
        <p>Made with ❤️ for food lovers.</p>
      </div>
    </footer>
  );
};

export default Footer;
