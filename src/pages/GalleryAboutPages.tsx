import React from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { SectionHeader } from '../components/SectionHeader';
import { COLORS, COUNTRY_COLORS } from '../utils/dataUtils';
import { Page } from '../types';

interface GalleryProps { onNavigate: (p: Page) => void; }

const TOOLTIP_STYLE = {
  contentStyle: { background: 'var(--bg2)', border: '1px solid var(--border2)', borderRadius: 10, fontSize: '0.8rem' },
  labelStyle: { color: 'var(--text)', fontWeight: 700 },
};

const MINI_SALES = [
  { year: 2010, BEV: 0.007 }, { year: 2014, BEV: 0.2 }, { year: 2018, BEV: 1.4 },
  { year: 2020, BEV: 2.0 }, { year: 2022, BEV: 7.3 }, { year: 2024, BEV: 11.0 },
];
const MINI_BAR = [
  { c: 'China', v: 11.3 }, { c: 'USA', v: 1.52 }, { c: 'Germany', v: 0.57 },
  { c: 'UK', v: 0.55 }, { c: 'France', v: 0.45 },
];
const MINI_PIE = [{ name: 'BEV', value: 63 }, { name: 'PHEV', value: 36 }, { name: 'FCEV', value: 1 }];
const MINI_AREA = [
  { year: 2015, BEV: 0.33, PHEV: 0.19 }, { year: 2017, BEV: 0.76, PHEV: 0.44 },
  { year: 2019, BEV: 1.5, PHEV: 0.58 }, { year: 2021, BEV: 4.7, PHEV: 1.9 },
  { year: 2023, BEV: 9.5, PHEV: 4.2 },
];

