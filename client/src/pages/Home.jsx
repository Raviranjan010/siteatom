import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from "motion/react"
import { useSelector } from 'react-redux'
import LoginModal from '../components/LoginModal'
import { Coins } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import { setUserData } from '../redux/userSlice'
import { useDispatch } from 'react-redux'
import axios from 'axios'
import { serverUrl } from '../App'
import moduleName from 'module'
import { useNavigate } from 'react-router-dom'


const highlights = [
  {
    label: "AI Generated Code",
    icon: "◈",
    desc: "Clean, readable code that follows best practices — not just functional, but maintainable.",
  },
  {
    label: "Fully Responsive Layouts",
    icon: "⊞",
    desc: "Every breakpoint considered. Your site looks impeccable on every screen, every device.",
  },
  {
    label: "Production Ready Output",
    icon: "◎",
    desc: "Deploy immediately. Optimized structure, accessibility, and scalable architecture out of the box.",
  },
]


function Home() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -60])


  const [openLogin, setOpenLogin] = useState(false);
  const {userData} = useSelector(state => state.user);

  const [openProfile,setOpenProfile]=useState(false)
  const profileMenuRef = useRef(null)

  const dispatch=useDispatch()
  const navigate=useNavigate()


  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setOpenProfile(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenProfile(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const handleLogout = async () => {
    try{
      await axios.get(`${serverUrl}/api/auth/logout`,{withCredentials:true})
      dispatch(setUserData(null))
      setOpenProfile(false)
    }
    catch(error){
      console.log(error);
    }
  }
  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-hidden text-white"
      style={{ background: '#080808', fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&family=Playfair+Display:ital,wght@0,700;1,400&display=swap');

        * { box-sizing: border-box; }

        .brand { font-family: 'Playfair Display', serif; letter-spacing: -0.02em; }

        .grain::after {
          content: '';
          position: fixed; inset: 0; pointer-events: none; z-index: 100;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.035'/%3E%3C/svg%3E");
          opacity: 0.4;
        }

        .line-hover {
          position: relative;
          display: inline-block;
        }
        .line-hover::after {
          content: '';
          position: absolute;
          bottom: -1px; left: 0;
          width: 0; height: 1px;
          background: rgba(255,255,255,0.6);
          transition: width 0.3s ease;
        }
        .line-hover:hover::after { width: 100%; }

        .card-shine {
          position: relative;
          overflow: hidden;
        }
        .card-shine::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent);
          transition: left 0.6s ease;
        }
        .card-shine:hover::before { left: 150%; }

        .btn-main {
          position: relative;
          overflow: hidden;
          background: #fff;
          color: #000;
          padding: 14px 36px;
          border-radius: 4px;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          border: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .btn-main:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(255,255,255,0.12);
        }
        .btn-main::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.15) 100%);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .btn-main:hover::after { opacity: 1; }

        .btn-ghost {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.15);
          color: rgba(255,255,255,0.7);
          padding: 10px 22px;
          border-radius: 4px;
          font-size: 0.8rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
        }
        .btn-ghost:hover {
          border-color: rgba(255,255,255,0.4);
          color: #fff;
        }

        .divider-line {
          width: 1px;
          background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.15) 40%, rgba(255,255,255,0.15) 60%, transparent);
          height: 80px;
          margin: 0 auto;
        }

        .number-badge {
          font-family: 'Playfair Display', serif;
          font-style: italic;
          font-size: 3.5rem;
          color: rgba(255,255,255,0.06);
          line-height: 1;
          user-select: none;
        }
      `}</style>

      {/* Grain overlay */}
      <div className="grain" />

      {/* Subtle background accent */}
      <div style={{
        position: 'fixed', top: '10%', left: '50%', transform: 'translateX(-50%)',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(255,255,255,0.025) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0
      }} />

      {/* ── NAV ── */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(24px)',
          background: 'rgba(8,8,8,0.7)',
          padding: '20px 40px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}
      >
        <div className="brand" style={{ fontSize: '1.15rem', letterSpacing: '-0.01em' }}>
          GenCascade
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <span
            className="line-hover"
            style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.06em', textTransform: 'uppercase', cursor: 'pointer' }}
          >
            Pricing
          </span>
          {userData && 
          <div className='hidden md:flex items-center gap-2  px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm cursor-pointer hover:bg-white/10 transition'>
            <Coins size={15} className='text-yellow-400'/>
            <span className='text-zinc-300'>Credits</span>
            <span>{userData.credits}</span>
            <span className='font-bold text-white '>+</span>

          </div>}

          {!userData ?<button className="btn-ghost" onClick={()=>setOpenLogin(true)}>Get Started</button>: 
          <div className='relative' ref={profileMenuRef}>
            <button className='flex items-center rounded-full ring-1 ring-white/10 hover:ring-white/25 transition' onClick={()=>setOpenProfile(!openProfile)}>
              <img src={userData.avatar || `https://ui-avatars.com/api/?name=${userData.name}&background=random`} alt='avatar' className='w-9 h-9 rounded-full object-cover' />
            </button>

            <AnimatePresence>
              {openProfile && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  style={{
                    position: "absolute",
                    top: "calc(100% + 12px)",
                    right: 0,
                    minWidth: "260px",
                    background: "rgba(8, 8, 8, 0.85)",
                    backdropFilter: "blur(14px)",
                    borderRadius: "14px",
                    overflow: "hidden",
                    zIndex: 60,
                  }}
                  className="shadow-2xl border border-white/15"
                >
                  <div className="px-4 py-3.5 border-b border-white/10">
                    <p className="font-semibold text-white truncate leading-tight">{userData.name}</p>
                    <p className="text-sm text-gray-400 truncate mt-1">{userData.email}</p>
                  </div>
                  <button type='button' className='md:hidden w-full px-4 py-3 flex items-center gap-2 text-sm border-b border-white/10 hover:bg-white/5'>
                    <Coins size={15} className='text-yellow-400'/>
                    <span className='text-zinc-300'>Credits</span>
                    <span>{userData.credits}</span>
                    <span className='font-bold text-white '>+</span>

                  </button>
                  <button type='button' className='w-full px-4 py-3 text-left text-sm hover:bg-white/5' onClick={() => navigate("/dashboard")}>Dashboard</button>
                  <button type='button' className='w-full px-4 py-3 text-left text-sm text-red-400 hover:bg-white/5' onClick={handleLogout}>Logout</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div> }
        </div>
      </motion.nav>

      {/* ── HERO ── */}
      <motion.section
        style={{ y: heroY }}
        className="relative"
        css={{ zIndex: 1 }}
      >
        <div style={{
          minHeight: '100vh',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center',
          textAlign: 'center',
          padding: '140px 24px 80px',
          position: 'relative', zIndex: 1
        }}>

          {/* eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '2px',
              padding: '6px 16px',
              marginBottom: '48px',
              fontSize: '0.72rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.4)',
            }}
          >
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.35)', display: 'inline-block' }} />
            AI Web Builder — Now Available
          </motion.div>

          {/* headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="brand"
            style={{
              fontSize: 'clamp(2.8rem, 7vw, 6.5rem)',
              lineHeight: 1.02,
              fontWeight: 700,
              marginBottom: '0',
              maxWidth: '820px',
            }}
          >
            Build your website
            <br />
            <em style={{ fontStyle: 'italic', fontWeight: 400, color: 'rgba(255,255,255,0.55)' }}>
              with intelligence.
            </em>
          </motion.h1>

          {/* subline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            style={{
              marginTop: '36px',
              maxWidth: '460px',
              fontSize: '1rem',
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.38)',
              fontWeight: 300,
            }}
          >
            Describe your idea. GenCascade handles the rest — generating clean, responsive, production-ready code in seconds.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.5 }}
            style={{ marginTop: '52px', display: 'flex', gap: '14px', alignItems: 'center' }}
          >
            <button className="px-10 py-4 rounded-xl bg-white text-black font-semibold hover:scale-105 transition mt-12" onClick={()=>navigate("/dashboard")}>{userData?"Go to Dashboard":"Get Started"}</button>
            {/* <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.04em' }}>No credit card required</span> */}
          </motion.div>

          {/* scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)' }}
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)', margin: '0 auto' }}
            />
          </motion.div>
        </div>
      </motion.section>

      {/* thin divider */}
      <div style={{ padding: '0 40px' }}>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', maxWidth: '1100px', margin: '0 auto' }} />
      </div>

      {/* ── FEATURES ── */}
      <section style={{ padding: '120px 40px 160px', maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '80px' }}
        >
          <p style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '16px' }}>
            What you get
          </p>
          <h2 className="brand" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, maxWidth: '420px', lineHeight: 1.1 }}>
            Everything you need,<br />
            <em style={{ fontWeight: 400, fontStyle: 'italic', color: 'rgba(255,255,255,0.5)' }}>nothing you don't.</em>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px' }}>
          {highlights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="card-shine"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
                padding: '48px 40px',
                cursor: 'default',
                transition: 'background 0.3s, border-color 0.3s',
              }}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.04)' }}
            >
              <div className="number-badge" style={{ marginBottom: '8px' }}>0{i + 1}</div>
              <div style={{ fontSize: '1.2rem', marginBottom: '20px', opacity: 0.5 }}>{h.icon}</div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 500, marginBottom: '14px', letterSpacing: '-0.01em' }}>{h.label}</h3>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.35)', fontWeight: 300 }}>{h.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          style={{
            marginTop: '80px',
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            padding: '40px 0',
          }}
        >
          {[
            { val: '< 30s', label: 'Average generation time' },
            { val: '100%', label: 'Responsive by default' },
            { val: '0', label: 'Config files needed' },
          ].map((s, i) => (
            <div key={i} style={{
              textAlign: 'center',
              borderRight: i < 2 ? '1px solid rgba(255,255,255,0.07)' : 'none',
              padding: '8px 0'
            }}>
              <div className="brand" style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '6px' }}>{s.val}</div>
              <div style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.04em' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── CTA STRIP ── */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          padding: '100px 40px',
          textAlign: 'center',
          position: 'relative', zIndex: 1
        }}
      >
        <p style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: '28px' }}>
          Ready to ship?
        </p>
        <h2 className="brand" style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)', fontWeight: 700, marginBottom: '40px', lineHeight: 1.1 }}>
          Your next site is one<br />
          <em style={{ fontStyle: 'italic', fontWeight: 400, color: 'rgba(255,255,255,0.45)' }}>prompt away.</em>
        </h2>
        <button className="btn-main">Get Started Free</button>
      </motion.section>

      {/* ── FOOTER ── */}
      <footer style={{
        padding: '32px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        position: 'relative', zIndex: 1
      }}>
        <div className="brand" style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.3)' }}>GenCascade</div>
        <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.04em' }}>
          © {new Date().getFullYear()} GenCascade. All rights reserved.
        </div>
      </footer>
      {openLogin && <LoginModal open={openLogin} onClose={() => setOpenLogin(false)} />}
        {/* Added */}
    </div>
  )
}

export default Home
