import React, { useState, useContext, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaUtensils, FaBars, FaTimes } from 'react-icons/fa';
import ThemeToggler from './ThemeToggler';
import { AuthContext } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserOpen(false);
  }, [location]);

  useEffect(() => {
    const onEsc = (e) => e.key === 'Escape' && (setMobileOpen(false), setUserOpen(false));
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Sare links - sabko dikhenge always
  const links = [
    { to: '/', label: 'Home', protected: false },
    { to: '/home', label: 'Explore', protected: true },
    { to: '/recognize', label: 'Recognize', protected: true },
    { to: '/suggest', label: 'AI Suggest', protected: true },
    { to: '/cook-with-me', label: 'Cook With Me', protected: true },
    { to: '/dashboard', label: 'Dashboard', protected: true },
  ];

  const isActive = (to) => (to === '/' ? location.pathname === '/' : location.pathname.startsWith(to));

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setMobileOpen(false)} aria-label="AI FoodHub Home">
          <FaUtensils className="brand-icon" />
          <span className="brand-text">AI FoodHub</span>
        </Link>

        <div className={`nav-links ${mobileOpen ? 'open' : ''}`} role="navigation">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`nav-link ${isActive(l.to) ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <ThemeToggler />

          {!user ? (
            <div className="auth-actions">
              <Link to="/login" className="nav-link small" onClick={() => setMobileOpen(false)}>Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setMobileOpen(false)}>Register</Link>
            </div>
          ) : (
            <div className="user-area" ref={userMenuRef}>
              <button className="user-btn" onClick={() => setUserOpen((p) => !p)} aria-expanded={userOpen} aria-haspopup="true">
                <img
                  src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'User')}&background=FF6B35&color=fff`}
                  alt={user.name || 'User'}
                />
                <span>{user.name || 'User'}</span>
              </button>

              {userOpen && (
                <div className="user-menu" role="menu">
                  <Link to="/profile" className="user-item" role="menuitem">Profile</Link>
                  <button className="user-item danger" onClick={handleLogout} role="menuitem">Logout</button>
                </div>
              )}
            </div>
          )}

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;