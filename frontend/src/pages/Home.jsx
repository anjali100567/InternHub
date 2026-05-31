import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/jobs?q=${search}`)
    } else {
      navigate('/jobs')
    }
  }

  // Marquee logos mock
  const PARTNERS = ['Google', 'Microsoft', 'Amazon', 'Netflix', 'Meta', 'Apple', 'Spotify', 'Uber']

  return (
    <div style={{background: '#020617', color: 'white', overflowX: 'hidden'}}>
      
      {/* 1. PREMIUM HERO SECTION */}
      <section style={{
        position: 'relative', 
        minHeight: '80vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center',
        padding: '4rem 2rem',
        overflow: 'hidden'
      }}>
        {/* Background Gradients & Stars */}
        <div style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, #1e1b4b, #020617)', zIndex: 0}}></div>
        <div style={{position: 'absolute', width: '100%', height: '100%', backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '60px 60px', opacity: 0.15, zIndex: 0}}></div>
        <div style={{position: 'absolute', width: '100%', height: '100%', backgroundImage: 'radial-gradient(white 2px, transparent 2px)', backgroundSize: '180px 180px', opacity: 0.2, zIndex: 0}}></div>
        
        {/* Abstract Clouds / Shapes mimicking wireframe */}
        <div style={{position: 'absolute', right: '-10%', top: '10%', width: '60%', height: '80%', background: 'radial-gradient(ellipse at center, rgba(168, 85, 247, 0.3) 0%, transparent 70%)', zIndex: 0}}></div>
        <div style={{position: 'absolute', left: '-10%', bottom: '0', width: '50%', height: '60%', background: 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.2) 0%, transparent 70%)', zIndex: 0}}></div>

        <div style={{maxWidth: '1200px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '4rem'}}>
          
          {/* Hero Content (Left) */}
          <div style={{flex: 1}}>
            <h1 style={{fontSize: '4.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '2rem', background: 'linear-gradient(to right, #fff, #cbd5e1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
              Find Your Dream<br/>Internship
            </h1>
            
            <form onSubmit={handleSearch} style={{
              display: 'flex', alignItems: 'center', background: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.1)', borderRadius: '3rem', padding: '0.5rem', maxWidth: '600px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
            }}>
              <span style={{padding: '0 1rem', fontSize: '1.2rem', color: '#94a3b8'}}>🔍</span>
              <input 
                type="text" 
                placeholder="Search by role, company, location..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{flex: 1, background: 'transparent', border: 'none', color: 'white', outline: 'none', fontSize: '1.1rem'}}
              />
              <button type="submit" style={{
                background: 'transparent', color: 'white', border: 'none', padding: '1rem 2rem', 
                borderRadius: '2.5rem', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem',
                borderLeft: '1px solid rgba(255,255,255,0.1)'
              }}>
                Explore Internships
              </button>
            </form>
          </div>

          {/* Hero Image (Right) */}
          <div className="animate-float" style={{flex: 1, position: 'relative', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{position: 'absolute', width: '300px', height: '300px', background: 'linear-gradient(135deg, #a855f7, #6366f1)', borderRadius: '50%', opacity: 0.2, filter: 'blur(40px)'}}></div>
            <img src="/hero-image.png" alt="Hero Illustration" style={{position: 'relative', maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', zIndex: 1}} />
          </div>
        </div>
      </section>

      {/* 2. EXTRA: LIVE STATS COUNTER */}
      <section style={{borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(15, 23, 42, 0.4)'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem', display: 'flex', justifyContent: 'space-around', textAlign: 'center'}}>
           <div>
              <h2 style={{fontSize: '3rem', margin: 0, color: '#a855f7'}}>10,000+</h2>
              <p style={{color: 'var(--text-muted)', fontSize: '1.1rem', margin: '0.5rem 0 0 0'}}>Students Placed</p>
           </div>
           <div>
              <h2 style={{fontSize: '3rem', margin: 0, color: '#3b82f6'}}>500+</h2>
              <p style={{color: 'var(--text-muted)', fontSize: '1.1rem', margin: '0.5rem 0 0 0'}}>Partner Companies</p>
           </div>
           <div>
              <h2 style={{fontSize: '3rem', margin: 0, color: '#ec4899'}}>98%</h2>
              <p style={{color: 'var(--text-muted)', fontSize: '1.1rem', margin: '0.5rem 0 0 0'}}>Success Rate</p>
           </div>
        </div>
      </section>

      {/* EXTRA: PARTNER LOGOS MARQUEE */}
      <section style={{padding: '2rem 0', overflow: 'hidden'}}>
        <div className="marquee-container">
           <div className="marquee-content">
              {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
                <div key={idx} style={{padding: '0 3rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.2)'}}>{partner}</div>
              ))}
           </div>
        </div>
      </section>

      {/* 3. FEATURED INTERNSHIPS (Matching Wireframe) */}
      <section style={{maxWidth: '1200px', margin: '6rem auto', padding: '0 2rem'}}>
        <h2 style={{textAlign: 'center', fontSize: '2.5rem', marginBottom: '4rem'}}>Featured Internships</h2>
        <div style={{display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap'}}>
          
          {/* Card 1 */}
          <div onClick={() => navigate('/companies')} style={{
            flex: '1 1 300px', background: 'linear-gradient(135deg, rgba(76, 29, 149, 0.6), rgba(30, 58, 138, 0.6))',
            borderRadius: '1.5rem', padding: '2rem', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.1)',
            position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: '1.5rem',
            transition: 'transform 0.3s', ':hover': {transform: 'translateY(-5px)'}
          }}>
             <div style={{fontSize: '3rem'}}>🏢</div>
             <div>
                <h3 style={{margin: '0 0 0.5rem 0', fontSize: '1.4rem'}}>Top Companies</h3>
                <p style={{margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', lineHeight: 1.5}}>Intern at Fortune 500s and rapid-growth startups.</p>
             </div>
             <div style={{position: 'absolute', bottom: '1.5rem', right: '1.5rem', fontSize: '1.2rem'}}>›</div>
          </div>

          {/* Card 2 */}
          <div onClick={() => navigate('/jobs')} style={{
            flex: '1 1 300px', background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.6), rgba(88, 28, 135, 0.6))',
            borderRadius: '1.5rem', padding: '2rem', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.1)',
            position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: '1.5rem'
          }}>
             <div style={{fontSize: '3rem'}}>❤️</div>
             <div>
                <h3 style={{margin: '0 0 0.5rem 0', fontSize: '1.4rem'}}>Popular Roles</h3>
                <p style={{margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', lineHeight: 1.5}}>Discover the most highly demanded internship roles.</p>
             </div>
             <div style={{position: 'absolute', bottom: '1.5rem', right: '1.5rem', fontSize: '1.2rem'}}>›</div>
          </div>

          {/* Card 3 */}
          <div onClick={() => navigate('/jobs?remote=true')} style={{
            flex: '1 1 300px', background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.6), rgba(15, 23, 42, 0.6))',
            borderRadius: '1.5rem', padding: '2rem', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.1)',
            position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: '1.5rem'
          }}>
             <div style={{fontSize: '3rem'}}>💻</div>
             <div>
                <h3 style={{margin: '0 0 0.5rem 0', fontSize: '1.4rem'}}>Remote Internships</h3>
                <p style={{margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', lineHeight: 1.5}}>Work from anywhere with top global companies.</p>
             </div>
             <div style={{position: 'absolute', bottom: '1.5rem', right: '1.5rem', fontSize: '1.2rem'}}>›</div>
          </div>
        </div>
        
        <div style={{textAlign: 'center', marginTop: '3rem'}}>
           <button onClick={() => navigate('/jobs')} style={{
             background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: 'white', border: 'none',
             padding: '1rem 3rem', borderRadius: '2rem', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer',
             boxShadow: '0 10px 25px rgba(99, 102, 241, 0.5)'
           }}>
              View All Internships ›
           </button>
        </div>
      </section>

      {/* 4. HOW IT WORKS (Matching Wireframe) */}
      <section style={{maxWidth: '1200px', margin: '8rem auto', padding: '0 2rem'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem'}}>
           <h2 style={{fontSize: '2.5rem', margin: 0}}>How It Works</h2>
           <span style={{color: '#a855f7', fontWeight: 'bold', cursor: 'pointer'}}>Learn More &gt;</span>
        </div>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
           {/* Step 1 */}
           <div style={{background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '1.5rem', display: 'flex', gap: '1.5rem'}}>
              <div style={{width: '50px', height: '50px', borderRadius: '12px', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'}}>🔍</div>
              <div>
                 <h3 style={{margin: '0 0 0.5rem 0', fontSize: '1.2rem'}}>Explore Listings</h3>
                 <p style={{margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5}}>Search thousands of opportunities tailored to your degree.</p>
              </div>
           </div>
           
           {/* Step 2 */}
           <div style={{background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '1.5rem', display: 'flex', gap: '1.5rem'}}>
              <div style={{width: '50px', height: '50px', borderRadius: '12px', background: 'linear-gradient(135deg, #10b981, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'}}>⚡</div>
              <div>
                 <h3 style={{margin: '0 0 0.5rem 0', fontSize: '1.2rem'}}>Apply Filter</h3>
                 <p style={{margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5}}>Use our advanced AI to find the perfect skill match instantly.</p>
              </div>
           </div>

           {/* Step 3 */}
           <div style={{background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '1.5rem', display: 'flex', gap: '1.5rem'}}>
              <div style={{width: '50px', height: '50px', borderRadius: '12px', background: 'linear-gradient(135deg, #ec4899, #be185d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'}}>🎯</div>
              <div>
                 <h3 style={{margin: '0 0 0.5rem 0', fontSize: '1.2rem'}}>Get Hired</h3>
                 <p style={{margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5}}>Interview and secure your dream offer easily.</p>
              </div>
           </div>
        </div>
      </section>

      {/* 5. NEW: PREPARATION SECTION */}
      <section style={{maxWidth: '1200px', margin: '8rem auto', padding: '0 2rem'}}>
        <div style={{background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.4), rgba(15, 23, 42, 0.8))', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '2rem', padding: '4rem', display: 'flex', gap: '4rem', alignItems: 'center', flexWrap: 'wrap'}}>
           <div style={{flex: 1, minWidth: '300px'}}>
              <span style={{color: '#60a5fa', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.9rem'}}>Interview Prep</span>
              <h2 style={{fontSize: '2.5rem', margin: '1rem 0'}}>Master the Interview.</h2>
              <p style={{color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem'}}>
                Access our library of expert-led preparation videos, mock interviews, and resume optimization tools. Land your dream internship with confidence.
              </p>
              <button style={{background: '#3b82f6', color: 'white', border: 'none', padding: '1rem 2rem', borderRadius: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer'}}>
                 Start Preparing
              </button>
           </div>
           
           <div style={{flex: 1, minWidth: '300px', position: 'relative'}}>
              {/* Mock Video Player */}
              <div style={{background: '#020617', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', overflow: 'hidden', position: 'relative', paddingTop: '56.25%'}}>
                 <div style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'url(https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80) center/cover'}}>
                    <div style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)'}}></div>
                    <div style={{width: '80px', height: '80px', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(5px)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 1}}>
                       <div style={{width: 0, height: 0, borderTop: '15px solid transparent', borderBottom: '15px solid transparent', borderLeft: '25px solid white', marginLeft: '10px'}}></div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 6. NEW: REVIEWS / TESTIMONIALS */}
      <section style={{maxWidth: '1200px', margin: '8rem auto 4rem', padding: '0 2rem'}}>
        <h2 style={{textAlign: 'center', fontSize: '2.5rem', marginBottom: '4rem'}}>What Students Say</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
           
           {[
             {name: "Alice Johnson", role: "Software Engineer Intern at Google", text: "InternHub made finding my dream role so incredibly easy. The AI skill match is game-changing!", color: "#3b82f6"},
             {name: "Mark Davis", role: "Product Design Intern at Spotify", text: "The preparation section helped me nail my portfolio review. I couldn't have done it without this platform.", color: "#ec4899"},
             {name: "Sarah Lee", role: "Marketing Intern at Netflix", text: "A premium experience from start to finish. The dashboard is intuitive and highly functional.", color: "#10b981"}
           ].map((review, i) => (
             <div key={i} style={{background: 'rgba(15, 23, 42, 0.4)', border: '1px solid rgba(255,255,255,0.05)', padding: '2.5rem', borderRadius: '1.5rem', position: 'relative'}}>
                <div style={{fontSize: '2rem', color: review.color, marginBottom: '1rem'}}>❝</div>
                <p style={{fontSize: '1.1rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, marginBottom: '2rem'}}>{review.text}</p>
                <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                   <div style={{width: '50px', height: '50px', borderRadius: '50%', background: review.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'}}>{review.name.charAt(0)}</div>
                   <div>
                      <h4 style={{margin: '0 0 0.25rem 0'}}>{review.name}</h4>
                      <span style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>{review.role}</span>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </section>

    </div>
  )
}

export default Home
