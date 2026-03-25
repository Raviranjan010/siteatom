import React, { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { signInWithPopup } from 'firebase/auth'
import { auth, provider } from '../firebase'
import axios from 'axios'
import { setUserData } from '../redux/userSlice'
import { useDispatch } from 'react-redux'

const serverUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:8000'

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
  </svg>
)

function LoginModal({ open, onClose }) {
  const dispatch = useDispatch()
  const [isAuthenticating, setIsAuthenticating] = useState(false)

  const handleGoogleAuth = async () => {
    if (isAuthenticating) return
    setIsAuthenticating(true)
    try {
      const result = await signInWithPopup(auth, provider)
      const { data } = await axios.post(`${serverUrl}/api/auth/google`, {
        name: result.user.displayName,
        email: result.user.email,
        avatar: result.user.photoURL,
      }, { withCredentials: true })
      dispatch(setUserData(data))
      onClose?.()
    } catch (error) {
      console.error(error)
    } finally {
      setIsAuthenticating(false)
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&family=Playfair+Display:ital,wght@0,700;1,400&display=swap');

        .modal-brand {
          font-family: 'Playfair Display', serif;
          letter-spacing: -0.02em;
        }
        .modal-body {
          font-family: 'DM Sans', sans-serif;
        }

        .google-btn {
          position: relative;
          width: 100%;
          padding: 14px 24px;
          background: #fff;
          color: #000;
          border: none;
          border-radius: 4px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 500;
          letter-spacing: 0.03em;
          cursor: pointer;
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .google-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 40px rgba(255,255,255,0.15);
        }
        .google-btn::after {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.12) 100%);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .google-btn:hover::after { opacity: 1; }

        .close-btn {
          position: absolute; top: 20px; right: 20px; z-index: 20;
          width: 30px; height: 30px;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 2px;
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.4);
          font-size: 0.75rem;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
          font-family: 'DM Sans', sans-serif;
        }
        .close-btn:hover {
          border-color: rgba(255,255,255,0.3);
          color: #fff;
          background: rgba(255,255,255,0.08);
        }

        .modal-link {
          color: rgba(255,255,255,0.35);
          text-decoration: underline;
          text-underline-offset: 2px;
          cursor: pointer;
          transition: color 0.2s;
        }
        .modal-link:hover { color: rgba(255,255,255,0.7); }
      `}</style>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-100 flex items-center justify-center px-4"
            style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 40 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="modal-body"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '400px',
                background: '#0a0a0a',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '4px',
                overflow: 'hidden',
                boxShadow: '0 40px 120px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.04)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Subtle top edge highlight */}
              <div style={{
                position: 'absolute', top: 0, left: '10%', right: '10%',
                height: '1px',
                background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.12), transparent)',
              }} />

              {/* Close */}
              <button className="close-btn" onClick={onClose}>✕</button>

              {/* Content */}
              <div style={{ padding: '52px 40px 44px' }}>

                {/* Eyebrow */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '2px',
                    padding: '5px 12px',
                    marginBottom: '28px',
                    fontSize: '0.68rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.3)',
                  }}
                >
                  <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.3)', display: 'inline-block' }} />
                  AI-Powered Website Generator
                </motion.div>

                {/* Headline */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.45 }}
                  style={{ marginBottom: '36px' }}
                >
                  <h2
                    className="modal-brand"
                    style={{
                      fontSize: '2rem',
                      fontWeight: 700,
                      lineHeight: 1.1,
                      marginBottom: '10px',
                      color: '#fff',
                    }}
                  >
                    Welcome to<br />
                    <em style={{ fontStyle: 'italic', fontWeight: 400, color: 'rgba(255,255,255,0.5)' }}>
                      GenCascade.
                    </em>
                  </h2>
                  <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.28)', lineHeight: 1.6, fontWeight: 300 }}>
                    Sign in to start building your next website with AI.
                  </p>
                </motion.div>

                {/* Google Button */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.4 }}
                >
                  <motion.button
                    className="google-btn"
                    whileTap={{ scale: 0.98 }}
                    disabled={isAuthenticating}
                    onClick={handleGoogleAuth}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                      <GoogleIcon />
                      {isAuthenticating ? 'Connecting...' : 'Continue with Google'}
                    </div>
                  </motion.button>
                </motion.div>

                {/* Divider */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '14px', margin: '28px 0' }}
                >
                  <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.07)' }} />
                  <span style={{ fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)' }}>
                    Secure Login
                  </span>
                  <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.07)' }} />
                </motion.div>

                {/* Terms */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35, duration: 0.4 }}
                  style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.22)', lineHeight: 1.7, textAlign: 'center' }}
                >
                  By continuing, you agree to our{' '}
                  <span className="modal-link">Terms of Service</span>
                  {' '}and{' '}
                  <span className="modal-link">Privacy Policy</span>.
                </motion.p>
              </div>

              {/* Bottom edge line */}
              <div style={{
                position: 'absolute', bottom: 0, left: '10%', right: '10%',
                height: '1px',
                background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)',
              }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default LoginModal
