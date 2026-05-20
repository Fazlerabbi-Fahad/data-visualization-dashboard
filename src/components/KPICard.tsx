import React from 'react';
import { motion } from 'framer-motion';

interface KPICardProps {
  icon: string;
  value: string;
  label: string;
  change: string;
  changeType: 'up' | 'down';
  accentColor: string;
  delay?: number;
}

export function KPICard({ icon, value, label, change, changeType, accentColor, delay = 0 }: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -4, boxShadow: `0 20px 60px rgba(0,0,0,0.3), 0 0 30px ${accentColor}22` }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '1.5rem',
        position: 'relative',
        overflow: 'hidden',
        backdropFilter: 'blur(12px)',
        cursor: 'default',
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
      }} />
      <div style={{ width: 42, height: 42, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, background: `${accentColor}18`, marginBottom: 12 }}>
        {icon}
      </div>
      <div style={{ fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: '1.75rem', letterSpacing: '-0.03em' }}>
        {value}
      </div>
      <div style={{ fontSize: '0.8rem', color: 'var(--text2)', marginTop: 4 }}>{label}</div>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        fontSize: '0.75rem', fontWeight: 600, marginTop: 8,
        padding: '2px 8px', borderRadius: 6,
        background: changeType === 'up' ? 'rgba(0,255,136,0.1)' : 'rgba(255,68,102,0.1)',
        color: changeType === 'up' ? 'var(--green)' : 'var(--red)',
      }}>
        {changeType === 'up' ? '▲' : '▼'} {change}
      </div>
    </motion.div>
  );
}
