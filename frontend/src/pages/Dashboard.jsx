import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api'

// Mock Data
const MOCK_APPLICATIONS = [
  { id: 1, title: 'Web Design Intern', company: 'Creative Agency', stage: 'Interview Scheduled', status: 'Pending', color: '#f59e0b' },
  { id: 2, title: 'Marketing Intern', company: 'Tech Solutions', stage: 'Application Submitted', status: 'Applied', color: '#3b82f6' },
  { id: 3, title: 'Data Analyst Intern', company: 'Global Corp', stage: 'Rejected', status: 'Rejected', color: '#f43f5e' },
]

const MOCK_SAVED = [
  { id: 1, title: 'UX Design Intern', company: 'Innovate Labs', iconBg: '#8b5cf6' },
  { id: 2, title: 'Content Writer Intern', company: 'MediaWorks', iconBg: '#ec4899' },
]

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'Interview Reminder', text: 'Creative Agency interview tomorrow at 10 AM', time: '1h ago', type: 'interview' },
  { id: 2, title: 'New Message', text: 'Tech Solutions reviewed your application', time: '3h ago', type: 'message' },
]

const MOCK_MENTORS = [
  { id: 1, name: 'Sarah Jenkins', role: 'Senior UX Designer', company: 'Innovate Labs', match: '95%' },
  { id: 2, name: 'David Chen', role: 'Frontend Lead', company: 'Tech Solutions', match: '88%' },
]

