import React, { useState, useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { ChartCard, ControlSelect, TogglePill } from '../components/ChartCard';
import { Chart1Country } from '../types/evVizTypes';
import { getCountryColor } from '../utils/colors';

interface Props { data: Record<string, Chart1Country>; }

const YEARS = Array.from({length:15},(_,i)=>String(2010+i));

// Preset country groups
const GROUPS: Record<string, string[]> = {
  'Top 10 2024':  ['Norway','Sweden','Denmark','Finland','China','Netherlands','Belgium','Iceland','Switzerland','USA'],
  'EU Leaders':   ['Norway','Sweden','Denmark','Netherlands','Belgium','Germany','France','Austria'],
  'Asia Pacific': ['China','Japan','Korea','Australia','New Zealand','India'],
  'Americas':     ['USA','Canada','Brazil','Chile','Mexico'],
};

const TT = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip" style={{ minWidth:160 }}>
      <div style={{ fontFamily:'var(--font-d)', fontWeight:700, marginBottom:6, color:'var(--text)' }}>{label}</div>
      {[...payload].sort((a,b)=>b.value-a.value).slice(0,10).map((p:any) => (
        <div key={p.name} style={{ display:'flex', justifyContent:'space-between', gap:16, fontSize:'0.8rem', marginBottom:2 }}>
          <span style={{ color:p.color }}>{p.name}</span>
          <span style={{ color:'var(--text)', fontWeight:600 }}>{p.value?.toFixed(1)}%</span>
        </div>
      ))}
    </div>
  );
};

export function Chart1({ data }: Props) {
  const [group, setGroup] = useState('Top 10 2024');
  const [showGrid, setShowGrid] = useState(true);
  const [logScale, setLogScale] = useState(false);
  const [highlightedLine, setHighlightedLine] = useState<string|null>(null);

  const countries = GROUPS[group] ?? GROUPS['Top 10 2024'];

  const chartData = useMemo(() => {
    return YEARS.map(yr => {
      const row: Record<string,any> = { year: yr };
      countries.forEach(c => {
        const v = data[c]?.data?.[yr];
        row[c] = v != null ? v : null;
      });
      return row;
    });
  }, [data, countries]);

  return (
    <ChartCard
      id={1}
      title="Multi-line Time Series: EV Sales Share by Country"
      subtitle="% of new car sales that are electric · 2010–2024 · Hover for values · Click legend to isolate"
      controls={
        <>
          <ControlSelect
            label="Group"
            value={group}
            options={Object.keys(GROUPS).map(g=>({value:g,label:g}))}
            onChange={setGroup}
          />
          <TogglePill label="Grid" active={showGrid} onClick={()=>setShowGrid(v=>!v)} />
          <TogglePill label="Log" active={logScale} onClick={()=>setLogScale(v=>!v)} />
        </>
      }
    >
      <ResponsiveContainer width="100%" height={380}>
        <LineChart data={chartData} margin={{top:10,right:20,left:0,bottom:10}}>
          {showGrid && <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" />}
          <XAxis dataKey="year" tick={{fontSize:11,fill:'var(--text3)'}} tickLine={false} />
          <YAxis
            scale={logScale ? 'log' : 'linear'}
            domain={logScale ? [0.01,'auto'] : [0,'auto']}
            tickFormatter={v=>`${v}%`}
            tick={{fontSize:11,fill:'var(--text3)'}}
            tickLine={false}
            allowDataOverflow
          />
          <Tooltip content={<TT />} />
          <Legend
            wrapperStyle={{fontSize:'0.78rem', paddingTop:8}}
            onClick={e => setHighlightedLine(prev => prev===e.value ? null : (e.value ?? null))}
          />
          {countries.map((c,i) => (
            <Line
              key={c}
              type="monotone"
              dataKey={c}
              stroke={getCountryColor(c, i)}
              strokeWidth={highlightedLine===null ? 2 : highlightedLine===c ? 3 : 0.4}
              dot={false}
              activeDot={{r:5,strokeWidth:0}}
              connectNulls
              opacity={highlightedLine && highlightedLine!==c ? 0.25 : 1}
            />
          ))}
          <ReferenceLine y={50} stroke="rgba(0,200,255,0.2)" strokeDasharray="4 4" label={{value:'50% threshold',fill:'var(--text3)',fontSize:10}} />
        </LineChart>
      </ResponsiveContainer>
      <p style={{fontSize:'0.72rem',color:'var(--text3)',marginTop:8,textAlign:'center'}}>
        Click a country in the legend to isolate its line · Toggle Log scale for early-year detail
      </p>
    </ChartCard>
  );
}
