import React, { useState, useMemo } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Label } from 'recharts';
import { ChartCard, ControlSelect, TogglePill } from '../components/ChartCard';
import { Chart4Bubble } from '../types/evVizTypes';
import { GDP_CLASS_COLORS, DEV_STATUS_COLORS } from '../utils/colors';

interface Props { data: Chart4Bubble[]; }

const TT = ({ active, payload }: any) => {
  if (!active || !payload?.[0]) return null;
  const d = payload[0].payload as Chart4Bubble;
  return (
    <div className="custom-tooltip">
      <div style={{ fontFamily:'var(--font-d)', fontWeight:700, marginBottom:6 }}>{d.country}</div>
      <div style={{ fontSize:'0.8rem', display:'grid', gridTemplateColumns:'auto auto', gap:'2px 16px' }}>
        <span style={{ color:'var(--text3)' }}>EV Share 2024</span>
        <span style={{ color:'var(--accent)', fontWeight:700 }}>{d.share}%</span>
        <span style={{ color:'var(--text3)' }}>GDP/capita</span>
        <span style={{ color:'var(--amber)', fontWeight:600 }}>${d.gdp.toLocaleString()}</span>
        <span style={{ color:'var(--text3)' }}>EV Sales Vol</span>
        <span style={{ color:'var(--green)', fontWeight:600 }}>{d.ev_vol.toLocaleString()}K</span>
        <span style={{ color:'var(--text3)' }}>GDP Class</span>
        <span style={{ color:'var(--text2)' }}>{d.gdp_class}</span>
      </div>
    </div>
  );
};

export function Chart4({ data }: Props) {
  const [colorBy, setColorBy] = useState<'gdp_class'|'dev_status'>('gdp_class');
  const [sizeBy, setSizeBy]   = useState<'ev_vol'|'equal'>('ev_vol');
  const [logX, setLogX]       = useState(false);
  const [highlight, setHighlight] = useState<string|null>(null);

  const colorMap = colorBy === 'gdp_class' ? GDP_CLASS_COLORS : DEV_STATUS_COLORS;

  // Group data by color category
  const groups = useMemo(() => {
    const m: Record<string, Chart4Bubble[]> = {};
    data.forEach(d => {
      const key = colorBy === 'gdp_class' ? d.gdp_class : d.dev_status;
      if (!m[key]) m[key] = [];
      m[key].push(d);
    });
    return m;
  }, [data, colorBy]);

  const maxVol = useMemo(() => Math.max(...data.map(d => d.ev_vol || 1)), [data]);

  const getSize = (d: Chart4Bubble) => {
    if (sizeBy === 'equal') return 7;
    const v = d.ev_vol || 1;
    return 4 + (v / maxVol) * 28;
  };

  // Custom dot renderer
  const renderDot = (props: any, groupKey: string) => {
    const { cx, cy, payload } = props;
    const r = getSize(payload);
    const color = colorMap[groupKey] || '#888';
    const isHighlight = highlight === payload.country;
    const isOther = highlight && !isHighlight;
    return (
      <g key={payload.country}>
        <circle
          cx={cx} cy={cy} r={r}
          fill={color}
          fillOpacity={isOther ? 0.15 : 0.75}
          stroke={isHighlight ? '#fff' : color}
          strokeWidth={isHighlight ? 2 : 0.5}
          strokeOpacity={isOther ? 0.3 : 1}
          style={{ cursor:'pointer', transition:'all 0.2s' }}
          onClick={() => setHighlight(h => h===payload.country ? null : payload.country)}
        />
        {(isHighlight || (!highlight && payload.share > 30)) && (
          <text x={cx+r+3} y={cy+4} fontSize={10} fill="var(--text2)" fontFamily="var(--font-b)">{payload.country}</text>
        )}
      </g>
    );
  };

  return (
    <ChartCard
      id={4}
      title="Scatter / Bubble Chart: GDP vs EV Share"
      subtitle="GDP per capita (USD) vs EV sales share 2024 · Bubble size = EV sales volume · Click a bubble to highlight"
      controls={
        <>
          <ControlSelect label="Color" value={colorBy} options={[{value:'gdp_class',label:'GDP Class'},{value:'dev_status',label:'Dev Status'}]} onChange={v=>setColorBy(v as any)} />
          <ControlSelect label="Size" value={sizeBy} options={[{value:'ev_vol',label:'EV Volume'},{value:'equal',label:'Equal'}]} onChange={v=>setSizeBy(v as any)} />
          <TogglePill label="Log X" active={logX} onClick={()=>setLogX(v=>!v)} />
        </>
      }
    >
      <ResponsiveContainer width="100%" height={380}>
        <ScatterChart margin={{ top:10, right:30, left:10, bottom:30 }}>
          <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" />
          <XAxis
            type="number"
            dataKey="gdp"
            scale={logX ? 'log' : 'linear'}
            domain={logX ? [1000,'auto'] : [0,120000]}
            tickFormatter={v => v >= 1000 ? `$${(v/1000).toFixed(0)}K` : `$${v}`}
            tick={{ fontSize:11, fill:'var(--text3)' }}
            tickLine={false}
            name="GDP/capita"
          >
            <Label value="GDP per capita (USD)" offset={-10} position="insideBottom" fill="var(--text3)" fontSize={11} />
          </XAxis>
          <YAxis
            type="number"
            dataKey="share"
            tickFormatter={v=>`${v}%`}
            tick={{ fontSize:11, fill:'var(--text3)' }}
            tickLine={false}
            name="EV Share"
          >
            <Label value="EV Sales Share (%)" angle={-90} position="insideLeft" fill="var(--text3)" fontSize={11} offset={10} />
          </YAxis>
          <Tooltip content={<TT />} />
          <Legend
            formatter={v => <span style={{ fontSize:'0.78rem', color:'var(--text2)' }}>{v}</span>}
            onClick={e => setHighlight(h => h===e.value ? null : (e.value ?? null))}
          />
          {Object.entries(groups).map(([key, pts]) => (
            <Scatter
              key={key}
              name={key}
              data={pts}
              fill={colorMap[key] || '#888'}
              shape={(props: any) => renderDot(props, key) as any}
            />
          ))}
        </ScatterChart>
      </ResponsiveContainer>
      {highlight && (
        <p style={{ fontSize:'0.75rem', color:'var(--text3)', textAlign:'center', marginTop:4 }}>
          Highlighted: <strong style={{ color:'var(--accent)' }}>{highlight}</strong> · Click again or another bubble to change
        </p>
      )}
    </ChartCard>
  );
}