const TARGET_ROLES = {
  'Frontend Developer': ['React', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Git', 'TypeScript', 'Web Development'],
  'Data Analyst': ['Python', 'SQL', 'Excel', 'Tableau', 'Data Visualization', 'Statistics', 'Pandas', 'Machine Learning'],
  'Product Design': ['Figma', 'UI/UX', 'Prototyping', 'Wireframing', 'User Research', 'Adobe Creative Suite', 'CSS', 'Design Thinking']
}

const Dashboard = () => {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('ih_user'))
  const [activeTab, setActiveTab] = useState('applications')
  const [showNotifications, setShowNotifications] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [resumeText, setResumeText] = useState('')
  const [resumeAnalysis, setResumeAnalysis] = useState(null)
  const [uploadError, setUploadError] = useState('')

  const [profileSkills, setProfileSkills] = useState([])
  const [targetRole, setTargetRole] = useState('Frontend Developer')

  useEffect(() => {
    if (!user) {
      navigate('/login')
    } else {
      API.get('/auth/me').then(res => {
        setProfileSkills(res.data?.profile?.skills || [])
      }).catch(err => console.error(err))
    }
  }, [user, navigate])

  if (!user) return null

  const handleLogout = () => {
    localStorage.removeItem('ih_token')
    localStorage.removeItem('ih_user')
    navigate('/')
  }

  const handleResumeUpload = async () => {
    if (!resumeText.trim()) return setUploadError('Please paste your resume text first.')
    
    setIsUploading(true)
    setUploadError('')
    try {
      const { data } = await API.post('/auth/analyze-resume', { resumeText })
      setResumeAnalysis(data)
      setProfileSkills(data.keywords) // Auto update skills on UI
    } catch (err) {
      setUploadError(err.response?.data?.message || 'Failed to analyze resume.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.type !== 'application/pdf') {
      return setUploadError('Please upload a valid PDF file.')
    }

    setIsUploading(true)
    setUploadError('')

    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = async () => {
      try {
        const { data } = await API.post('/auth/analyze-resume', { resumeBase64: reader.result })
        setResumeAnalysis(data)
        setProfileSkills(data.keywords) // Auto update skills on UI
      } catch (err) {
        setUploadError(err.response?.data?.message || 'Failed to analyze PDF.')
      } finally {
        setIsUploading(false)
      }
    }
    reader.onerror = () => {
      setUploadError('Failed to read file.')
      setIsUploading(false)
    }
  }

  const handleAddSkill = () => {
    const input = document.getElementById('new-skill-input')
    const skill = input.value.trim()
    if(skill && !profileSkills.includes(skill)) {
      const newSkills = [...profileSkills, skill]
      setProfileSkills(newSkills)
      API.put('/auth/profile', { skills: newSkills }).catch(console.error)
      input.value = ''
    }
  }

  const removeSkill = (skillToRemove) => {
    const newSkills = profileSkills.filter(s => s !== skillToRemove)
    setProfileSkills(newSkills)
    API.put('/auth/profile', { skills: newSkills }).catch(console.error)
  }

  const calculateMatchScore = () => {
    if (!profileSkills.length) return 0;
    const reqs = TARGET_ROLES[targetRole].map(s => s.toLowerCase());
    const userSk = profileSkills.map(s => s.toLowerCase());
    const matches = userSk.filter(s => reqs.includes(s) || reqs.some(r => r.includes(s) || s.includes(r)));
    return Math.min(100, Math.round((matches.length / reqs.length) * 100));
  }

  const matchScore = calculateMatchScore();
  const strokeDashoffset = 283 - (283 * matchScore) / 100;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #0f172a, #020617)',
      position: 'relative',
      overflow: 'hidden',
      color: 'white',
      fontFamily: 'Inter, sans-serif'
    }}>
      {/* Starry Background Effect */}
      <div style={{position: 'absolute', width: '100%', height: '100%', backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '50px 50px', opacity: 0.1, zIndex: 0}}></div>
      <div style={{position: 'absolute', width: '100%', height: '100%', backgroundImage: 'radial-gradient(white 2px, transparent 2px)', backgroundSize: '150px 150px', opacity: 0.15, zIndex: 0}}></div>

      {/* Main Layout Grid */}
      <div style={{display: 'grid', gridTemplateColumns: '250px 1fr 350px', gap: '2rem', padding: '1rem', position: 'relative', zIndex: 1, minHeight: '100vh', boxSizing: 'border-box'}}>
        
        {/* LEFT SIDEBAR */}
        <aside style={{background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(10px)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', overflow: 'hidden'}}>
          <div style={{padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
            <div style={{background: 'linear-gradient(135deg, #a855f7, #ec4899)', width: '30px', height: '30px', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'}}>IH</div>
            <span style={{fontSize: '1.2rem', fontWeight: 'bold', color: '#ec4899'}}>InternHub</span>
          </div>
          
          <nav style={{padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1}}>
            <Link to="/" style={{color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '1rem', display: 'block', fontSize: '0.9rem'}}>← Back to Home</Link>
            {[
              { id: 'applications', label: 'My Applications', icon: '📁' },
              { id: 'saved', label: 'Saved Internships', icon: '🔖' },
              { id: 'skill-match', label: 'Skill Match', icon: '🎯' },
              { id: 'messages', label: 'Messages', icon: '💬', badge: 2 },
              { id: 'mentorship', label: 'Mentorship Corner', icon: '🤝' },
              { id: 'settings', label: 'Settings', icon: '⚙️' },
            ].map(item => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem',
                  background: activeTab === item.id ? 'rgba(255,255,255,0.1)' : 'transparent',
                  border: 'none', borderRadius: '0.5rem', color: activeTab === item.id ? 'white' : 'var(--text-muted)',
                  cursor: 'pointer', textAlign: 'left', fontWeight: activeTab === item.id ? 'bold' : 'normal',
                  transition: 'all 0.2s',
                  borderLeft: activeTab === item.id ? '3px solid #a855f7' : '3px solid transparent'
                }}
              >
                <span style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                  <span style={{opacity: activeTab === item.id ? 1 : 0.7}}>{item.icon}</span> {item.label}
                </span>
                {item.badge && <span style={{background: '#f43f5e', color: 'white', padding: '0.1rem 0.5rem', borderRadius: '1rem', fontSize: '0.8rem'}}>{item.badge}</span>}
              </button>
            ))}
          </nav>

          <div style={{padding: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem'}}>
              <div style={{width: '40px', height: '40px', borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'}}>{user.name.charAt(0)}</div>
              <div>
                <div style={{fontWeight: 'bold', fontSize: '0.9rem'}}>{user.name}</div>
                <div style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>{user.role}</div>
              </div>
            </div>
            <button onClick={handleLogout} style={{width: '100%', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '0.5rem', borderRadius: '0.5rem', cursor: 'pointer'}}>Sign Out</button>
          </div>
        </aside>

        {/* CENTER CONTENT */}
        <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
          
          {/* Top Nav */}
          <header style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(15, 23, 42, 0.4)', padding: '1rem 2rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)'}}>
            <div style={{display: 'flex', gap: '2rem'}}>
              {['Dashboard', 'Listings', 'Saved Internships', 'Profile'].map(link => (
                <span key={link} style={{color: link === 'Dashboard' ? 'white' : 'var(--text-muted)', fontWeight: link === 'Dashboard' ? 'bold' : 'normal', cursor: 'pointer', borderBottom: link === 'Dashboard' ? '2px solid #60a5fa' : '2px solid transparent', paddingBottom: '0.5rem'}}>{link}</span>
              ))}
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '1.5rem', position: 'relative'}}>
              {/* Notification Bell */}
              <div style={{position: 'relative'}}>
                <button onClick={() => setShowNotifications(!showNotifications)} style={{background: 'rgba(255,255,255,0.1)', border: 'none', width: '40px', height: '40px', borderRadius: '50%', color: 'white', cursor: 'pointer', fontSize: '1.2rem'}}>
                  🔔
                </button>
                <span style={{position: 'absolute', top: '-5px', right: '-5px', background: '#f43f5e', color: 'white', fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '1rem'}}>3</span>
                
                {/* Notification Dropdown */}
                {showNotifications && (
                  <div style={{position: 'absolute', top: '50px', right: '0', width: '300px', background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', padding: '1rem', zIndex: 100, boxShadow: '0 10px 40px rgba(0,0,0,0.5)'}}>
                    <h4 style={{margin: '0 0 1rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem'}}>Notifications</h4>
                    {MOCK_NOTIFICATIONS.map(notif => (
                      <div key={notif.id} style={{padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', marginBottom: '0.5rem'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem'}}>
                          <span style={{fontWeight: 'bold', fontSize: '0.9rem'}}>{notif.title}</span>
                          <span style={{color: 'var(--text-muted)', fontSize: '0.8rem'}}>{notif.time}</span>
                        </div>
                        <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)'}}>{notif.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer'}} onClick={handleLogout}>
                <div style={{width: '40px', height: '40px', borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {user.name.charAt(0)}
                </div>
                <span>{user.name.split(' ')[0]}</span>
                <span style={{color: 'var(--text-muted)', fontSize: '0.8rem'}}>▼</span>
              </div>
            </div>
          </header>

          {/* Main Views */}
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem', overflowY: 'auto', paddingRight: '0.5rem'}}>
            
            {activeTab === 'applications' && (
              <>
                <div style={{padding: '1rem 0'}}>
                  <h1 style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>Welcome Back, {user.name.split(' ')[0]}!</h1>
                  <p style={{color: 'var(--text-muted)', fontSize: '1.1rem'}}>Track your internship journey</p>
                </div>

                {/* Application Status Row */}
                <div style={{background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem'}}>
                    <h3 style={{margin: 0}}>Application Status</h3>
                    <span style={{color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer'}}>View All ↕</span>
                  </div>
                  <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem'}}>
                    <div style={{background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', padding: '1.5rem', borderRadius: '0.75rem', position: 'relative', overflow: 'hidden'}}>
                      <h4 style={{margin: 0, fontSize: '1.1rem'}}>Applied</h4>
                      <p style={{margin: '0.5rem 0 0 0', opacity: 0.8, fontSize: '0.8rem'}}>12 Applications</p>
                    </div>
                    <div style={{background: 'linear-gradient(135deg, #9333ea, #7e22ce)', padding: '1.5rem', borderRadius: '0.75rem', position: 'relative', overflow: 'hidden'}}>
                      <h4 style={{margin: 0, fontSize: '1.1rem'}}>Interview</h4>
                      <p style={{margin: '0.5rem 0 0 0', opacity: 0.8, fontSize: '0.8rem'}}>3 Scheduled</p>
                    </div>
                    <div style={{background: 'linear-gradient(135deg, #10b981, #047857)', padding: '1.5rem', borderRadius: '0.75rem', position: 'relative', overflow: 'hidden'}}>
                      <h4 style={{margin: 0, fontSize: '1.1rem'}}>Hired</h4>
                      <p style={{margin: '0.5rem 0 0 0', opacity: 0.8, fontSize: '0.8rem'}}>1 Offer</p>
                    </div>
                    <div style={{background: 'linear-gradient(135deg, #e11d48, #be123c)', padding: '1.5rem', borderRadius: '0.75rem', position: 'relative', overflow: 'hidden'}}>
                      <h4 style={{margin: 0, fontSize: '1.1rem'}}>Rejected</h4>
                      <p style={{margin: '0.5rem 0 0 0', opacity: 0.8, fontSize: '0.8rem'}}>2 Responses</p>
                    </div>
                  </div>
                </div>

                {/* My Active Applications Table */}
                <div style={{background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem'}}>
                    <h3 style={{margin: 0}}>My Active Applications</h3>
                    <span style={{color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer'}}>View All ↕</span>
                  </div>
                  
                  <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                    <thead>
                      <tr style={{borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
                        <th style={{padding: '1rem 0', color: 'var(--text-muted)', fontWeight: 'normal'}}>Internship Title</th>
                        <th style={{padding: '1rem 0', color: 'var(--text-muted)', fontWeight: 'normal'}}>Company</th>
                        <th style={{padding: '1rem 0', color: 'var(--text-muted)', fontWeight: 'normal'}}>Stage</th>
                        <th style={{padding: '1rem 0', color: 'var(--text-muted)', fontWeight: 'normal'}}>Status</th>
                        <th style={{padding: '1rem 0'}}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_APPLICATIONS.map((app, i) => (
                        <tr key={app.id} style={{borderBottom: i !== MOCK_APPLICATIONS.length-1 ? '1px solid rgba(255,255,255,0.05)' : 'none'}}>
                          <td style={{padding: '1.25rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                            <div style={{width: '30px', height: '30px', background: 'rgba(255,255,255,0.1)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>📁</div>
                            {app.title}
                          </td>
                          <td style={{padding: '1.25rem 0', color: 'var(--text-muted)'}}>{app.company}</td>
                          <td style={{padding: '1.25rem 0', color: app.color}}>{app.stage}</td>
                          <td style={{padding: '1.25rem 0'}}>
                            <span style={{background: app.color, color: 'white', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.8rem'}}>{app.status}</span>
                          </td>
                          <td style={{padding: '1.25rem 0', textAlign: 'right', color: 'var(--text-muted)', cursor: 'pointer'}}>{'>'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Bottom Row */}
                <div style={{display: 'flex', gap: '2rem'}}>
                  <div style={{flex: 2, background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem'}}>
                      <h3 style={{margin: 0}}>Saved Internships</h3>
                      <span style={{color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer'}}>View All Saved ↕</span>
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                      {MOCK_SAVED.map(job => (
                        <div key={job.id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.75rem'}}>
                          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                            <div style={{width: '40px', height: '40px', background: job.iconBg, borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'}}>{job.company.charAt(0)}</div>
                            <div>
                              <h4 style={{margin: '0 0 0.25rem 0'}}>{job.title}</h4>
                              <span style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>{job.company}</span>
                            </div>
                          </div>
                          <button style={{background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.5rem', color: 'white', cursor: 'pointer'}}>View Details</button>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Interview Preparation Banner */}
                  <div style={{flex: 1, position: 'relative', overflow: 'hidden', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)'}}>
                    <div style={{position: 'absolute', width: '100%', height: '100%', background: 'linear-gradient(45deg, #4c1d95, #2563eb)', opacity: 0.8}}></div>
                    <div style={{position: 'absolute', width: '100%', height: '50%', bottom: 0, backgroundImage: 'linear-gradient(transparent, rgba(0,0,0,0.8))'}}></div>
                    <div style={{position: 'relative', zIndex: 1, padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'flex-end'}}>
                      <h3 style={{margin: '0 0 0.5rem 0'}}>Interview Preparation</h3>
                      <p style={{margin: '0 0 1rem 0', fontSize: '0.85rem', opacity: 0.9}}>Tips and resources to prepare for interviews.</p>
                      <button style={{background: '#8b5cf6', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', color: 'white', cursor: 'pointer', fontWeight: 'bold'}}>Watch Guide</button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'mentorship' && (
              <div style={{background: 'rgba(15, 23, 42, 0.4)', padding: '2rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)'}}>
                <h2 style={{marginBottom: '0.5rem'}}>Mentorship Corner</h2>
                <p style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Connect with alumni and industry leaders.</p>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem'}}>
                  {MOCK_MENTORS.map(mentor => (
                    <div key={mentor.id} style={{padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '1.5rem'}}>
                      <div style={{width: '60px', height: '60px', borderRadius: '50%', background: '#ec4899', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'}}>{mentor.name.charAt(0)}</div>
                      <div style={{flex: 1}}>
                        <h4 style={{margin: '0 0 0.25rem 0'}}>{mentor.name}</h4>
                        <p style={{color: 'var(--text-muted)', margin: 0, fontSize: '0.9rem'}}>{mentor.role} at {mentor.company}</p>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem'}}>
                          <span style={{color: '#4ade80', fontSize: '0.85rem'}}>Match: {mentor.match}</span>
                          <button style={{background: 'rgba(255,255,255,0.1)', border: 'none', padding: '0.4rem 1rem', borderRadius: '0.5rem', color: 'white', cursor: 'pointer'}}>Connect</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* RIGHT SIDEBAR WIDGETS */}
        <div style={{display: 'flex', flexDirection: 'column', gap: '2rem', overflowY: 'auto', paddingRight: '0.5rem'}}>
          
          {/* Skill Match Widget */}
          <div style={{background: 'rgba(15, 23, 42, 0.4)', padding: '2rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)', textAlign: 'center'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
              <h3 style={{margin: 0}}>Skill Match Profile</h3>
            </div>
            
            <div style={{marginBottom: '1.5rem'}}>
              <label style={{fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', textAlign: 'left', marginBottom: '0.5rem'}}>Target Internship Role:</label>
              <select 
                value={targetRole} 
                onChange={(e) => setTargetRole(e.target.value)}
                style={{width: '100%', padding: '0.5rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', outline: 'none'}}
              >
                {Object.keys(TARGET_ROLES).map(role => (
                  <option key={role} value={role} style={{color: 'black'}}>{role}</option>
                ))}
              </select>
            </div>
            
            <div style={{position: 'relative', width: '150px', height: '150px', margin: '0 auto 1.5rem'}}>
              <svg width="150" height="150" viewBox="0 0 100 100" style={{transform: 'rotate(-90deg)'}}>
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
                <circle 
                  cx="50" cy="50" r="45" fill="none" stroke="url(#gradient)" strokeWidth="10" 
                  strokeDasharray="283" 
                  strokeDashoffset={strokeDashoffset} 
                  strokeLinecap="round" 
                  style={{transition: 'stroke-dashoffset 1s ease-in-out'}}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </svg>
              <div style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <span style={{fontSize: '2.5rem', fontWeight: 'bold'}}>{matchScore}<span style={{fontSize: '1.5rem'}}>%</span></span>
              </div>
            </div>
            
            <p style={{color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem'}}>
              Your skills match {matchScore}% of the requirements for {targetRole}s.
            </p>
            
            {/* Display Current Skills */}
            <div style={{textAlign: 'left', marginBottom: '1rem'}}>
              <div style={{fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem'}}>My Skills ({profileSkills.length}):</div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
                {profileSkills.length === 0 && <span style={{fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)'}}>No skills added yet.</span>}
                {profileSkills.map(skill => (
                  <span key={skill} style={{background: 'rgba(168, 85, 247, 0.2)', border: '1px solid rgba(168, 85, 247, 0.3)', color: '#d8b4fe', padding: '0.2rem 0.5rem', borderRadius: '1rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
                    {skill}
                    <button onClick={() => removeSkill(skill)} style={{background: 'transparent', border: 'none', color: '#f43f5e', cursor: 'pointer', padding: '0', fontSize: '0.8rem', marginLeft: '0.2rem'}}>×</button>
                  </span>
                ))}
              </div>
            </div>
            
            {/* Manual Skill Addition */}
            <div style={{display: 'flex', gap: '0.5rem', marginTop: '1rem', marginBottom: '1rem'}}>
              <input 
                type="text" 
                id="new-skill-input"
                placeholder="e.g. React" 
                style={{flex: 1, padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)', color: 'white', outline: 'none'}}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddSkill()
                }}
              />
              <button 
                onClick={handleAddSkill}
                style={{background: 'linear-gradient(135deg, #8b5cf6, #c026d3)', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.5rem', color: 'white', fontWeight: 'bold', cursor: 'pointer'}}
              >
                Add Skill
              </button>
            </div>
          </div>

          {/* Progress Badges / Milestones */}
          <div style={{background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)'}}>
            <h3 style={{margin: '0 0 1rem 0'}}>Achievements</h3>
            <div style={{display: 'flex', gap: '1rem'}}>
              <div style={{width: '60px', height: '60px', background: 'radial-gradient(circle, #fcd34d 0%, #f59e0b 100%)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', border: '2px solid #fbbf24', boxShadow: '0 0 15px rgba(245, 158, 11, 0.5)'}} title="First Interview!">⭐</div>
              <div style={{width: '60px', height: '60px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', border: '1px dashed rgba(255,255,255,0.2)', opacity: 0.5}} title="Top Applicant (Locked)">🏆</div>
            </div>
          </div>

          {/* Resume AI Analysis Widget */}
          <div style={{background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)'}}>
            <h3 style={{margin: '0 0 1rem 0'}}>Resume AI Analysis</h3>
            {!resumeAnalysis ? (
              <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                <textarea 
                  placeholder="Paste your resume text here..." 
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  style={{width: '100%', height: '100px', background: 'rgba(255,255,255,0.05)', border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '0.5rem', color: 'white', padding: '1rem', boxSizing: 'border-box', resize: 'vertical', outline: 'none'}}
                ></textarea>
                
                <div style={{textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem'}}>OR</div>
                
                <label style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.75rem', 
                  background: 'rgba(255,255,255,0.05)', border: '1px dashed rgba(255,255,255,0.2)', 
                  borderRadius: '0.5rem', cursor: 'pointer', transition: 'all 0.3s'
                }}>
                  <span style={{fontSize: '0.9rem'}}>📄 Upload PDF</span>
                  <input type="file" accept="application/pdf" style={{display: 'none'}} onChange={handleFileUpload} />
                </label>

                {uploadError && <div style={{color: '#f43f5e', fontSize: '0.85rem'}}>{uploadError}</div>}
                
                <button 
                  onClick={handleResumeUpload}
                  disabled={isUploading}
                  style={{background: isUploading ? 'rgba(255,255,255,0.1)' : '#3b82f6', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', color: 'white', cursor: 'pointer', transition: 'all 0.3s', fontWeight: 'bold'}}
                >
                  {isUploading ? 'Analyzing with AI...' : 'Analyze Text'}
                </button>
              </div>
            ) : (
              <div>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem'}}>
                  <span>Resume Score</span>
                  <span style={{color: '#4ade80', fontWeight: 'bold', fontSize: '1.2rem'}}>{resumeAnalysis.score}/100</span>
                </div>
                <div style={{marginBottom: '1rem'}}>
                  <p style={{fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0 0 0.5rem 0'}}>Detected Skills:</p>
                  <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
                    {resumeAnalysis.keywords.map(kw => (
                      <span key={kw} style={{background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontSize: '0.75rem'}}>{kw}</span>
                    ))}
                  </div>
                </div>
                <div style={{background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '0.5rem', borderLeft: '3px solid #10b981'}}>
                  <p style={{margin: 0, fontSize: '0.85rem'}}>{resumeAnalysis.feedback}</p>
                </div>
                <button onClick={() => setResumeAnalysis(null)} style={{background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', width: '100%', padding: '0.5rem', borderRadius: '0.5rem', color: 'white', marginTop: '1rem', cursor: 'pointer'}}>Analyze Another</button>
              </div>
            )}
          </div>
          
          {/* Trends Chart (Mock) */}
          <div style={{background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)'}}>
            <h3 style={{margin: '0 0 1rem 0'}}>Application Trends</h3>
            <div style={{height: '120px', display: 'flex', alignItems: 'flex-end', gap: '0.5rem'}}>
              {[30, 50, 40, 70, 60, 90, 80].map((h, i) => (
                <div key={i} style={{flex: 1, background: 'linear-gradient(to top, #ec4899, #8b5cf6)', height: `${h}%`, borderRadius: '0.25rem 0.25rem 0 0', opacity: 0.8}}></div>
              ))}
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.5rem'}}>
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Dashboard
