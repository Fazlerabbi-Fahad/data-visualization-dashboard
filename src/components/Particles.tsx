import React, { useEffect, useRef } from 'react';

export function Particles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.innerHTML = '';

    for (let i = 0; i < 40; i++) {
      const p = document.createElement('div');
      p.style.cssText = `
        position: absolute;
        width: ${1 + Math.random() * 2}px;
        height: ${1 + Math.random() * 2}px;
        background: var(--accent);
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        opacity: 0;
        animation: float-up ${8 + Math.random() * 15}s linear infinite;
        animation-delay: ${Math.random() * 10}s;
      `;
      container.appendChild(p);
    }
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        style={{
          position: 'fixed', inset: 0,
          pointerEvents: 'none', zIndex: 0, overflow: 'hidden',
        }}
      />
      <style>{`
        @keyframes float-up {
          0% { opacity: 0; transform: translateY(100vh) scale(1); }
          10% { opacity: 0.5; }
          90% { opacity: 0.15; }
          100% { opacity: 0; transform: translateY(-10vh) scale(0.3); }
        }
      `}</style>
    </>
  );
}

export function GridBackground() {
  return (
    <div style={{
      position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
      backgroundImage: `
        linear-gradient(rgba(0,200,255,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,200,255,0.03) 1px, transparent 1px)
      `,
      backgroundSize: '60px 60px',
    }} />
  );
}
