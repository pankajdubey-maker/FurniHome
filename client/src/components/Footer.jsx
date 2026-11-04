import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <Link className="navbar-brand brand" to="/admin">
              <i className="bi bi-house-heart"></i> Furni<span>Home</span>
              <small>LIVE BEAUTIFULLY</small>
            </Link>
            <p className="footer-about">Furniture for thoughtful spaces and the moments that make a house feel like home.</p>
            <div className="social-links">
              <a href="#contact" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
              <a href="#contact" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
              <a href="#contact" aria-label="Pinterest"><i className="bi bi-pinterest"></i></a>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <h3>Explore</h3>
            <a href="#home">Home</a><a href="#categories">Categories</a>
            <a href="#products">Shop</a><a href="#about">Our Story</a>
            <Link to="/admin" className="footer-admin-link"><i className="bi bi-shield-lock me-1"></i> Admin Login</Link>
          </div>
          <div className="col-6 col-lg-3">
            <h3>Customer Care</h3>
            <a href="#contact">Contact Us</a><a href="#contact">Delivery Information</a>
            <a href="#contact">Returns &amp; Exchanges</a><a href="#contact">FAQs</a>
          </div>
          <div className="col-lg-3">
            <h3>Get in Touch</h3>
            <p><i className="bi bi-envelope me-2"></i> hello@furnihome.example</p>
            <p><i className="bi bi-clock me-2"></i> Mon–Sat, 10 AM–6 PM</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} FurniHome. Demo website.</span>
          <span>Designed for beautiful living.</span>
        </div>
      </div>
    </footer>
  );
}
