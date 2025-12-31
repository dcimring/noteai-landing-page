import React from 'react';

const Navbar = () => {
  return (
    <nav className="container navbar">
      <div className="logo">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 17L12 22L22 17" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>NoteAI</span>
      </div>
      <div className="nav-links">
        <a href="#features" style={{ color: 'var(--text-secondary)' }}>Features</a>
        <a href="#testimonials" style={{ color: 'var(--text-secondary)' }}>Reviews</a>
        <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Login</button>
      </div>
    </nav>
  );
};

export default Navbar;
