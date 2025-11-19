import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => (
  <footer className="text-white py-5 mt-auto" style={{ backgroundColor: '#1a1a2e' }}>
    <div className="container">
      <div className="row g-4">
        <div className="col-lg-4">
          <h3 className="fw-bold text-primary mb-3">HealthTech+</h3>
          <p className="text-secondary">Pioneering the future of healthcare delivery.</p>
        </div>
        <div className="col-lg-2">
          <h5 className="fw-bold mb-3">Links</h5>
          <ul className="list-unstyled">
            <li><Link to="/" className="text-white-50 text-decoration-none">Home</Link></li>
            <li><Link to="/booking" className="text-white-50 text-decoration-none">Booking</Link></li>
            <li><Link to="/login" className="text-white-50 text-decoration-none">Login</Link></li>
          </ul>
        </div>
      </div>
      <hr className="my-4 opacity-25"/>
      <div className="text-center text-muted small">
        © 2024 HealthTech+ Solutions. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;