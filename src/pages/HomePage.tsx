import React from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { Zap, ArrowRight, TrendingUp } from 'lucide-react';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';
import { Page } from '../types';
import { COLORS, COUNTRY_COLORS } from '../utils/dataUtils';

interface HomeProps {
  onNavigate: (p: Page) => void;
}

const YEARS = [2010,2012,2014,2016,2018,2020,2022,2024];
const SALES_DATA = [
  { year: 2010, BEV: 0.007, PHEV: 0.001 },
  { year: 2012, BEV: 0.058, PHEV: 0.061 },
  { year: 2014, BEV: 0.200, PHEV: 0.130 },
  { year: 2016, BEV: 0.470, PHEV: 0.310 },
  { year: 2018, BEV: 1.400, PHEV: 0.650 },
  { year: 2020, BEV: 2.000, PHEV: 0.970 },
  { year: 2022, BEV: 7.300, PHEV: 2.900 },
  { year: 2024, BEV: 11.000, PHEV: 6.500 },
];

const COUNTRY_DATA = [
  { country: 'China', sales: 11.3 },
  { country: 'USA', sales: 1.52 },
  { country: 'Germany', sales: 0.57 },
  { country: 'UK', sales: 0.55 },
  { country: 'France', sales: 0.45 },
  { country: 'Canada', sales: 0.25 },
  { country: 'Belgium', sales: 0.20 },
  { country: 'Netherlands', sales: 0.18 },
];

const PT_DATA = [
  { name: 'BEV', value: 63.2 },
  { name: 'PHEV', value: 35.9 },
  { name: 'FCEV', value: 0.9 },
];

const SHARE_DATA = [
  { country: 'Norway', share: 92 },
  { country: 'Sweden', share: 58 },
  { country: 'Denmark', share: 56 },
  { country: 'Finland', share: 50 },
  { country: 'China', share: 48 },
  { country: 'Netherlands', share: 48 },
  { country: 'Belgium', share: 43 },
  { country: 'Iceland', share: 42 },
];

const TOOLTIP_STYLE = {
  contentStyle: {
    background: 'var(--bg2)', border: '1px solid var(--border2)',
    borderRadius: 10, fontSize: '0.82rem',
    fontFamily: 'var(--font-body)',
  },
  labelStyle: { color: 'var(--text)', fontWeight: 700, fontFamily: 'var(--font-display)' },
};

function StatCard({ target, suffix, label, decimals = 0 }: { target: number; suffix: string; label: string; decimals?: number }) {
  const val = useAnimatedCounter(target, 1800, decimals);
  return (
    <div style={{ background: 'var(--surface)', padding: '2rem 1.5rem', textAlign: 'center', flex: 1, minWidth: 180 }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem',
        letterSpacing: '-0.03em',
        background: 'linear-gradient(135deg, #00C8FF, #00FF88)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
      }}>
        {decimals > 0 ? val : val}{suffix}
      </div>
      <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {label}
      </div>
    </div>
  );
}

