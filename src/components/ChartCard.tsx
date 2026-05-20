import React from 'react';
import { motion } from 'framer-motion';

interface ChartCardProps {
  id: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  controls?: React.ReactNode;
  style?: React.CSSProperties;
  fullWidth?: boolean;
}

export function ChartCard({ id, title, subtitle, children, controls, style, fullWidth }: ChartCardProps) {
  return (
    <motion.section
      id={`chart-${id}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [.4,0,.2,1] }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '1.5rem',
        backdropFilter: 'blur(14px)',
        gridColumn: fullWidth ? '1 / -1' : undefined,
        ...style,
      }}
    >
      {/* Header */}
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:'1.25rem', flexWrap:'wrap', gap:8 }}>
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span style={{
              width:24, height:24, borderRadius:6, background:'linear-gradient(135deg,var(--accent),var(--accent3))',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'0.65rem', fontWeight:800, color:'#fff', flexShrink:0,
            }}>
              {id}
            </span>
            <h2 style={{
              fontFamily:'var(--font-d)', fontWeight:700, fontSize:'0.95rem',
              letterSpacing:'-0.01em', color:'var(--text)',
            }}>
              {title}
            </h2>
          </div>
          {subtitle && (
            <p style={{ fontSize:'0.76rem', color:'var(--text3)', marginTop:4, paddingLeft:32 }}>
              {subtitle}
            </p>
          )}
        </div>
        {controls && (
          <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
            {controls}
          </div>
        )}
      </div>

      {/* Chart body */}
      {children}
    </motion.section>
  );
}

/* Small select pill used inside chart controls */
export function ControlSelect({
  label, value, options, onChange
}: { label?: string; value: string; options: {value:string;label:string}[]; onChange:(v:string)=>void }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:6 }}>
      {label && <span style={{ fontSize:'0.72rem', color:'var(--text3)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.07em' }}>{label}</span>}
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          padding:'5px 24px 5px 10px', borderRadius:8,
          background:'var(--bg3)', border:'1px solid var(--border)',
          color:'var(--text)', fontSize:'0.8rem', cursor:'pointer', outline:'none',
          backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Cpath fill='%234A6A8A' d='M5 7L0 2h10z'/%3E%3C/svg%3E")`,
          backgroundRepeat:'no-repeat', backgroundPosition:'right 7px center',
          appearance:'none',
        }}
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

/* Small toggle pill */
export function TogglePill({ label, active, onClick }: { label:string; active:boolean; onClick:()=>void }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding:'4px 12px', borderRadius:100, fontSize:'0.75rem', fontWeight:600,
        background: active ? 'rgba(0,200,255,0.18)' : 'var(--surface2)',
        border: active ? '1px solid rgba(0,200,255,0.35)' : '1px solid var(--border)',
        color: active ? 'var(--accent)' : 'var(--text3)',
        cursor:'pointer', transition:'all 0.2s',
      }}
    >
      {label}
    </button>
  );
}
