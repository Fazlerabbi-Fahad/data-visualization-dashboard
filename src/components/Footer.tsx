import React from 'react';

export function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '2rem',
      textAlign: 'center',
      color: 'var(--text3)',
      fontSize: '0.8rem',
      position: 'relative',
      zIndex: 1,
    }}>
      <p>
        EV Data Explorer 2025 · Built for University Data Visualization Course ·{' '}
        <a
          href="https://www.iea.org/data-and-statistics/data-tools/global-ev-data-explorer"
          target="_blank"
          rel="noreferrer"
          style={{ color: 'var(--accent)', textDecoration: 'none' }}
        >
          IEA Global EV Data Explorer
        </a>
      </p>
    </footer>
  );
}
