import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Briefcase, BookOpen, Users, LogOut, User, Shield } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          <Briefcase size={28} />
          <span>Interview<span className="brand-pro">Pro</span></span>
        </Link>

        <div className="navbar-links">
          <Link to="/companies" className="nav-link">
            <Briefcase size={18} />
            <span>Companies</span>
          </Link>
          <Link to="/blogs" className="nav-link">
            <BookOpen size={18} />
            <span>Success Stories</span>
          </Link>
          <Link to="/social-feed" className="nav-link">
            <Users size={18} />
            <span>Community Feed</span>
          </Link>
        </div>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <>
              {user?.role === 'admin' && (
                <Link to="/admin" className="nav-link admin-link">
                  <Shield size={18} />
                  <span>Admin</span>
                </Link>
              )}
              <Link to="/profile" className="nav-link profile-link">
                <img src={user?.avatar} alt={user?.name} className="user-avatar" />
                <span>{user?.name}</span>
              </Link>
              <button onClick={handleLogout} className="btn btn-outline">
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/register" className="btn btn-primary">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
