import React from 'react'
import { Link } from 'react-router-dom'

const DUMMY_COMPANIES = [
  { id: '1', name: 'TechNova Solutions', industry: 'Enterprise Software', location: 'San Francisco, CA', jobs: 12, color: '#3b82f6' },
  { id: '2', name: 'Aura AI', industry: 'Artificial Intelligence', location: 'Seattle, WA', jobs: 5, color: '#8b5cf6' },
  { id: '3', name: 'CreativeSpace', industry: 'Design Agency', location: 'New York, NY', jobs: 8, color: '#ec4899' },
  { id: '4', name: 'FinTrust', industry: 'FinTech', location: 'Chicago, IL', jobs: 3, color: '#10b981' },
  { id: '5', name: 'HealthSync', industry: 'HealthTech', location: 'Boston, MA', jobs: 15, color: '#f59e0b' },
  { id: '6', name: 'EcoLogistics', industry: 'Supply Chain', location: 'Austin, TX', jobs: 7, color: '#14b8a6' }
];

const Companies = () => {
  return (
    <div className="companies-page" style={{maxWidth: '1200px', margin: '2rem auto', padding: '0 1rem'}}>
      <div style={{textAlign: 'center', marginBottom: '4rem'}}>
        <h1 style={{fontSize: '3rem', marginBottom: '1rem'}}>Top Partner Companies</h1>
        <p style={{color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto'}}>
          Discover amazing teams looking for fresh talent. Browse company profiles, reviews, and open internships.
        </p>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem'}}>
        {DUMMY_COMPANIES.map(company => (
          <div key={company.id} className="glass-panel company-card" style={{borderRadius: '1rem', overflow: 'hidden', transition: 'transform 0.3s', cursor: 'pointer', border: '1px solid var(--border-color)'}}>
            <div style={{height: '100px', background: `linear-gradient(135deg, ${company.color}, #1e293b)`, position: 'relative'}}>
              <div style={{position: 'absolute', bottom: '-30px', left: '20px', width: '60px', height: '60px', background: 'white', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold', color: company.color, boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}}>
                {company.name.charAt(0)}
              </div>
            </div>
            <div style={{padding: '3rem 1.5rem 1.5rem'}}>
              <h3 style={{fontSize: '1.25rem', marginBottom: '0.25rem'}}>{company.name}</h3>
              <p style={{color: '#a855f7', fontSize: '0.9rem', marginBottom: '1rem'}}>{company.industry}</p>
              
              <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem'}}>
                <span>📍</span> {company.location}
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem'}}>
                <span>💼</span> {company.jobs} Open Positions
              </div>
              
              <Link to="/company" className="btn-primary" style={{display: 'block', textAlign: 'center', padding: '0.75rem', borderRadius: '0.5rem'}}>
                View Profile
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Companies
