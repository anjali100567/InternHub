import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section style={{padding: '6rem 1rem', textAlign: 'center', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1))'}}>
        <h1 style={{fontSize: '3.5rem', marginBottom: '1rem', fontWeight: '800'}}>Bridging the Gap Between<br/>Talent and Opportunity</h1>
        <p style={{color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2rem'}}>
          InternHub was founded with a single mission: to make finding and applying for world-class internships seamless, transparent, and fair for everyone.
        </p>
      </section>

      {/* Stats */}
      <section style={{maxWidth: '1000px', margin: '-3rem auto 4rem', display: 'flex', gap: '2rem', position: 'relative', zIndex: 10, padding: '0 1rem'}}>
        <div className="glass-panel" style={{flex: 1, padding: '2rem', textAlign: 'center', borderRadius: '1rem'}}>
          <h2 style={{fontSize: '2.5rem', color: '#3b82f6', marginBottom: '0.5rem'}}>2022</h2>
          <p style={{color: 'var(--text-muted)', margin: 0}}>Year Founded</p>
        </div>
        <div className="glass-panel" style={{flex: 1, padding: '2rem', textAlign: 'center', borderRadius: '1rem'}}>
          <h2 style={{fontSize: '2.5rem', color: '#a855f7', marginBottom: '0.5rem'}}>500+</h2>
          <p style={{color: 'var(--text-muted)', margin: 0}}>Partner Companies</p>
        </div>
        <div className="glass-panel" style={{flex: 1, padding: '2rem', textAlign: 'center', borderRadius: '1rem'}}>
          <h2 style={{fontSize: '2.5rem', color: '#ec4899', marginBottom: '0.5rem'}}>50K+</h2>
          <p style={{color: 'var(--text-muted)', margin: 0}}>Interns Placed</p>
        </div>
      </section>

      {/* Story */}
      <section style={{maxWidth: '800px', margin: '0 auto 6rem', padding: '0 1rem'}}>
        <h2 style={{fontSize: '2rem', marginBottom: '1.5rem', textAlign: 'center'}}>Our Story</h2>
        <div style={{color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.1rem'}}>
          <p style={{marginBottom: '1.5rem'}}>
            We noticed that the transition from academia to the professional world was broken. Students were sending hundreds of applications into the void, while companies struggled to filter through unqualified candidates.
          </p>
          <p>
            We built InternHub to fix this. By providing a premium, centralized dashboard, students can easily track their applications, while companies get access to a curated pool of top-tier talent. We believe that everyone deserves a fair shot at their dream career.
          </p>
        </div>
      </section>
      
      {/* CTA */}
      <section style={{textAlign: 'center', padding: '4rem 1rem', background: 'rgba(255,255,255,0.02)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)'}}>
        <h2 style={{fontSize: '2rem', marginBottom: '1rem'}}>Ready to start your journey?</h2>
        <Link to="/register" className="btn-primary" style={{display: 'inline-block', marginTop: '1rem', fontSize: '1.1rem', padding: '1rem 3rem'}}>Join InternHub Today</Link>
      </section>
    </div>
  )
}

export default About
