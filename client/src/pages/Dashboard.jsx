import React from 'react'
import { ArrowLeft, Plus, Globe, Clock, ExternalLink } from 'lucide-react'
import { motion } from 'motion/react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

// Mock recent projects — replace with real data from your store/API
const RECENT_PROJECTS = [
  { id: 1, name: 'Portfolio Site', desc: 'Minimal dark portfolio for a UI designer', time: '2h ago', status: 'Ready' },
  { id: 2, name: 'SaaS Landing', desc: 'Product landing page with pricing section', time: '1d ago', status: 'Ready' },
  { id: 3, name: 'Blog Layout', desc: 'Personal blog with clean reading layout', time: '3d ago', status: 'Ready' },
]

function Dashboard() {
  const { userData } = useSelector((state) => state.user)
  const navigate = useNavigate()

  const firstName = userData?.name?.split(' ')[0] || 'there'

  return (
    <div style={{ minHeight: '100vh', background: '#080808', color: '#fff', fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&family=Playfair+Display:ital,wght@0,700;1,400&display=swap');

        .dash-brand { font-family: 'Playfair Display', serif; letter-spacing: -0.02em; }

        .back-btn {
          display: flex; align-items: center; justify-content: center;
          width: 32px; height: 32px;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 3px;
          background: transparent;
          color: rgba(255,255,255,0.5);
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .back-btn:hover {
          border-color: rgba(255,255,255,0.3);
          color: #fff;
          background: rgba(255,255,255,0.05);
        }

        .new-btn {
          display: flex; align-items: center; gap: 7px;
          padding: 9px 20px;
          background: #fff; color: #000;
          border: none; border-radius: 3px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem; font-weight: 500;
          letter-spacing: 0.07em; text-transform: uppercase;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .new-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 28px rgba(255,255,255,0.12);
        }

        .project-card {
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 4px;
          background: rgba(255,255,255,0.025);
          padding: 28px 30px;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
          position: relative;
          overflow: hidden;
        }
        .project-card::before {
          content: '';
          position: absolute; top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.02), transparent);
          transition: left 0.5s ease;
        }
        .project-card:hover::before { left: 150%; }
        .project-card:hover {
          background: rgba(255,255,255,0.045);
          border-color: rgba(255,255,255,0.13);
        }

        .status-badge {
          font-size: 0.65rem;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 2px;
          padding: 3px 9px;
        }

        .empty-state {
          border: 1px dashed rgba(255,255,255,0.08);
          border-radius: 4px;
          padding: 80px 32px;
          text-align: center;
        }

        .avatar {
          width: 38px; height: 38px;
          border-radius: 3px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.85rem; font-weight: 500;
          color: rgba(255,255,255,0.7);
          font-family: 'Playfair Display', serif;
          font-style: italic;
        }

        .stat-card {
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 4px;
          background: rgba(255,255,255,0.02);
          padding: 24px 28px;
        }
      `}</style>

      {/* ── NAV ── */}
      <motion.nav
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'sticky', top: 0, zIndex: 50,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(24px)',
          background: 'rgba(8,8,8,0.8)',
          padding: '18px 40px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="back-btn" onClick={() => navigate('/')}>
            <ArrowLeft size={14} />
          </button>
          <div style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.08)' }} />
          <span className="dash-brand" style={{ fontSize: '1rem' }}>GenCascade</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {userData?.avatar ? (
            <img src={userData.avatar} alt="avatar"
              style={{ width: 32, height: 32, borderRadius: '3px', border: '1px solid rgba(255,255,255,0.1)', objectFit: 'cover' }}
            />
          ) : (
            <div className="avatar">{firstName[0]}</div>
          )}
          <button className="new-btn" onClick={() => navigate('/generate')}>
            <Plus size={12} strokeWidth={2.5} />
            New Website
          </button>
        </div>
      </motion.nav>

      {/* ── BODY ── */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '72px 32px 120px' }}>

        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '64px' }}
        >
          <p style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.28)', marginBottom: '14px' }}>
            Welcome back
          </p>
          <h1 className="dash-brand" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, lineHeight: 1.05 }}>
            Hello, {firstName}.
            <br />
            <em style={{ fontStyle: 'italic', fontWeight: 400, color: 'rgba(255,255,255,0.4)' }}>
              What are we building today?
            </em>
          </h1>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', marginBottom: '56px' }}
        >
          {[
            { val: RECENT_PROJECTS.length, label: 'Websites Generated' },
            { val: '< 60s', label: 'Avg. Build Time' },
            { val: '100%', label: 'Responsive' },
          ].map((s, i) => (
            <div key={i} className="stat-card">
              <div className="dash-brand" style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '6px' }}>{s.val}</div>
              <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.04em' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Projects section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.5 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px' }}>
            <p style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.28)' }}>
              Recent Projects
            </p>
            {RECENT_PROJECTS.length > 0 && (
              <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.04em' }}>
                {RECENT_PROJECTS.length} total
              </span>
            )}
          </div>

          {RECENT_PROJECTS.length === 0 ? (
            <div className="empty-state">
              <Globe size={28} style={{ color: 'rgba(255,255,255,0.15)', margin: '0 auto 16px' }} />
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.25)', marginBottom: '24px', fontWeight: 300 }}>
                No websites yet — generate your first one.
              </p>
              <button className="new-btn" style={{ margin: '0 auto' }} onClick={() => navigate('/generate')}>
                <Plus size={12} strokeWidth={2.5} /> New Website
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {RECENT_PROJECTS.map((p, i) => (
                <motion.div
                  key={p.id}
                  className="project-card"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22 + i * 0.07, duration: 0.4 }}
                  // These are mock projects; send user to generator instead of a non-existent /project/:id route
                  onClick={() => navigate('/generate')}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <Globe size={13} style={{ color: 'rgba(255,255,255,0.3)', flexShrink: 0 }} />
                        <span style={{ fontSize: '0.95rem', fontWeight: 500, letterSpacing: '-0.01em' }}>{p.name}</span>
                        <span className="status-badge">{p.status}</span>
                      </div>
                      <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.3)', fontWeight: 300, paddingLeft: '25px' }}>
                        {p.desc}
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingLeft: '20px', flexShrink: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.2)' }}>
                        <Clock size={10} />
                        <span style={{ fontSize: '0.7rem', letterSpacing: '0.03em' }}>{p.time}</span>
                      </div>
                      <ExternalLink size={13} style={{ color: 'rgba(255,255,255,0.18)' }} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* CTA nudge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          style={{
            marginTop: '56px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '40px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: '16px',
          }}
        >
          <div>
            <p className="dash-brand" style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '4px' }}>
              Ready to build something new?
            </p>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.28)', fontWeight: 300 }}>
              Describe your idea and GenCascade handles the rest.
            </p>
          </div>
          <button className="new-btn" onClick={() => navigate('/generate')}>
            <Plus size={12} strokeWidth={2.5} /> Start Generating
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard