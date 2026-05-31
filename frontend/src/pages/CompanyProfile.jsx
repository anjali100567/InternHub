import React, { useState } from 'react'

const CompanyProfile = () => {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="company-profile" style={{maxWidth: '900px', margin: '2rem auto', padding: '0 1rem'}}>
      {/* Header */}
      <div className="company-header glass-panel" style={{padding: '2rem', borderRadius: '1rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '2rem'}}>
        <div style={{width: '100px', height: '100px', background: 'linear-gradient(135deg, #3b82f6, #1e293b)', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold'}}>
          T
        </div>
        <div>
          <h1 style={{margin: '0 0 0.5rem 0'}}>TechNova Solutions</h1>
          <p style={{color: 'var(--text-muted)', margin: 0}}>San Francisco, CA • Engineering • 500+ Employees</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-header" style={{display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', marginBottom: '2rem'}}>
        {['overview', 'positions', 'reviews'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              background: 'transparent',
              border: 'none',
              padding: '1rem 2rem',
              color: activeTab === tab ? 'white' : 'var(--text-muted)',
              borderBottom: activeTab === tab ? '2px solid #a855f7' : '2px solid transparent',
              cursor: 'pointer',
              textTransform: 'capitalize',
              fontWeight: activeTab === tab ? 'bold' : 'normal',
              fontSize: '1rem'
            }}
          >
            {tab === 'positions' ? 'Open Positions' : tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content glass-panel" style={{padding: '2rem', borderRadius: '1rem', minHeight: '300px'}}>
        {activeTab === 'overview' && (
          <div>
            <h2 style={{marginBottom: '1rem'}}>About the Company</h2>
            <p style={{color: 'var(--text-muted)', lineHeight: '1.6'}}>
              TechNova Solutions is a leading provider of enterprise software solutions. 
              We specialize in building scalable, secure, and user-friendly web and mobile applications for Fortune 500 companies.
              Our mission is to empower businesses with cutting-edge technology.
            </p>
          </div>
        )}

        {activeTab === 'positions' && (
          <div>
            <h2 style={{marginBottom: '1rem'}}>Available Internships</h2>
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              {[1, 2].map(i => (
                <div key={i} style={{padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <div>
                    <h3 style={{margin: '0 0 0.25rem 0'}}>Software Engineering Intern</h3>
                    <p style={{color: 'var(--text-muted)', margin: 0}}>Summer 2026 • San Francisco, CA</p>
                  </div>
                  <button className="btn-primary" style={{padding: '0.5rem 1.5rem'}}>Apply</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <h2 style={{marginBottom: '1rem'}}>Employee Reviews</h2>
            <p style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>4.8 out of 5 stars (based on 120 reviews)</p>
            
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              {[1, 2].map(i => (
                <div key={i} style={{padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem'}}>
                    <span style={{color: '#fbbf24'}}>★★★★★</span>
                    <span style={{fontWeight: 'bold'}}>Great learning experience</span>
                  </div>
                  <p style={{color: 'var(--text-muted)', margin: '0 0 0.5rem 0', fontSize: '0.9rem'}}>Former Intern, Engineering • May 2025</p>
                  <p style={{margin: 0}}>The team was incredibly supportive and I learned a lot about full-stack development and agile methodologies.</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CompanyProfile
