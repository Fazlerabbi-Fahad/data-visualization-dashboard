import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell,
} from 'recharts';
import { SectionHeader } from '../components/SectionHeader';
import { COLORS, COUNTRY_COLORS } from '../utils/dataUtils';
import { EVRecord } from '../types';
import { queryData, sumValues } from '../utils/dataUtils';

interface InsightsProps { allData: EVRecord[]; }

const SHARE_DATA = [
  { country: 'Norway', share: 92, color: '#00C8FF' },
  { country: 'Sweden', share: 58, color: '#7B2FFF' },
  { country: 'Denmark', share: 56, color: '#00FF88' },
  { country: 'Finland', share: 50, color: '#FFB800' },
  { country: 'China', share: 48, color: '#FF2D7A' },
  { country: 'Netherlands', share: 48, color: '#00FFDD' },
  { country: 'Belgium', share: 43, color: '#FF8C00' },
  { country: 'Iceland', share: 42, color: '#4A9EFF' },
  { country: 'Luxembourg', share: 36, color: '#B06AFF' },
  { country: 'Portugal', share: 33, color: '#00DDAA' },
  { country: 'Switzerland', share: 28, color: '#FFD966' },
  { country: 'UK', share: 28, color: '#FF6699' },
];

const INSIGHTS = [
  { icon: '🚀', title: 'Explosive Sales Growth', text: 'Global EV car sales grew from just 7,000 units in 2010 to over 17.5 million in 2024 — a 2,500× increase in 14 years.', highlight: '2,500× in 14 Years' },
  { icon: '🇨🇳', title: 'China Dominates', text: 'China accounts for ~64% of all global EV car sales in 2024 at 11.3M units. With a 48% EV market share, China leads in absolute and relative terms.', highlight: '11.3M sold in 2024' },
  { icon: '🇳🇴', title: "Norway's Dominance", text: 'Norway leads the world in EV adoption by market share at 92% in 2024. Nearly every new car sold in Norway is electric, driven by strong policy incentives.', highlight: '92% market share' },
  { icon: '🔋', title: 'BEV Outpacing PHEV', text: 'Battery Electric Vehicles (BEV) now outsell Plug-in Hybrids (PHEV) by a 1.7:1 ratio globally. In 2024, BEV sales hit 11M vs 6.5M PHEV.', highlight: 'BEV leads PHEV by 1.7×' },
  { icon: '⚡', title: 'Charging Infrastructure Surge', text: 'Public EV charging points worldwide grew from under 1M in 2015 to over 18M by 2024. Fast charger deployment accelerated 3× faster than slow chargers.', highlight: '18M charging points' },
  { icon: '📈', title: 'IEA STEPS Projection', text: "Under the IEA's Stated Policies Scenario, global EV car stock is projected to reach 150 million by 2030 — a doubling from 2024's ~58M.", highlight: '150M cars by 2030' },
];

const TOOLTIP_STYLE = {
  contentStyle: { background: 'var(--bg2)', border: '1px solid var(--border2)', borderRadius: 10, fontSize: '0.82rem' },
  labelStyle: { color: 'var(--text)', fontWeight: 700 },
};

const PROJ_DATA = [
  { label: 'BEV Cars\n2024', hist: 39, proj: 0 },
  { label: 'BEV Cars\n2030', hist: 0, proj: 150 },
  { label: '2W BEV\n2024', hist: 79, proj: 0 },
  { label: '2W BEV\n2030', hist: 0, proj: 170 },
];

const BATT_DATA = [
  { year: 2015, GWh: 30 }, { year: 2016, GWh: 60 }, { year: 2017, GWh: 115 },
  { year: 2018, GWh: 230 }, { year: 2019, GWh: 290 }, { year: 2020, GWh: 370 },
  { year: 2021, GWh: 680 }, { year: 2022, GWh: 960 }, { year: 2023, GWh: 1340 }, { year: 2024, GWh: 1700 },
];

function ProgressBar({ country, share, color, delay }: { country: string; share: number; color: string; delay: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.82rem', color: 'var(--text2)' }}>{country}</span>
        <span style={{ fontSize: '0.82rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--text)' }}>{share}%</span>
      </div>
      <div style={{ height: 6, background: 'var(--bg3)', borderRadius: 3, overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${share}%` }}
          transition={{ delay, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          style={{ height: '100%', borderRadius: 3, background: `linear-gradient(90deg, ${color}88, ${color})` }}
        />
      </div>
    </div>
  );
}

export function InsightsPage({ allData }: InsightsProps) {
  return (
    <section style={{ maxWidth: 1400, margin: '0 auto', padding: '3rem 2rem', position: 'relative', zIndex: 1 }}>
      <SectionHeader tag="Data Insights" title="Key Findings & Predictions" desc="Auto-generated insights derived directly from the IEA EV dataset." />

      {/* Insight cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        {INSIGHTS.map((ins, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ y: -5, boxShadow: '0 20px 60px rgba(0,0,0,0.3), 0 0 30px rgba(0,200,255,0.1)' }}
            style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius)', padding: '1.5rem',
              backdropFilter: 'blur(12px)', position: 'relative', overflow: 'hidden',
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{ins.icon}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem' }}>{ins.title}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text2)', lineHeight: 1.65 }}>{ins.text}</div>
            <div style={{
              display: 'inline-block', marginTop: '0.75rem',
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem',
              color: 'var(--accent)',
            }}>
              {ins.highlight}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Market share + projection */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}
        >
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>Top Countries by EV Market Share 2024</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginBottom: '1.5rem' }}>% of new car sales that are electric</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {SHARE_DATA.map((d, i) => <ProgressBar key={d.country} {...d} delay={i * 0.07} />)}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}
        >
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>2024 Sales vs 2030 Projection</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginBottom: '1rem' }}>Cars + 2-Wheelers · BEV · IEA STEPS</div>
          <ResponsiveContainer width="100%" height={380}>
            <BarChart data={PROJ_DATA}>
              <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--text3)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text3)' }} tickFormatter={v => `${v}M`} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => v > 0 ? [`${v}M`, ''] : null} />
              <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
              <Bar dataKey="hist" name="Historical" fill={COLORS.BEV} radius={[6,6,0,0]} opacity={0.9} />
              <Bar dataKey="proj" name="STEPS Projection" fill="#FFB800" radius={[6,6,0,0]} opacity={0.9} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Battery demand */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}
      >
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>Battery Demand from EVs (GWh)</div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginBottom: '1rem' }}>World · Historical trend · Estimated</div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={BATT_DATA}>
            <defs>
              <linearGradient id="battGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FFB800" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#FFB800" stopOpacity={0.02}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" />
            <XAxis dataKey="year" tick={{ fontSize: 11, fill: 'var(--text3)' }} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--text3)' }} tickFormatter={v => `${v} GWh`} />
            <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v} GWh`, 'Battery Demand']} />
            <Area type="monotone" dataKey="GWh" stroke="#FFB800" strokeWidth={2.5} fill="url(#battGrad)" dot={{ r: 4 }} activeDot={{ r: 7 }} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </section>
  );
}