const GALLERY_ITEMS = [
  {
    title: '📈 Growth Line Chart',
    desc: 'Multi-series line chart showing BEV sales over time',
    chart: (
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={MINI_SALES}>
          <CartesianGrid stroke="rgba(0,200,255,0.06)" />
          <XAxis dataKey="year" tick={{ fontSize: 10, fill: 'var(--text3)' }} />
          <YAxis tick={{ fontSize: 10, fill: 'var(--text3)' }} tickFormatter={v => `${v}M`} />
          <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v.toFixed(2)}M`, '']} />
          <Line type="monotone" dataKey="BEV" stroke={COLORS.BEV} strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    ),
  },
  {
    title: '📊 Country Bar Chart',
    desc: 'Horizontal bar chart comparing top EV markets in 2024',
    chart: (
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={MINI_BAR} layout="vertical">
          <CartesianGrid stroke="rgba(0,200,255,0.06)" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 10, fill: 'var(--text3)' }} tickFormatter={v => `${v}M`} />
          <YAxis dataKey="c" type="category" tick={{ fontSize: 10, fill: 'var(--text2)' }} width={65} />
          <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v}M`, '']} />
          <Bar dataKey="v" radius={[0, 5, 5, 0]}>
            {MINI_BAR.map((_, i) => <Cell key={i} fill={COUNTRY_COLORS[i]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    ),
  },
  {
    title: '🍩 Powertrain Donut',
    desc: 'Donut chart showing powertrain distribution globally',
    chart: (
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={MINI_PIE} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
            {MINI_PIE.map((_, i) => <Cell key={i} fill={[COLORS.BEV, COLORS.PHEV, COLORS.FCEV][i]} />)}
          </Pie>
          <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v}%`, '']} />
          <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
        </PieChart>
      </ResponsiveContainer>
    ),
  },
  {
    title: '📉 Stacked Area Chart',
    desc: 'Filled area chart comparing BEV vs PHEV cumulative sales',
    chart: (
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={MINI_AREA}>
          <defs>
            <linearGradient id="gBEV" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={COLORS.BEV} stopOpacity={0.35}/><stop offset="95%" stopColor={COLORS.BEV} stopOpacity={0.01}/>
            </linearGradient>
            <linearGradient id="gPHEV" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={COLORS.PHEV} stopOpacity={0.35}/><stop offset="95%" stopColor={COLORS.PHEV} stopOpacity={0.01}/>
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(0,200,255,0.06)" />
          <XAxis dataKey="year" tick={{ fontSize: 10, fill: 'var(--text3)' }} />
          <YAxis tick={{ fontSize: 10, fill: 'var(--text3)' }} tickFormatter={v => `${v}M`} />
          <Tooltip {...TOOLTIP_STYLE} />
          <Area type="monotone" dataKey="BEV" stroke={COLORS.BEV} strokeWidth={2} fill="url(#gBEV)" />
          <Area type="monotone" dataKey="PHEV" stroke={COLORS.PHEV} strokeWidth={2} fill="url(#gPHEV)" />
        </AreaChart>
      </ResponsiveContainer>
    ),
  },
  {
    title: '🏆 Market Share Leaders',
    desc: 'Top 5 countries ranked by EV market share in 2024',
    chart: (
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={[{c:'Norway',v:92},{c:'Sweden',v:58},{c:'Denmark',v:56},{c:'Finland',v:50},{c:'China',v:48}]} layout="vertical">
          <CartesianGrid stroke="rgba(0,200,255,0.06)" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 10, fill: 'var(--text3)' }} tickFormatter={v => `${v}%`} domain={[0,100]} />
          <YAxis dataKey="c" type="category" tick={{ fontSize: 10, fill: 'var(--text2)' }} width={65} />
          <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v}%`, 'Market Share']} />
          <Bar dataKey="v" radius={[0, 5, 5, 0]}>
            {[0,1,2,3,4].map(i => <Cell key={i} fill={COUNTRY_COLORS[i]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    ),
  },
  {
    title: '📦 Battery Demand',
    desc: 'GWh of battery demand driven by EV sales globally',
    chart: (
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={[{y:2015,v:30},{y:2017,v:115},{y:2019,v:290},{y:2021,v:680},{y:2023,v:1340},{y:2024,v:1700}]}>
          <defs>
            <linearGradient id="gBatt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FFB800" stopOpacity={0.4}/><stop offset="95%" stopColor="#FFB800" stopOpacity={0.01}/>
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(0,200,255,0.06)" />
          <XAxis dataKey="y" tick={{ fontSize: 10, fill: 'var(--text3)' }} />
          <YAxis tick={{ fontSize: 10, fill: 'var(--text3)' }} tickFormatter={v => `${v}`} />
          <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v} GWh`, '']} />
          <Area type="monotone" dataKey="v" stroke="#FFB800" strokeWidth={2} fill="url(#gBatt)" dot={{ r: 3 }} />
        </AreaChart>
      </ResponsiveContainer>
    ),
  },
];

export function GalleryPage({ onNavigate }: GalleryProps) {
  return (
    <section style={{ maxWidth: 1400, margin: '0 auto', padding: '3rem 2rem', position: 'relative', zIndex: 1 }}>
      <SectionHeader tag="Visualization Gallery" title="Chart Library" desc="All chart types in this dataset explorer. Click any card to open full interactive version." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {GALLERY_ITEMS.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0,200,255,0.12)', borderColor: 'var(--border2)' }}
            onClick={() => onNavigate(i < 4 ? 'dashboard' : 'insights')}
            style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius)', padding: '1.5rem',
              backdropFilter: 'blur(12px)', cursor: 'pointer',
            }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>{item.title}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginBottom: '1rem' }}>{item.desc}</div>
            {item.chart}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// ABOUT PAGE
// ─────────────────────────────────────────────

export function AboutPage() {
  const COLUMNS = [
    { col: 'region_country', type: 'String', desc: 'Country or aggregate region name' },
    { col: 'category', type: 'String', desc: 'Historical or Projection-STEPS' },
    { col: 'parameter', type: 'String', desc: 'Metric type (EV sales, stock, share…)' },
    { col: 'mode', type: 'String', desc: 'Vehicle type (Cars, Buses, Trucks…)' },
    { col: 'powertrain', type: 'String', desc: 'BEV, PHEV, FCEV, EV' },
    { col: 'year', type: 'Integer', desc: 'Data year (2010–2024 / 2030 projection)' },
    { col: 'unit', type: 'String', desc: 'Unit of measurement for value' },
    { col: 'value', type: 'Float', desc: 'Numeric measurement' },
  ];

  const TECH = ['React 18 + TypeScript', 'Recharts', 'Framer Motion', 'Lucide React', 'CSS Variables', 'Dark/Light Mode', 'CSV Export', 'Responsive Design', 'IEA EV Dataset 2025'];

  return (
    <section style={{ maxWidth: 1400, margin: '0 auto', padding: '3rem 2rem', position: 'relative', zIndex: 1 }}>
      <SectionHeader tag="About the Dataset" title="EVDataExplorer 2025" desc="Source: International Energy Agency (IEA) Global EV Data Explorer · Academic / University Use" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}
        >
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1rem' }}>Dataset Overview</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr>
                {['Property', 'Value'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text3)', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Total Records', '16,436'], ['Historical Records', '14,616'],
                ['Projection Records', '1,820'], ['Year Range', '2010–2024 (hist) · 2030 (proj)'],
                ['Countries', '63 unique regions'], ['Parameters', '9 types'],
                ['Powertrains', 'BEV, PHEV, FCEV, EV'], ['Source', 'IEA EV Outlook 2025'],
              ].map(([p, v], i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '9px 12px', fontWeight: 600, color: 'var(--accent)', fontFamily: 'var(--font-display)', fontSize: '0.82rem' }}>{p}</td>
                  <td style={{ padding: '9px 12px', color: 'var(--text2)' }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Schema */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}
        >
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1rem' }}>Column Schema</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr>
                {['Column', 'Type', 'Description'].map(h => (
                  <th key={h} style={{ padding: '8px 10px', textAlign: 'left', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text3)', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COLUMNS.map((c, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '8px 10px', fontWeight: 600, color: 'var(--accent)', fontFamily: 'var(--font-display)', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>{c.col}</td>
                  <td style={{ padding: '8px 10px', color: 'var(--text3)', fontSize: '0.75rem' }}>{c.type}</td>
                  <td style={{ padding: '8px 10px', color: 'var(--text2)', fontSize: '0.78rem' }}>{c.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>

      {/* Tech stack */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}
      >
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1rem' }}>Tech Stack</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {TECH.map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
              style={{
                padding: '6px 14px', borderRadius: 8, fontSize: '0.82rem',
                background: `${['rgba(0,200,255','rgba(123,47,255','rgba(0,255,136','rgba(255,184,0','rgba(255,45,122'][i%5]},0.1)`,
                border: `1px solid ${['rgba(0,200,255','rgba(123,47,255','rgba(0,255,136','rgba(255,184,0','rgba(255,45,122'][i%5]},0.25)`,
                color: ['var(--accent)','var(--accent3)','var(--green)','var(--amber)','var(--pink)'][i%5],
              }}
            >
              {t}
            </motion.span>
          ))}
        </div>
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--bg2)', borderRadius: 10, fontSize: '0.82rem', color: 'var(--text3)', lineHeight: 1.7 }}>
          <strong style={{ color: 'var(--text2)' }}>Course:</strong> Data Visualization · University Project<br />
          <strong style={{ color: 'var(--text2)' }}>Data:</strong> International Energy Agency (IEA) Global EV Data Explorer 2025<br />
          <strong style={{ color: 'var(--text2)' }}>Records:</strong> 14,616 historical rows × 7 columns — parsed and processed client-side in React<br />
          <strong style={{ color: 'var(--text2)' }}>Architecture:</strong> Single Page Application · No server required · All data embedded in bundle
        </div>
      </motion.div>
    </section>
  );
}
