import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = ({ currentUser, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold text-primary fs-4">
          HealthTech+
        </Link>
        
        <button className="navbar-toggler border-0" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item"><Link to="/" className="nav-link fw-medium">Home</Link></li>
            <li className="nav-item"><Link to="/booking" className="nav-link fw-medium">Book Appt</Link></li>
            <li className="nav-item"><Link to="/mis" className="nav-link fw-medium">MIS Demo</Link></li>
            
            {currentUser ? (
              <>
                <li className="nav-item ms-lg-2">
                  <Link to="/portal" className="btn btn-light fw-bold d-flex align-items-center gap-2">
                    <User size={18}/> {currentUser.name}
                  </Link>
                </li>
                <li className="nav-item ms-2">
                  <button onClick={handleLogout} className="btn text-danger">
                    <LogOut size={20}/>
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item ms-lg-2">
                <Link to="/login" className="btn btn-primary-custom text-white px-4">
                  Portal Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;