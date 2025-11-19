import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Component Imports
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Page Imports
import Home from './pages/Home';
import Login from './pages/Login';
import PatientPortal from './pages/PatientPortal';
import MISDashboard from './pages/MISDashboard';
import Booking from './pages/Booking';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Protected Route Wrapper
  const ProtectedRoute = ({ children }) => {
    if (!currentUser) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar currentUser={currentUser} onLogout={handleLogout} />
      
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/mis" element={<MISDashboard />} />
          
          {/* Protected Route for Patient Portal */}
          <Route 
            path="/portal" 
            element={
              <ProtectedRoute>
                <PatientPortal user={currentUser} />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;