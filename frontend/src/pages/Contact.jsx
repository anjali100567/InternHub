import React, { useState } from 'react'

const Contact = () => {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="contact-page" style={{maxWidth: '1200px', margin: '4rem auto', padding: '0 1rem', display: 'flex', gap: '4rem', flexWrap: 'wrap'}}>
      {/* Left Info */}
      <div style={{flex: 1, minWidth: '300px'}}>
        <h1 style={{fontSize: '3rem', marginBottom: '1rem'}}>Get in Touch</h1>
        <p style={{color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '3rem'}}>
          Whether you're a student looking for support, or a company interested in partnering with us, our team is here to help.
        </p>
        
        <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
          <div>
            <h3 style={{fontSize: '1.2rem', color: '#a855f7', marginBottom: '0.5rem'}}>HQ Address</h3>
            <p style={{color: 'var(--text-muted)'}}>123 Innovation Drive<br/>San Francisco, CA 94103<br/>United States</p>
          </div>
          <div>
            <h3 style={{fontSize: '1.2rem', color: '#3b82f6', marginBottom: '0.5rem'}}>General Support</h3>
            <p style={{color: 'var(--text-muted)'}}>support@internhub.com<br/>+1 (800) 555-0199</p>
          </div>
        </div>
      </div>

      {/* Right Form */}
      <div className="glass-panel" style={{flex: 1, minWidth: '350px', padding: '3rem', borderRadius: '1rem'}}>
        {sent ? (
          <div style={{textAlign: 'center', padding: '2rem 0'}}>
            <div style={{fontSize: '4rem', marginBottom: '1rem'}}>✅</div>
            <h2 style={{marginBottom: '1rem'}}>Message Sent!</h2>
            <p style={{color: 'var(--text-muted)'}}>Thank you for reaching out. A member of our team will get back to you within 24 hours.</p>
            <button onClick={() => setSent(false)} className="btn-primary" style={{marginTop: '2rem'}}>Send Another Message</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
            <div className="form-group">
              <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)'}}>Your Name</label>
              <input type="text" placeholder="John Doe" required style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', outline: 'none'}} />
            </div>
            <div className="form-group">
              <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)'}}>Email Address</label>
              <input type="email" placeholder="you@example.com" required style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', outline: 'none'}} />
            </div>
            <div className="form-group">
              <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)'}}>Message</label>
              <textarea placeholder="How can we help?" rows="5" required style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', outline: 'none', resize: 'vertical'}}></textarea>
            </div>
            <button type="submit" className="btn-primary" style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', fontSize: '1.1rem', marginTop: '1rem'}}>Send Message</button>
          </form>
        )}
      </div>
    </div>
  )
}

export default Contact
