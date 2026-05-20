import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

export function Card({ children, style, className, onClick, hover = true }: CardProps) {
  return (
    <motion.div
      onClick={onClick}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '1.5rem',
        backdropFilter: 'blur(12px)',
        transition: 'border-color var(--transition)',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
      className={className}
      whileHover={hover ? {
        borderColor: 'var(--border2)',
        boxShadow: '0 0 30px rgba(0,200,255,0.12)',
        y: -2,
      } : undefined}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  actions?: React.ReactNode;
}

export function CardHeader({ title, subtitle, badge, actions }: CardHeaderProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', letterSpacing: '-0.01em' }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginTop: 2 }}>{subtitle}</div>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {badge && (
          <span style={{
            padding: '3px 10px', borderRadius: 6, fontSize: '0.72rem', fontWeight: 600,
            background: 'rgba(0,200,255,0.1)', color: 'var(--accent)', border: '1px solid rgba(0,200,255,0.2)',
          }}>
            {badge}
          </span>
        )}
        {actions}
      </div>
    </div>
  );
}
