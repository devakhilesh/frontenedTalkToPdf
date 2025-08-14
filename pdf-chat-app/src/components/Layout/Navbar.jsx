import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  return (
    <nav className="navbar bg-white shadow-sm py-4">
      <div className="container flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
          <i className="fas fa-file-pdf text-accent"></i> PDFChatAI
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          {user ? (
            <>
              <Link 
                to="/dashboard" 
                className="text-gray-700 hover:text-primary transition-colors duration-200"
              >
                Dashboard
              </Link>

              <Link 
                to="/profile" 
                className="text-gray-700 hover:text-primary transition-colors duration-200"
              >
                Profile
              </Link>

              <button 
                onClick={handleLogout}
                className="btn btn-outline ml-4"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="text-gray-700 hover:text-primary transition-colors duration-200"
              >
                Login
              </Link>

              <Link 
                to="/register" 
                className="btn btn-primary"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
