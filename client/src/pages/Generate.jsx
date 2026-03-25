import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import axios from 'axios';
import { serverUrl } from '../App';

const SUGGESTIONS = [
  "A minimal portfolio for a UI designer with dark theme and smooth scroll",
  "A SaaS landing page for a project management tool with pricing section",
  "A personal blog with article listings and a clean reading layout",
  "An e-commerce homepage for a premium sneaker brand",
];

function Generate() {

  const navigate = useNavigate();

  const [prompt, setPrompt] = useState('');
  const [error, setError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const handleGenerateWebsite=async()=>{
    try{
      setError('');
      setIsGenerating(true);
      const result =await axios.post(`${serverUrl}/api/website/generate`,{prompt},
        {withCredentials:true}
      )
      if (result.data?.websiteId) {
        navigate(`/editor/${result.data.websiteId}`);
      }
    }
    catch(error){
      console.log(error);
      const msg = error.response?.data?.message
      if (error.response?.status === 401 && (msg === 'token not found' || msg === 'invalid token')) {
        setError('Please login again (session expired).')
      } else {
        setError(msg || 'Website generation failed')
      }
    }
    finally {
      setIsGenerating(false);
    }
  }
  const [charCount, setCharCount] = useState(0);

  const handleChange = (e) => {
    setPrompt(e.target.value);
    setCharCount(e.target.value.length);
  };

  const handleSuggestion = (s) => {
    setPrompt(s);
    setCharCount(s.length);
  };

  return (
    <div
      style={{ minHeight: '100vh', background: '#080808', color: '#fff', fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&family=Playfair+Display:ital,wght@0,700;1,400&display=swap');

        .gen-brand { font-family: 'Playfair Display', serif; letter-spacing: -0.02em; }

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

        .gen-textarea {
          width: 100%;
          height: 220px;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 4px;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.92rem;
          font-weight: 300;
          line-height: 1.7;
          padding: 20px 22px;
          resize: none;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .gen-textarea::placeholder { color: rgba(255,255,255,0.2); }
        .gen-textarea:focus {
          border-color: rgba(255,255,255,0.2);
          background: rgba(255,255,255,0.04);
        }

        .chip {
          display: inline-block;
          padding: 6px 14px;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 2px;
          font-size: 0.74rem;
          color: rgba(255,255,255,0.35);
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
          white-space: nowrap;
          font-family: 'DM Sans', sans-serif;
          font-weight: 300;
        }
        .chip:hover {
          border-color: rgba(255,255,255,0.25);
          color: rgba(255,255,255,0.75);
          background: rgba(255,255,255,0.04);
        }

        .gen-btn {
          position: relative;
          padding: 14px 48px;
          background: #fff;
          color: #000;
          border: none;
          border-radius: 3px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.84rem;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s;
        }
        .gen-btn:disabled {
          opacity: 0.25;
          cursor: not-allowed;
        }
        .gen-btn:not(:disabled):hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(255,255,255,0.12);
        }
        .gen-btn::after {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.15) 100%);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .gen-btn:not(:disabled):hover::after { opacity: 1; }

        .stat-item {
          text-align: center;
          padding: 0 32px;
          border-right: 1px solid rgba(255,255,255,0.07);
        }
        .stat-item:last-child { border-right: none; }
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
          <span className="gen-brand" style={{ fontSize: '1rem' }}>GenCascade</span>
        </div>
        <div style={{
          fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.2)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '2px',
          padding: '5px 12px',
        }}>
          Generator
        </div>
      </motion.nav>

      {/* ── MAIN ── */}
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '80px 32px 120px' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '64px' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '2px', padding: '5px 12px',
            marginBottom: '28px',
            fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.28)',
          }}>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.3)', display: 'inline-block' }} />
            AI-Powered Generation
          </div>

          <h1 className="gen-brand" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', fontWeight: 700, lineHeight: 1.05, marginBottom: '18px' }}>
            Describe your idea.
            <br />
            <em style={{ fontStyle: 'italic', fontWeight: 400, color: 'rgba(255,255,255,0.45)' }}>
              We'll build the rest.
            </em>
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.32)', lineHeight: 1.7, fontWeight: 300, maxWidth: '480px' }}>
            GenCascade prioritises quality over speed — expect clean code, responsive layouts, and production-ready structure.
          </p>
        </motion.div>

        {/* Textarea block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '12px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '10px' }}>
            <label
              htmlFor="website-prompt"
              style={{ fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}
            >
              Your Prompt
            </label>
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.18)', fontVariantNumeric: 'tabular-nums' }}>
              {charCount} chars
            </span>
          </div>
          <textarea
            id="website-prompt"
            onChange={handleChange}
            value={prompt}
            className="gen-textarea"
            placeholder="Describe your website in detail — layout, style, purpose, pages..."
          />
        </motion.div>

        {/* Suggestions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.22, duration: 0.4 }}
          style={{ marginBottom: '52px' }}
        >
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.07em', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', marginBottom: '10px' }}>
            Try an example
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {SUGGESTIONS.map((s, i) => (
              <button key={i} className="chip" onClick={() => handleSuggestion(s)}>
                {s.length > 48 ? s.slice(0, 48) + '…' : s}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', marginBottom: '40px' }} />

        {/* Generate button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.4 }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}
        >
          <p style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.2)', lineHeight: 1.6, maxWidth: '340px' }}>
            Generation typically takes 20–60 seconds.<br />You'll see the result immediately after.
          </p>
          <motion.button
            className="px-14 py-4 rounded-2xl font-semibold text-lg bg-white text-black hover:scale-105 transition"
            disabled={prompt.trim().length < 10 || isGenerating}
            whileTap={{ scale: 0.97 }}
            onClick={handleGenerateWebsite}
          >
            {isGenerating ? 'Generating...' : 'Generate Website'}
          </motion.button>
        </motion.div>
        {error && (
          <p style={{ marginTop: '16px', color: '#f87171', fontSize: '0.85rem' }}>
            {error}
          </p>
        )}

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={{
            marginTop: '80px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            padding: '32px 0',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          {[
            { val: '< 60s', label: 'Generation time' },
            { val: '100%', label: 'Responsive output' },
            { val: 'Clean', label: 'Readable code' },
          ].map((s, i) => (
            <div key={i} className="stat-item">
              <div className="gen-brand" style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '4px' }}>{s.val}</div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.05em' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default Generate;
