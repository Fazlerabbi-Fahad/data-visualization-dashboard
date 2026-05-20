import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  tag: string;
  title: string;
  desc?: string;
  delay?: number;
}

export function SectionHeader({ tag, title, desc, delay = 0 }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      style={{ marginBottom: '2rem' }}
    >
      <div style={{
        fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em',
        textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 8,
      }}>
        {tag}
      </div>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontWeight: 700,
        fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', letterSpacing: '-0.02em',
      }}>
        {title}
      </h2>
      {desc && (
        <p style={{ color: 'var(--text2)', marginTop: 8, fontSize: '0.95rem', lineHeight: 1.65, maxWidth: 600 }}>
          {desc}
        </p>
      )}
    </motion.div>
  );
}
