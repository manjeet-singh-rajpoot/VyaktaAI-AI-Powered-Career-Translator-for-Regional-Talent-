import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'en' ? 'hi' : 'en'));
    // Optional: trigger i18n change here
  };

  return (
    <nav className={`vyakta-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="logo">
          <span className="logo-icon">🪔</span>
          <span className="logo-text">Vyakta<span className="accent">AI</span></span>
        </div>

        <div className="nav-links">
          <Link to="/Home" className="nav-link">Home</Link>
          <Link to="/Upload" className="nav-link">Upload</Link>
          <Link to="/Roadmap" className="nav-link">Roadmap</Link>
          <Link to="/Admin" className="nav-link">Admin</Link>
          <Link to="/About" className="nav-link">About</Link>
        </div>

        <div className="nav-actions">
          <button className="lang-toggle" onClick={toggleLanguage}>
            {language === 'en' ? 'हिन्दी' : 'English'}
          </button>
          <Link to="/Signup" className="btn btn-primary">Get Started</Link>
        </div>

        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {mobileOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link to="/Upload" onClick={() => setMobileOpen(false)}>Upload</Link>
          <Link to="/Roadmap" onClick={() => setMobileOpen(false)}>Roadmap</Link>
          <Link to="/Admin" onClick={() => setMobileOpen(false)}>Admin</Link>
          <Link to="/About" onClick={() => setMobileOpen(false)}>About</Link>
          <button onClick={toggleLanguage}>{language === 'en' ? 'हिन्दी' : 'English'}</button>
          <Link to="/Signup" className="btn btn-primary">Get Started</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