export function HomePage({ onNavigate }: HomeProps) {
  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      {/* HERO */}
      <section style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '4rem 2rem',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Glow orb */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', width: 700, height: 700, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,200,255,0.06) 0%, transparent 70%)',
            top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
            pointerEvents: 'none',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px', borderRadius: 100,
            background: 'rgba(0,200,255,0.1)', border: '1px solid rgba(0,200,255,0.3)',
            fontSize: '0.8rem', fontWeight: 500, color: 'var(--accent)',
            marginBottom: '2rem', letterSpacing: '0.08em', textTransform: 'uppercase',
          }}
        >
          <Zap size={12} fill="currentColor" /> Live Dataset · IEA EV Outlook 2025
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
          style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.05,
            letterSpacing: '-0.03em', marginBottom: '1.5rem',
          }}
        >
          The{' '}
          <span style={{
            background: 'linear-gradient(135deg, #00C8FF 0%, #7B2FFF 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Electric Revolution
          </span>
          <br />By The Numbers
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
          style={{ fontSize: 'clamp(1rem,2vw,1.2rem)', color: 'var(--text2)', maxWidth: 580, lineHeight: 1.7, marginBottom: '2.5rem' }}
        >
          Explore 14,600+ data points across 63 countries tracking global EV adoption, sales, charging infrastructure, and projections from 2010–2024.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
          style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <motion.button
            onClick={() => onNavigate('dashboard')}
            whileHover={{ y: -2, boxShadow: '0 0 50px rgba(0,200,255,0.4)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '14px 32px', borderRadius: 12,
              background: 'linear-gradient(135deg, #00C8FF, #7B2FFF)',
              color: '#fff', fontWeight: 600, fontSize: '0.95rem',
              display: 'flex', alignItems: 'center', gap: 8,
              boxShadow: '0 0 30px rgba(0,200,255,0.25)',
              cursor: 'pointer', border: 'none', fontFamily: 'var(--font-body)',
            }}
          >
            📊 Explore Dashboard <ArrowRight size={16} />
          </motion.button>
          <motion.button
            onClick={() => onNavigate('insights')}
            whileHover={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '14px 32px', borderRadius: 12,
              border: '1px solid var(--border2)', color: 'var(--text)',
              fontWeight: 500, fontSize: '0.95rem',
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'var(--surface2)', cursor: 'pointer',
              fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
            }}
          >
            💡 View Insights
          </motion.button>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }}
          style={{
            display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
            gap: 1, background: 'var(--border)',
            border: '1px solid var(--border)', borderRadius: 20,
            overflow: 'hidden', marginTop: '4rem', width: '100%', maxWidth: 900,
          }}
        >
          <StatCard target={140} suffix="M+" label="Global EVs on Road 2024" />
          <StatCard target={17.5} suffix="M+" label="EVs Sold in 2024" decimals={1} />
          <StatCard target={92} suffix="%" label="Norway EV Market Share" />
          <StatCard target={63} suffix="" label="Countries Tracked" />
        </motion.div>
      </section>

      {/* OVERVIEW CHARTS */}
      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '4rem 2rem' }}>
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ marginBottom: '2rem' }}
        >
          <div style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 8 }}>Overview</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.5rem,3vw,2.25rem)', letterSpacing: '-0.02em' }}>Global EV Trends at a Glance</h2>
          <p style={{ color: 'var(--text2)', marginTop: 8, fontSize: '0.95rem', lineHeight: 1.65 }}>Historical data from 2010–2024 showing the exponential rise of electric mobility.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
          {/* Line chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            whileHover={{ y: -3, boxShadow: '0 0 30px rgba(0,200,255,0.12)' }}
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>World EV Car Sales (2010–2024)</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginBottom: '1rem' }}>BEV vs PHEV split · Million units</div>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={SALES_DATA}>
                <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: 'var(--text3)' }} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text3)' }} tickFormatter={v => `${v}M`} />
                <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v.toFixed(2)}M`, '']} />
                <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
                <Line type="monotone" dataKey="BEV" stroke={COLORS.BEV} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="PHEV" stroke={COLORS.PHEV} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -3, boxShadow: '0 0 30px rgba(0,200,255,0.12)' }}
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>Top Countries by EV Sales 2024</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginBottom: '1rem' }}>Car sales in millions</div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={COUNTRY_DATA} layout="vertical">
                <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--text3)' }} tickFormatter={v => `${v}M`} />
                <YAxis dataKey="country" type="category" tick={{ fontSize: 11, fill: 'var(--text2)' }} width={80} />
                <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v}M`, 'Sales']} />
                <Bar dataKey="sales" radius={[0, 6, 6, 0]}>
                  {COUNTRY_DATA.map((_, i) => <Cell key={i} fill={COUNTRY_COLORS[i % COUNTRY_COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))', gap: '1.5rem' }}>
          {/* Pie chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -3, boxShadow: '0 0 30px rgba(0,200,255,0.12)' }}
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>Powertrain Distribution 2024</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginBottom: '1rem' }}>Global EV sales by type</div>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={PT_DATA} cx="50%" cy="50%" innerRadius={60} outerRadius={95} paddingAngle={3} dataKey="value">
                  {PT_DATA.map((_, i) => <Cell key={i} fill={[COLORS.BEV, COLORS.PHEV, COLORS.FCEV][i]} />)}
                </Pie>
                <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v}%`, '']} />
                <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Share bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -3, boxShadow: '0 0 30px rgba(0,200,255,0.12)' }}
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>EV Market Share by Country 2024</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginBottom: '1rem' }}>% of total new car sales</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={SHARE_DATA} layout="vertical">
                <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--text3)' }} tickFormatter={v => `${v}%`} domain={[0, 100]} />
                <YAxis dataKey="country" type="category" tick={{ fontSize: 11, fill: 'var(--text2)' }} width={85} />
                <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v}%`, 'Market Share']} />
                <Bar dataKey="share" radius={[0, 6, 6, 0]}>
                  {SHARE_DATA.map((_, i) => <Cell key={i} fill={COUNTRY_COLORS[i % COUNTRY_COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
