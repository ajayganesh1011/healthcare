import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock } from 'lucide-react';
import '../styles/Auth.css';

const Login = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock Logic
    const userType = formData.email.includes('admin') ? 'admin' : 'patient';
    onLogin({ name: formData.name || 'User', type: userType, email: formData.email });
    // Redirect after login
    navigate(userType === 'admin' ? '/mis' : '/portal');
  };

  return (
    <div className="container py-5 mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              <h2 className="text-center fw-bold text-primary mb-4">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <form onSubmit={handleSubmit}>
                {!isLogin && (
                  <div className="mb-3 input-group">
                    <span className="input-group-text bg-light"><User size={18}/></span>
                    <input type="text" className="form-control bg-light" placeholder="Full Name"
                      value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                  </div>
                )}
                <div className="mb-3 input-group">
                  <span className="input-group-text bg-light"><Mail size={18}/></span>
                  <input type="email" className="form-control bg-light" placeholder="Email"
                    value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
                </div>
                <div className="mb-4 input-group">
                  <span className="input-group-text bg-light"><Lock size={18}/></span>
                  <input type="password" className="form-control bg-light" placeholder="Password"
                    value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />
                </div>
                <button type="submit" className="btn btn-primary w-100 py-2">
                  {isLogin ? 'Sign In' : 'Register'}
                </button>
              </form>
              <div className="text-center mt-3">
                <button className="btn btn-link text-decoration-none" onClick={() => setIsLogin(!isLogin)}>
                  {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;