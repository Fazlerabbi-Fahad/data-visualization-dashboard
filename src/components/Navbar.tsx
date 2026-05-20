import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Zap } from 'lucide-react';

// Theme type defined locally — no dependency on ../types
type Theme = 'dark' | 'light';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const ANCHORS = [
  { label: 'Time Series', id: 'chart-1' },
  { label: 'World Map',   id: 'chart-2' },
  { label: 'Box Plot',    id: 'chart-3' },
  { label: 'GDP Bubble',  id: 'chart-4' },
  { label: 'EV vs ICE',   id: 'chart-5' },
  { label: 'Bar Race',    id: 'chart-6' },
  { label: 'Heatmap',     id: 'chart-7' },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const isDark = theme === 'dark';

  const navStyle: React.CSSProperties = {
    position: 'sticky', top: 0, zIndex: 200,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 1.5rem', height: 60,
    background: isDark ? 'rgba(5,10,20,0.9)' : 'rgba(240,244,250,0.92)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--border)',
  };

  return (
    <>
      <nav style={navStyle}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#00C8FF,#7B2FFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 18px rgba(0,200,255,0.4)' }}>
            <Zap size={16} color="#fff" fill="#fff" />
          </div>
          EV<span style={{ color: 'var(--accent)' }}>Explorer</span>
          <span style={{ fontSize: '0.65rem', fontWeight: 500, color: 'var(--text3)', fontFamily: 'var(--font-b)' }}>2025</span>
        </div>

        {/* Desktop nav links */}
        <div className="desktop-only" style={{ display: 'flex', gap: 2 }}>
          {ANCHORS.map(a => (
            <motion.button
              key={a.id}
              onClick={() => scrollTo(a.id)}
              whileHover={{ color: 'var(--accent)' } as any}
              whileTap={{ scale: 0.96 }}
              style={{ padding: '5px 10px', borderRadius: 7, fontSize: '0.78rem', fontWeight: 500, color: 'var(--text2)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-b)' }}
            >
              {a.label}
            </motion.button>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 8 }}>
          <motion.button
            onClick={onToggleTheme}
            whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
            style={{ width: 36, height: 36, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)', cursor: 'pointer' }}
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </motion.button>
          <motion.button
            className="mobile-only"
            onClick={() => setOpen(o => !o)}
            whileTap={{ scale: 0.94 }}
            style={{ width: 36, height: 36, borderRadius: 9, display: 'none', alignItems: 'center', justifyContent: 'center', background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)', cursor: 'pointer' }}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            style={{ position: 'fixed', top: 60, left: 0, right: 0, zIndex: 199, background: 'var(--bg)', borderBottom: '1px solid var(--border)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: 4 }}
          >
            {ANCHORS.map(a => (
              <button key={a.id} onClick={() => { scrollTo(a.id); setOpen(false); }}
                style={{ padding: '10px 12px', borderRadius: 10, textAlign: 'left', fontSize: '0.95rem', fontWeight: 500, color: 'var(--text)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-b)' }}>
                {a.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media(max-width:900px){ .desktop-only{display:none!important} .mobile-only{display:flex!important} }
        @media(min-width:901px){ .mobile-only{display:none!important} }
      `}</style>
    </>
  );
}
