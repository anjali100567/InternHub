import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../api'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await loginUser({ email, password })
      localStorage.setItem('ih_token', data.token)
      localStorage.setItem('ih_user', JSON.stringify(data))
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="auth-split-screen" style={{display: 'flex', minHeight: 'calc(100vh - 80px)'}}>
      <div className="auth-left" style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem', background: 'linear-gradient(135deg, #1e293b, #0f172a)'}}>
        <div style={{maxWidth: '500px', margin: '0 auto', width: '100%'}}>
          <h2 className="auth-title" style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>Welcome Back</h2>
          <p className="auth-subtitle" style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Sign in to continue your internship journey.</p>
          
          {error && <div className="auth-error" style={{padding: '1rem', background: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e', borderRadius: '0.5rem', marginBottom: '1.5rem', border: '1px solid rgba(244, 63, 94, 0.3)'}}>{error}</div>}
          
          <form onSubmit={handleSubmit} className="auth-form" style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
            <div className="form-group">
              <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)'}}>Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required 
                style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', outline: 'none', transition: 'border-color 0.3s'}}
                onFocus={(e) => e.target.style.borderColor = '#a855f7'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              />
            </div>
            <div className="form-group">
              <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between'}}>
                Password
                <Link to="#" style={{color: '#a855f7', fontSize: '0.9rem', textDecoration: 'none'}}>Forgot password?</Link>
              </label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required 
                style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', outline: 'none', transition: 'border-color 0.3s'}}
                onFocus={(e) => e.target.style.borderColor = '#a855f7'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              />
            </div>
            <button type="submit" className="btn-primary" style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', fontSize: '1.1rem', marginTop: '1rem'}}>Sign In</button>
          </form>
          
          <p style={{textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)'}}>
            Don't have an account? <Link to="/register" style={{color: '#a855f7', fontWeight: 'bold', textDecoration: 'none'}}>Create one</Link>
          </p>
        </div>
      </div>
      
      <div className="auth-right" style={{flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'absolute', width: '100%', height: '100%', background: 'linear-gradient(45deg, #a855f7, #3b82f6)', opacity: 0.8, zIndex: 1}}></div>
        <div style={{position: 'absolute', width: '100%', height: '100%', backgroundImage: 'url("https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 0}}></div>
        <div style={{position: 'relative', zIndex: 2, color: 'white', maxWidth: '500px', textAlign: 'center'}}>
          <h2 style={{fontSize: '3rem', marginBottom: '1rem', fontWeight: '800', lineHeight: 1.2}}>Unlock Your<br/>Potential</h2>
          <p style={{fontSize: '1.2rem', opacity: 0.9, lineHeight: 1.6}}>Connect with top global companies and launch your career through world-class internships.</p>
        </div>
      </div>
    </div>
  )
}

export default Login
