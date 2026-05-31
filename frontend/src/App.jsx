import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Jobs from './pages/Jobs'
import Companies from './pages/Companies'
import CompanyProfile from './pages/CompanyProfile'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

const Navigation = () => {
  const user = JSON.parse(localStorage.getItem('ih_user'))
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path ? {color: '#a855f7', fontWeight: 'bold'} : {}
  }

  return (
    <header className="header glass-panel" style={{position: 'sticky', top: 0, zIndex: 100, backdropFilter: 'blur(10px)'}}>
      <div className="logo">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '0.5rem', display: 'inline-block', verticalAlign: 'middle'}}>
          <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>
        </svg>
        <Link to="/" style={{display: 'inline-block', verticalAlign: 'middle'}}>InternHub</Link>
      </div>
      <nav className="nav">
        <Link to="/" className="nav-link" style={isActive('/')}>Home</Link>
        <Link to="/jobs" className="nav-link" style={isActive('/jobs')}>Internships</Link>
        <Link to="/companies" className="nav-link" style={isActive('/companies')}>Companies</Link>
        <Link to="/about" className="nav-link" style={isActive('/about')}>About</Link>
        <Link to="/contact" className="nav-link" style={isActive('/contact')}>Contact</Link>
        
        {user ? (
          <Link to="/dashboard" className="btn-login" style={{marginLeft: '1rem'}}>Dashboard</Link>
        ) : (
          <Link to="/login" className="btn-login" style={{marginLeft: '1rem'}}>Sign in Up</Link>
        )}
      </nav>
    </header>
  )
}

const Footer = () => {
  return (
    <footer style={{background: 'var(--panel-bg)', borderTop: '1px solid var(--border-color)', padding: '4rem 2rem', marginTop: '4rem'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '4rem'}}>
        <div style={{flex: 2, minWidth: '250px'}}>
          <h2 style={{fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '0.5rem'}}>
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
            InternHub
          </h2>
          <p style={{color: 'var(--text-muted)', lineHeight: '1.6'}}>
            Connecting ambitious students with world-class opportunities. The ultimate platform to launch your career.
          </p>
        </div>
        <div style={{flex: 1, minWidth: '150px'}}>
          <h3 style={{marginBottom: '1rem'}}>Platform</h3>
          <ul style={{listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
            <li><Link to="/jobs" style={{color: 'var(--text-muted)', textDecoration: 'none'}}>Find Jobs</Link></li>
            <li><Link to="/companies" style={{color: 'var(--text-muted)', textDecoration: 'none'}}>Top Companies</Link></li>
            <li><Link to="/register" style={{color: 'var(--text-muted)', textDecoration: 'none'}}>Post a Job</Link></li>
          </ul>
        </div>
        <div style={{flex: 1, minWidth: '150px'}}>
          <h3 style={{marginBottom: '1rem'}}>Company</h3>
          <ul style={{listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
            <li><Link to="/about" style={{color: 'var(--text-muted)', textDecoration: 'none'}}>About Us</Link></li>
            <li><Link to="/contact" style={{color: 'var(--text-muted)', textDecoration: 'none'}}>Contact</Link></li>
            <li><Link to="#" style={{color: 'var(--text-muted)', textDecoration: 'none'}}>Careers</Link></li>
          </ul>
        </div>
      </div>
      <div style={{maxWidth: '1200px', margin: '4rem auto 0', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem'}}>
        &copy; {new Date().getFullYear()} InternHub. Designed globally. All rights reserved.
      </div>
    </footer>
  )
}

const ChatWidget = () => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <div style={{position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000}}>
      {isOpen ? (
        <div className="glass-panel" style={{width: '300px', height: '400px', borderRadius: '1rem', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 10px 40px rgba(0,0,0,0.5)'}}>
          <div style={{background: 'linear-gradient(135deg, #3b82f6, #1e293b)', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <h4 style={{margin: 0}}>Looking for Help?</h4>
            <button onClick={() => setIsOpen(false)} style={{background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.2rem'}}>&times;</button>
          </div>
          <div style={{flex: 1, padding: '1rem', overflowY: 'auto', background: 'rgba(0,0,0,0.3)'}}>
            <div style={{background: 'rgba(255,255,255,0.1)', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.9rem'}}>
              Hi! How can I assist you today?
            </div>
          </div>
          <div style={{padding: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.5rem'}}>
            <input type="text" placeholder="Type a message..." style={{flex: 1, padding: '0.5rem', borderRadius: '0.5rem', border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white'}} />
            <button className="btn-primary" style={{padding: '0.5rem 1rem'}}>&gt;</button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          style={{width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, #a855f7, #6366f1)', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer', boxShadow: '0 5px 20px rgba(0,0,0,0.3)'}}
        >
          💬
        </button>
      )}
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

const AppContent = () => {
  const location = useLocation()
  const isDashboard = location.pathname === '/dashboard'

  return (
    <div className="app-container">
      {!isDashboard && <Navigation />}
      <main className="main" style={isDashboard ? {padding: 0, minHeight: '100vh'} : {minHeight: '60vh'}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/company" element={<CompanyProfile />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isDashboard && <Footer />}
      {!isDashboard && <ChatWidget />}
    </div>
  )
}

export default App