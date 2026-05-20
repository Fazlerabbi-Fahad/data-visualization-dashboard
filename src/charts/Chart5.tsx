import React, { useState } from 'react';
import {
  AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { ChartCard, TogglePill } from '../components/ChartCard';
import { Chart5Year } from '../types/evVizTypes';

interface Props { data: Record<string, Chart5Year>; }

const TT = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const ev  = payload.find((p:any) => p.dataKey === 'ev');
  const ice = payload.find((p:any) => p.dataKey === 'ice');
  const total = (ev?.value||0) + (ice?.value||0);
  const sharePct = total > 0 ? ((ev?.value||0)/total*100).toFixed(1) : '0';
  return (
    <div className="custom-tooltip">
      <div style={{ fontFamily:'var(--font-d)', fontWeight:700, marginBottom:6 }}>{label}</div>
      <div style={{ fontSize:'0.8rem', display:'grid', gridTemplateColumns:'auto auto', gap:'2px 16px' }}>
        <span style={{ color:'#00C8FF' }}>⚡ EV Sales</span>
        <span style={{ fontWeight:700, color:'var(--text)' }}>{ev?.value?.toFixed(2)}M</span>
        <span style={{ color:'#FF4466' }}>🛢 ICE Sales</span>
        <span style={{ fontWeight:700, color:'var(--text)' }}>{ice?.value?.toFixed(2)}M</span>
        <span style={{ color:'var(--text3)' }}>Total Market</span>
        <span style={{ color:'var(--amber)', fontWeight:600 }}>{total.toFixed(2)}M</span>
        <span style={{ color:'var(--text3)' }}>EV Share</span>
        <span style={{ color:'var(--green)', fontWeight:700 }}>{sharePct}%</span>
      </div>
    </div>
  );
};

export function Chart5({ data }: Props) {
  const [view, setView] = useState<'stacked'|'share'|'line'>('stacked');
  const [show100, setShow100] = useState(false);

  const chartData = Object.entries(data)
    .sort((a,b)=>Number(a[0])-Number(b[0]))
    .map(([yr, v]) => ({
      year: yr,
      ev: v.ev,
      ice: v.ice,
      total: v.total,
      evShare: v.total > 0 ? +(v.ev/v.total*100).toFixed(2) : 0,
    }));

  return (
    <ChartCard
      id={5}
      title="Stacked Area: Global EV vs ICE Car Sales"
      subtitle="Estimated global new car sales in millions · 2010–2024 · Derived from country-level data"
      controls={
        <>
          <TogglePill label="Stacked" active={view==='stacked'} onClick={()=>setView('stacked')} />
          <TogglePill label="Share %" active={view==='share'}   onClick={()=>setView('share')} />
          <TogglePill label="Lines"   active={view==='line'}    onClick={()=>setView('line')} />
          {view==='stacked' && <TogglePill label="100%" active={show100} onClick={()=>setShow100(v=>!v)} />}
        </>
      }
    >
      {view === 'share' ? (
        <ResponsiveContainer width="100%" height={360}>
          <AreaChart data={chartData} margin={{top:10,right:20,left:0,bottom:10}}>
            <defs>
              <linearGradient id="evShareGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#00C8FF" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#00C8FF" stopOpacity={0.02}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3"/>
            <XAxis dataKey="year" tick={{fontSize:11,fill:'var(--text3)'}} tickLine={false}/>
            <YAxis tickFormatter={v=>`${v}%`} tick={{fontSize:11,fill:'var(--text3)'}} tickLine={false}/>
            <Tooltip contentStyle={{background:'var(--bg2)',border:'1px solid var(--border2)',borderRadius:10,fontSize:'0.8rem'}} formatter={(v:any)=>[`${Number(v).toFixed(1)}%`,'EV Market Share']}/>
            <Area type="monotone" dataKey="evShare" name="EV Market Share %" stroke="#00C8FF" strokeWidth={2.5} fill="url(#evShareGrad)" dot={{r:3}} activeDot={{r:6}}/>
            <ReferenceLine y={50} stroke="rgba(255,184,0,0.4)" strokeDasharray="4 4" label={{value:'50% tipping point',fill:'var(--amber)',fontSize:10,position:'right'}}/>
          </AreaChart>
        </ResponsiveContainer>
      ) : view === 'line' ? (
        <ResponsiveContainer width="100%" height={360}>
          <LineChart data={chartData} margin={{top:10,right:20,left:0,bottom:10}}>
            <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3"/>
            <XAxis dataKey="year" tick={{fontSize:11,fill:'var(--text3)'}} tickLine={false}/>
            <YAxis tickFormatter={v=>`${v}M`} tick={{fontSize:11,fill:'var(--text3)'}} tickLine={false}/>
            <Tooltip content={<TT/>}/>
            <Legend wrapperStyle={{fontSize:'0.78rem'}}/>
            <Line type="monotone" dataKey="ev"    name="EV Sales"    stroke="#00C8FF" strokeWidth={2.5} dot={{r:3}} activeDot={{r:6}}/>
            <Line type="monotone" dataKey="ice"   name="ICE Sales"   stroke="#FF4466" strokeWidth={2.5} dot={{r:3}} activeDot={{r:6}}/>
            <Line type="monotone" dataKey="total" name="Total Market" stroke="#FFB800" strokeWidth={2} strokeDasharray="4 4" dot={false}/>
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <ResponsiveContainer width="100%" height={360}>
          <AreaChart
            data={chartData}
            stackOffset={show100 ? 'expand' : 'none'}
            margin={{top:10,right:20,left:0,bottom:10}}
          >
            <defs>
              <linearGradient id="evGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#00C8FF" stopOpacity={0.85}/>
                <stop offset="95%" stopColor="#00C8FF" stopOpacity={0.25}/>
              </linearGradient>
              <linearGradient id="iceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#FF4466" stopOpacity={0.75}/>
                <stop offset="95%" stopColor="#FF4466" stopOpacity={0.15}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3"/>
            <XAxis dataKey="year" tick={{fontSize:11,fill:'var(--text3)'}} tickLine={false}/>
            <YAxis
              tickFormatter={show100 ? v=>`${(v*100).toFixed(0)}%` : v=>`${v}M`}
              tick={{fontSize:11,fill:'var(--text3)'}} tickLine={false}
            />
            <Tooltip content={<TT/>}/>
            <Legend wrapperStyle={{fontSize:'0.78rem'}}/>
            <Area type="monotone" dataKey="ice"  name="ICE Sales (M)"  stackId="1" stroke="#FF4466" strokeWidth={1.5} fill="url(#iceGrad)"/>
            <Area type="monotone" dataKey="ev"   name="EV Sales (M)"   stackId="1" stroke="#00C8FF" strokeWidth={2}   fill="url(#evGrad)"/>
          </AreaChart>
        </ResponsiveContainer>
      )}
    </ChartCard>
  );
}
