import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { ChartCard } from '../components/ChartCard';
import { Chart6Entry } from '../types/evVizTypes';
import { getCountryColor } from '../utils/colors';

interface Props { data: Record<string, Chart6Entry[]>; }

const YEARS = Array.from({length:15},(_,i)=>String(2010+i));
const BAR_HEIGHT = 38;
const BAR_GAP = 6;

export function Chart6({ data }: Props) {
  const [yearIdx, setYearIdx] = useState(14); // default 2024
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(900);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const topN = 10;

  const currentYear = YEARS[yearIdx];
  const entries = useMemo(() => {
    const raw = (data[currentYear] || [])
      .filter(d => d.value > 0)
      .sort((a,b) => b.value - a.value)
      .slice(0, topN);
    return raw;
  }, [data, currentYear]);

  const maxVal = entries[0]?.value || 1;

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setYearIdx(i => {
          if (i >= YEARS.length - 1) { setPlaying(false); return i; }
          return i + 1;
        });
      }, speed);
    }
    return () => clearInterval(intervalRef.current);
  }, [playing, speed]);

  const prev = () => setYearIdx(i => Math.max(0, i-1));
  const next = () => setYearIdx(i => Math.min(YEARS.length-1, i+1));
  const reset = () => { setYearIdx(0); setPlaying(false); };

  const btnStyle = (active?: boolean): React.CSSProperties => ({
    width:34, height:34, borderRadius:8,
    display:'flex', alignItems:'center', justifyContent:'center',
    background: active ? 'rgba(0,200,255,0.2)' : 'var(--surface2)',
    border: `1px solid ${active ? 'rgba(0,200,255,0.35)' : 'var(--border)'}`,
    color: active ? 'var(--accent)' : 'var(--text2)',
    cursor:'pointer', transition:'all 0.2s',
  });

  return (
    <ChartCard
      id={6}
      title="Bar Chart Race: Top 10 EV Markets Each Year"
      subtitle="EV sales volume (thousands) · Animated · 2010–2024"
      controls={
        <div style={{ display:'flex', alignItems:'center', gap:6, flexWrap:'wrap' }}>
          <span style={{ fontSize:'0.72rem', color:'var(--text3)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.07em' }}>Speed</span>
          <select value={speed} onChange={e=>setSpeed(Number(e.target.value))}
            style={{ padding:'4px 8px', borderRadius:7, background:'var(--bg3)', border:'1px solid var(--border)', color:'var(--text)', fontSize:'0.78rem', cursor:'pointer', outline:'none' }}>
            <option value={1500}>Slow</option>
            <option value={900}>Normal</option>
            <option value={500}>Fast</option>
            <option value={200}>Turbo</option>
          </select>
        </div>
      }
    >
      {/* Playback controls */}
      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:'1.25rem', flexWrap:'wrap' }}>
        <button style={btnStyle()} onClick={reset}><SkipBack size={14}/></button>
        <button style={btnStyle()} onClick={prev}><SkipBack size={14}/></button>
        <button
          onClick={() => setPlaying(p => !p)}
          style={{ ...btnStyle(playing), minWidth:80, gap:6, fontFamily:'var(--font-b)', fontSize:'0.82rem', fontWeight:600 }}
        >
          {playing ? <><Pause size={14}/> Pause</> : <><Play size={14}/> Play</>}
        </button>
        <button style={btnStyle()} onClick={next}><SkipForward size={14}/></button>

        {/* Year display */}
        <motion.div
          key={currentYear}
          initial={{ opacity:0, scale:0.85 }} animate={{ opacity:1, scale:1 }}
          style={{ marginLeft:'auto', fontFamily:'var(--font-d)', fontWeight:800, fontSize:'2rem', color:'var(--accent)', letterSpacing:'-0.03em', minWidth:70 }}
        >
          {currentYear}
        </motion.div>
      </div>

      {/* Timeline scrubber */}
      <div style={{ marginBottom:'1.25rem' }}>
        <input
          type="range" min={0} max={YEARS.length-1} value={yearIdx}
          onChange={e=>{ setYearIdx(Number(e.target.value)); setPlaying(false); }}
          style={{ width:'100%', background:`linear-gradient(90deg,var(--accent) ${(yearIdx/(YEARS.length-1))*100}%,var(--bg3) ${(yearIdx/(YEARS.length-1))*100}%)` }}
        />
        <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.68rem', color:'var(--text3)', marginTop:4 }}>
          {YEARS.filter((_,i)=>i%2===0).map(y=><span key={y}>{y}</span>)}
        </div>
      </div>

      {/* Bars */}
      <div style={{ position:'relative', minHeight: (BAR_HEIGHT + BAR_GAP) * topN }}>
        <AnimatePresence>
          {entries.map((entry, rank) => {
            const color = getCountryColor(entry.country, rank);
            const pct = (entry.value / maxVal) * 100;
            return (
              <motion.div
                key={entry.country}
                layout
                initial={{ opacity:0, x:-40 }}
                animate={{ opacity:1, x:0, y: rank * (BAR_HEIGHT + BAR_GAP) }}
                exit={{ opacity:0, x:40 }}
                transition={{ type:'spring', stiffness:120, damping:20, layout:{ type:'spring', stiffness:120, damping:20 } }}
                style={{ position:'absolute', left:0, right:0, top:0, height:BAR_HEIGHT }}
              >
                <div style={{ display:'flex', alignItems:'center', gap:10, height:'100%' }}>
                  {/* Rank */}
                  <div style={{ width:22, textAlign:'right', fontSize:'0.72rem', color:'var(--text3)', fontFamily:'var(--font-d)', fontWeight:700, flexShrink:0 }}>
                    {rank+1}
                  </div>
                  {/* Country label */}
                  <div style={{ width:110, textAlign:'right', fontSize:'0.82rem', fontWeight:600, color:'var(--text2)', flexShrink:0, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                    {entry.country}
                  </div>
                  {/* Bar */}
                  <div style={{ flex:1, position:'relative', height:BAR_HEIGHT-8, borderRadius:6, background:'var(--bg3)', overflow:'hidden' }}>
                    <motion.div
                      animate={{ width:`${pct}%` }}
                      transition={{ duration:0.6, ease:[.4,0,.2,1] }}
                      style={{
                        height:'100%', borderRadius:6, minWidth:4,
                        background:`linear-gradient(90deg,${color}AA,${color})`,
                        boxShadow:`0 0 12px ${color}44`,
                        display:'flex', alignItems:'center', justifyContent:'flex-end', paddingRight:8,
                      }}
                    >
                      {pct > 25 && (
                        <span style={{ fontSize:'0.75rem', fontWeight:700, color:'rgba(255,255,255,0.9)', whiteSpace:'nowrap' }}>
                          {entry.value.toLocaleString()}K
                        </span>
                      )}
                    </motion.div>
                  </div>
                  {/* Value outside bar */}
                  {pct <= 25 && (
                    <div style={{ fontSize:'0.75rem', color:'var(--text2)', fontWeight:600, flexShrink:0, width:64 }}>
                      {entry.value.toLocaleString()}K
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {entries.length === 0 && (
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:200, color:'var(--text3)', fontSize:'0.85rem' }}>
            No data for {currentYear}
          </div>
        )}
      </div>
    </ChartCard>
  );
}
