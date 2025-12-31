import React from 'react';

const Footer = () => {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '4rem 0 2rem 0', marginTop: '2rem' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
          <div>
            <div className="logo" style={{ marginBottom: '1rem' }}>NoteAI</div>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '300px' }}>
              Making meetings productive again with the power of artificial intelligence.
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '4rem' }}>
            <div>
              <h4 style={{ marginBottom: '1rem' }}>Product</h4>
              <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', lineHeight: '2' }}>
                <li>Features</li>
                <li>Pricing</li>
                <li>Integrations</li>
                <li>Changelog</li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: '1rem' }}>Company</h4>
              <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', lineHeight: '2' }}>
                <li>About</li>
                <li>Careers</li>
                <li>Blog</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          © {new Date().getFullYear()} NoteAI Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
