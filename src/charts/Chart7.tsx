import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChartCard, ControlSelect } from '../components/ChartCard';
import { Chart7Row } from '../types/evVizTypes';

interface Props { data: Chart7Row[]; }

const YEARS = Array.from({length:15},(_,i)=>String(2010+i));

// Color scale: 0→100%
function shareToColor(v: number | null): string {
  if (v === null || v === 0) return '#0A1628';
  if (v < 1)  return '#0D2040';
  if (v < 3)  return '#0A3366';
  if (v < 7)  return '#005599';
  if (v < 15) return '#0077CC';
  if (v < 30) return '#00AAFF';
  if (v < 50) return '#00FF88';
  if (v < 70) return '#FFB800';
  return '#FF2D7A';
}

function shareToTextColor(v: number | null): string {
  if (v === null || v < 15) return 'rgba(255,255,255,0.55)';
  return '#000';
}

const SCALE_STOPS = [
  {label:'0', color:'#0A1628'},
  {label:'1%', color:'#0D2040'},
  {label:'3%', color:'#0A3366'},
  {label:'7%', color:'#005599'},
  {label:'15%', color:'#0077CC'},
  {label:'30%', color:'#00AAFF'},
  {label:'50%', color:'#00FF88'},
  {label:'70%', color:'#FFB800'},
  {label:'100%', color:'#FF2D7A'},
];

export function Chart7({ data }: Props) {
  const [sortBy, setSortBy]   = useState<'2024'|'alpha'|'growth'>('2024');
  const [filter, setFilter]   = useState<'all'|'top15'|'bottom15'>('all');
  const [tooltip, setTooltip] = useState<{x:number;y:number;country:string;year:string;val:number|null}|null>(null);

  const sorted = useMemo(() => {
    let rows = [...data];
    if (filter === 'top15')    rows = rows.slice(0, 15);
    if (filter === 'bottom15') rows = rows.sort((a,b)=>(Number(a['2024']||0)-Number(b['2024']||0))).slice(0,15);
    if (sortBy === '2024')     return rows.sort((a,b) => Number(b['2024']||0) - Number(a['2024']||0));
    if (sortBy === 'alpha')    return rows.sort((a,b) => String(a.country).localeCompare(String(b.country)));
    if (sortBy === 'growth') {
      return rows.sort((a,b) => {
        const gA = Number(a['2024']||0) - Number(a['2020']||0);
        const gB = Number(b['2024']||0) - Number(b['2020']||0);
        return gB - gA;
      });
    }
    return rows;
  }, [data, sortBy, filter]);

  const cellW = 44;
  const cellH = 28;
  const labelW = 110;
  const totalW = labelW + YEARS.length * cellW + 4;

  return (
    <ChartCard
      id={7}
      title="Heatmap: Countries × Years"
      subtitle="EV sales share (%) · Color intensity = adoption level · Hover cells for exact values"
      controls={
        <>
          <ControlSelect label="Sort" value={sortBy} options={[{value:'2024',label:'2024 Share'},{value:'alpha',label:'A–Z'},{value:'growth',label:'2020→2024 Growth'}]} onChange={v=>setSortBy(v as any)} />
          <ControlSelect label="Show" value={filter} options={[{value:'all',label:'All Countries'},{value:'top15',label:'Top 15'},{value:'bottom15',label:'Bottom 15'}]} onChange={v=>setFilter(v as any)} />
        </>
      }
      fullWidth
    >
      <div style={{ overflowX:'auto', position:'relative' }} onMouseLeave={() => setTooltip(null)}>
        <div style={{ minWidth: totalW, position:'relative' }}>
          {/* Column headers (years) */}
          <div style={{ display:'flex', paddingLeft:labelW, marginBottom:4 }}>
            {YEARS.map(y => (
              <div key={y} style={{ width:cellW, textAlign:'center', fontSize:'0.68rem', color:'var(--text3)', fontWeight:600, flexShrink:0 }}>
                {y.slice(2)}
              </div>
            ))}
          </div>

          {/* Rows */}
          {sorted.map((row, ri) => (
            <motion.div
              key={row.country}
              initial={{ opacity:0, x:-10 }}
              animate={{ opacity:1, x:0 }}
              transition={{ delay: ri * 0.02, duration:0.3 }}
              style={{ display:'flex', alignItems:'center', marginBottom:3 }}
            >
              {/* Country label */}
              <div style={{ width:labelW, fontSize:'0.78rem', fontWeight:600, color:'var(--text2)', paddingRight:8, textAlign:'right', flexShrink:0, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                {row.country}
              </div>
              {/* Cells */}
              {YEARS.map(y => {
                const v = row[y] !== undefined ? Number(row[y]) : null;
                const isZero = v === 0 || v === null;
                return (
                  <div
                    key={y}
                    style={{
                      width:cellW - 2, height:cellH,
                      background: shareToColor(v),
                      borderRadius:4, marginRight:2,
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontSize:'0.62rem', fontWeight:700,
                      color: shareToTextColor(v),
                      cursor:'pointer',
                      transition:'transform 0.15s, box-shadow 0.15s',
                      flexShrink:0,
                    }}
                    onMouseEnter={e => setTooltip({ x:e.clientX, y:e.clientY, country:String(row.country), year:y, val:isZero?null:v })}
                    onMouseMove={e => setTooltip(t => t ? {...t,x:e.clientX,y:e.clientY} : null)}
                  >
                    {!isZero && v !== null && v >= 3 ? `${v}%` : ''}
                  </div>
                );
              })}
            </motion.div>
          ))}

          {/* Color scale legend */}
          <div style={{ display:'flex', gap:2, marginTop:12, paddingLeft:labelW, flexWrap:'wrap' }}>
            {SCALE_STOPS.map(s => (
              <div key={s.label} style={{ display:'flex', alignItems:'center', gap:4 }}>
                <div style={{ width:24, height:14, borderRadius:3, background:s.color }} />
                <span style={{ fontSize:'0.65rem', color:'var(--text3)', marginRight:4 }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating tooltip */}
      {tooltip && (
        <div style={{
          position:'fixed', left:tooltip.x+14, top:tooltip.y-14,
          background:'var(--bg2)', border:'1px solid var(--border2)',
          borderRadius:10, padding:'8px 12px', zIndex:9999,
          pointerEvents:'none', fontSize:'0.8rem',
          boxShadow:'0 8px 32px rgba(0,0,0,.4)',
        }}>
          <strong style={{ fontFamily:'var(--font-d)', color:'var(--text)' }}>{tooltip.country}</strong>
          <span style={{ color:'var(--text3)', marginLeft:8 }}>in {tooltip.year}</span>
          <div style={{ marginTop:4, color: tooltip.val ? 'var(--accent)' : 'var(--text3)', fontWeight:700, fontSize:'1rem' }}>
            {tooltip.val !== null ? `${tooltip.val}%` : 'No data'}
          </div>
        </div>
      )}
    </ChartCard>
  );
}
