import React from 'react';

const Hero = () => {
  return (
    <header className="container section hero-container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="hero-grid">
        <div className="hero-content fade-in">
          <div style={{ 
            display: 'inline-block', 
            padding: '0.25rem 0.75rem', 
            background: 'rgba(99, 102, 241, 0.1)', 
            color: '#818cf8', 
            borderRadius: '20px', 
            fontSize: '0.875rem', 
            marginBottom: '1.5rem',
            fontWeight: '600'
          }}>
            ✨ AI-Powered Meeting Assistant
          </div>
          <h1 className="hero-title">
            Never miss a <span className="text-gradient">detail</span> in your meetings.
          </h1>
          <p className="hero-description">
            Transform your conversations into actionable insights. Auto-transcribe, summarize, and extract tasks in seconds with our advanced AI.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-primary">Start for Free</button>
            <button className="btn btn-secondary">Watch Demo</button>
          </div>
          <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            No credit card required · cancel anytime
          </p>
        </div>
        
        <div className="animate-float" style={{ position: 'relative' }}>
          {/* Abstract AI Visualization */}
          <div style={{ 
            width: '100%', 
            aspectRatio: '1/1', 
            background: 'linear-gradient(135deg, #6366f1, #c084fc)', 
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
            opacity: '0.2',
            position: 'absolute',
            top: '0',
            filter: 'blur(40px)',
            zIndex: '-1'
          }}></div>
          
          <div style={{
            background: 'rgba(30, 41, 59, 0.8)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '1.5rem',
            padding: '2rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            {/* Mock Chat/Note Interface */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#eab308' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e' }}></div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#475569' }}></div>
              <div style={{ flex: 1 }}>
                <div style={{ height: '10px', width: '30%', background: '#475569', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                <div style={{ height: '8px', width: '90%', background: '#334155', borderRadius: '4px', marginBottom: '0.4rem' }}></div>
                <div style={{ height: '8px', width: '70%', background: '#334155', borderRadius: '4px' }}></div>
              </div>
            </div>

            <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '1rem', borderRadius: '0.75rem', borderLeft: '3px solid #6366f1' }}>
              <div style={{ fontSize: '0.75rem', color: '#818cf8', fontWeight: '600', marginBottom: '0.5rem' }}>AI SUMMARY</div>
              <div style={{ fontSize: '0.875rem', color: '#cbd5e1' }}>Action items extracted:</div>
              <ul style={{ listStyle: 'none', marginTop: '0.5rem', fontSize: '0.8rem', color: '#94a3b8' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span style={{ color: '#2dd4bf' }}>✓</span> Update Q3 roadmap
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: '#2dd4bf' }}>✓</span> Schedule team sync
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
