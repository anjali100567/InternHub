import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../api'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await registerUser({ name, email, password, role })
      localStorage.setItem('ih_token', data.token)
      localStorage.setItem('ih_user', JSON.stringify(data))
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="auth-split-screen" style={{display: 'flex', minHeight: 'calc(100vh - 80px)'}}>
      
      <div className="auth-right" style={{flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'absolute', width: '100%', height: '100%', background: 'linear-gradient(45deg, #ec4899, #8b5cf6)', opacity: 0.8, zIndex: 1}}></div>
        <div style={{position: 'absolute', width: '100%', height: '100%', backgroundImage: 'url("https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 0}}></div>
        <div style={{position: 'relative', zIndex: 2, color: 'white', maxWidth: '500px', textAlign: 'center'}}>
          <h2 style={{fontSize: '3rem', marginBottom: '1rem', fontWeight: '800', lineHeight: 1.2}}>Join the<br/>Future</h2>
          <p style={{fontSize: '1.2rem', opacity: 0.9, lineHeight: 1.6}}>Discover exclusive opportunities, build your network, and shape your career path.</p>
        </div>
      </div>

      <div className="auth-left" style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem', background: 'linear-gradient(135deg, #1e293b, #0f172a)'}}>
        <div style={{maxWidth: '500px', margin: '0 auto', width: '100%'}}>
          <h2 className="auth-title" style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>Create an Account</h2>
          <p className="auth-subtitle" style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Join InternHub to find or post jobs.</p>
          
          {error && <div className="auth-error" style={{padding: '1rem', background: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e', borderRadius: '0.5rem', marginBottom: '1.5rem', border: '1px solid rgba(244, 63, 94, 0.3)'}}>{error}</div>}
          
          <form onSubmit={handleSubmit} className="auth-form" style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
            <div className="form-group">
              <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)'}}>Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required 
                style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', outline: 'none', transition: 'border-color 0.3s'}}
                onFocus={(e) => e.target.style.borderColor = '#ec4899'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              />
            </div>
            <div className="form-group">
              <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)'}}>Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required 
                style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', outline: 'none', transition: 'border-color 0.3s'}}
                onFocus={(e) => e.target.style.borderColor = '#ec4899'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              />
            </div>
            <div style={{display: 'flex', gap: '1rem'}}>
              <div className="form-group" style={{flex: 1}}>
                <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)'}}>Password</label>
                <input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required 
                  style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', outline: 'none', transition: 'border-color 0.3s'}}
                  onFocus={(e) => e.target.style.borderColor = '#ec4899'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                />
              </div>
              <div className="form-group" style={{flex: 1}}>
                <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)'}}>I am a...</label>
                <select 
                  value={role} 
                  onChange={(e) => setRole(e.target.value)}
                  style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', outline: 'none', transition: 'border-color 0.3s'}}
                >
                  <option value="student" style={{color: 'black'}}>Student / Applicant</option>
                  <option value="company" style={{color: 'black'}}>Company / Employer</option>
                </select>
              </div>
            </div>
            
            <button type="submit" className="btn-primary" style={{width: '100%', padding: '1rem', borderRadius: '0.75rem', fontSize: '1.1rem', marginTop: '1rem', background: 'linear-gradient(135deg, #ec4899, #8b5cf6)'}}>Sign Up</button>
          </form>
          
          <p style={{textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)'}}>
            Already have an account? <Link to="/login" style={{color: '#ec4899', fontWeight: 'bold', textDecoration: 'none'}}>Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
