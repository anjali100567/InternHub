import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import API from '../api'

// Dummy Jobs for Fallback
const DUMMY_JOBS = [
  { _id: '1', title: 'Frontend Developer Intern', company: 'TechNova', location: 'Remote', duration: '3 Months', salary: '$35/hr' },
  { _id: '2', title: 'Machine Learning Intern', company: 'Aura AI', location: 'San Francisco, CA', duration: '6 Months', salary: '$50/hr' },
  { _id: '3', title: 'Product Design Intern', company: 'CreativeSpace', location: 'New York, NY', duration: '3 Months', salary: '$40/hr' }
];

const MatchScoreBadge = ({ jobId }) => {
  const [match, setMatch] = useState(null)
  const [loading, setLoading] = useState(false)
  
  const fetchMatch = async () => {
    setLoading(true)
    try {
      const { data } = await API.get(`/jobs/${jobId}/match`)
      setMatch(data.matchPercentage)
    } catch (error) {
      setMatch(0) // Error or not logged in
    } finally {
      setLoading(false)
    }
  }

  if (match === null) {
    return (
      <button onClick={fetchMatch} style={{background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', padding: '0.4rem 0.8rem', borderRadius: '0.5rem', color: 'white', cursor: 'pointer', fontSize: '0.8rem'}}>
        {loading ? 'Checking...' : 'Check Skill Match'}
      </button>
    )
  }

  return (
    <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', background: match >= 70 ? 'rgba(16, 185, 129, 0.1)' : match >= 40 ? 'rgba(245, 158, 11, 0.1)' : 'rgba(244, 63, 94, 0.1)', border: `1px solid ${match >= 70 ? '#10b981' : match >= 40 ? '#f59e0b' : '#f43f5e'}`, padding: '0.4rem 0.8rem', borderRadius: '0.5rem', fontSize: '0.8rem', color: match >= 70 ? '#4ade80' : match >= 40 ? '#fbbf24' : '#fb7185'}}>
      <span>{match}% Match</span>
    </div>
  )
}

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const { search } = useLocation()
  
  const [filters, setFilters] = useState({
    location: '',
    category: '',
    duration: '',
    remote: false
  })

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const queryParams = new URLSearchParams(search)
      if (filters.location) queryParams.set('location', filters.location)
      if (filters.category) queryParams.set('category', filters.category)
      if (filters.duration) queryParams.set('duration', filters.duration)
      if (filters.remote) queryParams.set('isRemote', 'true')

      const { data } = await API.get('/jobs', { params: queryParams })
      setJobs(data && data.length > 0 ? data : DUMMY_JOBS)
    } catch (error) {
      console.error('Failed to fetch jobs', error)
      setJobs(DUMMY_JOBS)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [search, filters])

  const handleApply = async (id) => {
    // Graceful handling for dummy jobs
    if (id.length < 10) {
      alert('Successfully applied to this position! (Simulated for Dummy Job)')
      return
    }
    
    try {
      await API.post(`/jobs/${id}/apply`, { coverLetter: 'I am very interested in this position.' })
      alert('Successfully applied!')
    } catch (error) {
      alert(error.response?.data?.message || 'Error applying to job. Are you logged in as a student?')
    }
  }

  return (
    <div className="jobs-page" style={{display: 'flex', gap: '2rem', maxWidth: '1200px', margin: '2rem auto', padding: '0 1rem'}}>
      {/* Sidebar Filters */}
      <aside className="filters-sidebar glass-panel" style={{width: '250px', padding: '1.5rem', alignSelf: 'start', borderRadius: '1rem'}}>
        <h3 style={{marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem'}}>Filters:</h3>
        
        <div className="filter-group" style={{marginBottom: '1rem'}}>
          <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)'}}>Location</label>
          <input 
            type="text" 
            value={filters.location} 
            onChange={e => setFilters({...filters, location: e.target.value})} 
            placeholder="e.g. New York" 
            style={{width: '100%', padding: '0.5rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white'}}
          />
        </div>

        <div className="filter-group" style={{marginBottom: '1rem'}}>
          <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)'}}>Category</label>
          <select 
            value={filters.category} 
            onChange={e => setFilters({...filters, category: e.target.value})}
            style={{width: '100%', padding: '0.5rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white'}}
          >
            <option value="" style={{color: 'black'}}>All Categories</option>
            <option value="engineering" style={{color: 'black'}}>Engineering</option>
            <option value="design" style={{color: 'black'}}>Design</option>
            <option value="marketing" style={{color: 'black'}}>Marketing</option>
          </select>
        </div>

        <div className="filter-group" style={{marginBottom: '1rem'}}>
          <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)'}}>Duration</label>
          <select 
            value={filters.duration} 
            onChange={e => setFilters({...filters, duration: e.target.value})}
            style={{width: '100%', padding: '0.5rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white'}}
          >
            <option value="" style={{color: 'black'}}>Any Duration</option>
            <option value="3 Months" style={{color: 'black'}}>3 Months</option>
            <option value="6 Months" style={{color: 'black'}}>6 Months</option>
          </select>
        </div>

        <div className="filter-group" style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
          <input 
            type="checkbox" 
            id="remote" 
            checked={filters.remote} 
            onChange={e => setFilters({...filters, remote: e.target.checked})} 
          />
          <label htmlFor="remote" style={{color: 'var(--text-muted)'}}>Remote</label>
        </div>
      </aside>

      {/* Main Content */}
      <main className="jobs-list" style={{flex: 1, display: 'flex', gap: '2rem'}}>
        <div style={{flex: 2}}>
          {loading ? (
            <p>Loading internships...</p>
          ) : (
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              {jobs.map(job => (
                <div key={job._id} className="job-row-card glass-panel" style={{display: 'flex', alignItems: 'center', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', transition: 'transform 0.2s'}}>
                  <div style={{width: '60px', height: '60px', background: 'linear-gradient(135deg, #a855f7, #6366f1)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', marginRight: '1.5rem'}}>
                    {(job.company || 'C').charAt(0)}
                  </div>
                  <div style={{flex: 1}}>
                    <h3 style={{fontSize: '1.25rem', marginBottom: '0.25rem'}}>{job.title}</h3>
                    <div style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>
                      {job.company} &nbsp;|&nbsp; {job.location} &nbsp;|&nbsp; {job.salary || 'Unpaid'} &nbsp;|&nbsp; {job.duration || 'N/A'}
                    </div>
                  </div>
                  
                  <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                    <MatchScoreBadge jobId={job._id} />
                    <button onClick={() => handleApply(job._id)} className="btn-primary" style={{padding: '0.5rem 1.5rem'}}>Apply</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Location Heatmap matching Wireframe */}
        <div className="heatmap-container glass-panel" style={{flex: 1, borderRadius: '1rem', padding: '1.5rem', height: 'fit-content'}}>
          <h3 style={{marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem'}}>Location Heatmap</h3>
          <div style={{width: '100%', height: '250px', background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden'}}>
            {/* Mock map pattern */}
            <div style={{position: 'absolute', width: '100%', height: '100%', opacity: 0.1, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '15px 15px'}}></div>
            {/* Mock heat blobs */}
            <div style={{position: 'absolute', width: '80px', height: '80px', background: 'radial-gradient(circle, rgba(236,72,153,0.6) 0%, transparent 70%)', top: '20%', left: '30%'}}></div>
            <div style={{position: 'absolute', width: '120px', height: '120px', background: 'radial-gradient(circle, rgba(168,85,247,0.6) 0%, transparent 70%)', top: '40%', left: '50%'}}></div>
            <div style={{position: 'absolute', width: '60px', height: '60px', background: 'radial-gradient(circle, rgba(59,130,246,0.6) 0%, transparent 70%)', bottom: '20%', right: '20%'}}></div>
            <span style={{zIndex: 1, color: 'var(--text-muted)', fontSize: '0.9rem'}}>Map Data Simulated</span>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Jobs
