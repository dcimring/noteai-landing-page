import React from 'react';

const Testimonials = () => {
  return (
    <section id="testimonials" className="section" style={{ background: '#0f172a' }}>
      <div className="container">
        <h2 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '3rem' }}>
          Trusted by teams at modern companies
        </h2>
        
        <div className="grid-3">
          <div className="testimonial-card">
            <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: '#e2e8f0' }}>
              "NoteAI has completely changed how we document product decisions. I can focus on the conversation, not taking notes."
            </p>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div className="user-avatar" style={{ background: 'linear-gradient(45deg, #f472b6, #db2777)' }}></div>
              <div>
                <div style={{ fontWeight: '600' }}>Sarah Jenkins</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Product Manager, TechFlow</div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: '#e2e8f0' }}>
              "The action item extraction is magic. It saves me at least an hour of admin work every single day."
            </p>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div className="user-avatar" style={{ background: 'linear-gradient(45deg, #22d3ee, #0ea5e9)' }}></div>
              <div>
                <div style={{ fontWeight: '600' }}>David Chen</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Engineering Lead, StackBuild</div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: '#e2e8f0' }}>
              "Finally, a meeting tool that actually works. The summaries are spot on and easy to share with stakeholders."
            </p>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div className="user-avatar" style={{ background: 'linear-gradient(45deg, #fbbf24, #d97706)' }}></div>
              <div>
                <div style={{ fontWeight: '600' }}>Elena Rodriguez</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>VP of Operations, SwiftLogistics</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
