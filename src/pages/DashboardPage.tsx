import React, { useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from 'recharts';
import { Download, Maximize2 } from 'lucide-react';
import { EVRecord, Filters } from '../types';
import { KPICard } from '../components/KPICard';
import { FilterBar } from '../components/FilterBar';
import { DataTable } from '../components/DataTable';
import { SectionHeader } from '../components/SectionHeader';
import { queryData, sumValues, COLORS, COUNTRY_COLORS } from '../utils/dataUtils';

interface DashboardProps {
  allData: EVRecord[];
  filteredData: EVRecord[];
  filters: Filters;
  onFiltersChange: (f: Filters) => void;
  onResetFilters: () => void;
  timelineYear: number;
  onTimelineYear: (y: number) => void;
}

const YEARS = [2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024];

const TOOLTIP_STYLE = {
  contentStyle: {
    background: 'var(--bg2)', border: '1px solid var(--border2)',
    borderRadius: 10, fontSize: '0.82rem', fontFamily: 'var(--font-body)',
  },
  labelStyle: { color: 'var(--text)', fontWeight: 700, fontFamily: 'var(--font-display)' },
};

const KPI_ITEMS = [
  { icon: '🔋', value: '17.5M', label: 'Global EV Sales 2024', change: '22% vs 2023', changeType: 'up' as const, accentColor: '#00C8FF' },
  { icon: '🌍', value: '140M', label: 'Total EV Stock on Road', change: '29% YoY', changeType: 'up' as const, accentColor: '#00FF88' },
  { icon: '⚡', value: '18M', label: 'Charging Points (World)', change: '40% YoY', changeType: 'up' as const, accentColor: '#7B2FFF' },
  { icon: '🏆', value: 'Norway', label: 'Highest EV Market Share', change: '92% in 2024', changeType: 'up' as const, accentColor: '#FFB800' },
  { icon: '🇨🇳', value: '11.3M', label: 'China EV Sales 2024', change: '64% of Global', changeType: 'up' as const, accentColor: '#FF2D7A' },
  { icon: '📈', value: '48%', label: 'China EV Market Share', change: '8pp vs 2023', changeType: 'up' as const, accentColor: '#00FFDD' },
];

function exportCSV(data: EVRecord[]) {
  const headers = ['region_country', 'parameter', 'mode', 'powertrain', 'year', 'unit', 'value'];
  const rows = [headers.join(','), ...data.map(r => headers.map(h => (r as any)[h]).join(','))];
  const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'EV_Data_Filtered.csv';
  a.click();
}

export function DashboardPage({
  allData, filteredData, filters, onFiltersChange, onResetFilters, timelineYear, onTimelineYear,
}: DashboardProps) {

  // Line chart data
  const lineData = useMemo(() => YEARS.map(y => ({
    year: y,
    BEV: sumValues(queryData(allData, { region_country: 'World', parameter: 'EV sales', mode: 'Cars', powertrain: 'BEV', year: y })) / 1e6,
    PHEV: sumValues(queryData(allData, { region_country: 'World', parameter: 'EV sales', mode: 'Cars', powertrain: 'PHEV', year: y })) / 1e6,
  })), [allData]);

  // Bar chart data for selected year
  const barData = useMemo(() => {
    const countries = ['China','USA','Germany','United Kingdom','France','Canada','Belgium','Netherlands','Sweden','Korea','Spain','India'];
    return countries.map(c => ({
      country: c.length > 10 ? c.slice(0,10)+'..' : c,
      sales: sumValues(queryData(allData, { region_country: c, parameter: 'EV sales', mode: 'Cars', year: timelineYear })) / 1e6,
    })).filter(d => d.sales > 0).sort((a,b) => b.sales - a.sales);
  }, [allData, timelineYear]);

  // Donut chart
  const donutData = useMemo(() => [
    { name: 'BEV', value: 63.2 },
    { name: 'PHEV', value: 35.9 },
    { name: 'FCEV', value: 0.9 },
  ], []);

  // Stacked area
  const stackedData = useMemo(() => YEARS.map(y => ({
    year: y,
    BEV: sumValues(queryData(allData, { region_country: 'World', parameter: 'EV sales', mode: 'Cars', powertrain: 'BEV', year: y })) / 1e6,
    PHEV: sumValues(queryData(allData, { region_country: 'World', parameter: 'EV sales', mode: 'Cars', powertrain: 'PHEV', year: y })) / 1e6,
  })), [allData]);

  // EV Stock
  const stockData = useMemo(() => YEARS.map(y => ({
    year: y,
    BEV: sumValues(queryData(allData, { region_country: 'World', parameter: 'EV stock', mode: 'Cars', powertrain: 'BEV', year: y })) / 1e6,
    PHEV: sumValues(queryData(allData, { region_country: 'World', parameter: 'EV stock', mode: 'Cars', powertrain: 'PHEV', year: y })) / 1e6,
  })), [allData]);

  // Charging
  const chargYears = [2015,2016,2017,2018,2019,2020,2021,2022,2023,2024];
  const chargData = useMemo(() => chargYears.map(y => ({
    year: y,
    Slow: sumValues(queryData(allData, { region_country: 'World', parameter: 'EV charging points', powertrain: 'Publicly available slow', year: y })) / 1e6,
    Fast: sumValues(queryData(allData, { region_country: 'World', parameter: 'EV charging points', powertrain: 'Publicly available fast', year: y })) / 1e6,
  })), [allData]);

  const chartCard = (title: string, subtitle: string, children: React.ReactNode, height = 300) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3, boxShadow: '0 0 30px rgba(0,200,255,0.1)' }}
      style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}
    >
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem' }}>{title}</div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginTop: 2 }}>{subtitle}</div>
      </div>
      <div style={{ height }}>{children}</div>
    </motion.div>
  );

  return (
    <section style={{ maxWidth: 1400, margin: '0 auto', padding: '3rem 2rem', position: 'relative', zIndex: 1 }}>
      <SectionHeader tag="Analytics Dashboard" title="Interactive EV Analytics" desc="Filter the dataset dynamically and explore multi-dimensional views of global EV data." />

      {/* KPI Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {KPI_ITEMS.map((kpi, i) => <KPICard key={i} {...kpi} delay={i * 0.08} />)}
      </div>

      {/* Filters */}
      <FilterBar data={allData} filters={filters} onChange={onFiltersChange} onReset={onResetFilters} />

      {/* Timeline slider */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', marginBottom: '2rem', backdropFilter: 'blur(12px)' }}
      >
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--accent)', marginBottom: 4 }}>
          {timelineYear}{timelineYear === 2030 ? ' ↗ Projection' : ''}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
          Timeline Slider — drag to explore EV data by year
        </div>
        <input
          type="range" min="2010" max="2030" value={timelineYear}
          onChange={e => onTimelineYear(Number(e.target.value))}
          style={{
            width: '100%', height: 4, borderRadius: 2,
            background: `linear-gradient(90deg, var(--accent) 0%, var(--accent) ${((timelineYear - 2010) / 20) * 100}%, var(--bg3) ${((timelineYear - 2010) / 20) * 100}%)`,
            appearance: 'none', cursor: 'pointer', outline: 'none',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text3)', marginTop: 8 }}>
          {['2010','2012','2014','2016','2018','2020','2022','2024','2030↗'].map(y => <span key={y}>{y}</span>)}
        </div>
      </motion.div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {chartCard('EV Sales Growth Over Time', 'World · Cars · BEV + PHEV · Million units',
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={lineData}>
              <defs>
                <linearGradient id="bevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.BEV} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={COLORS.BEV} stopOpacity={0.01}/>
                </linearGradient>
                <linearGradient id="phevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.PHEV} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={COLORS.PHEV} stopOpacity={0.01}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" />
              <XAxis dataKey="year" tick={{ fontSize: 11, fill: 'var(--text3)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text3)' }} tickFormatter={v => `${v.toFixed(0)}M`} />
              <Tooltip {...TOOLTIP_STYLE}  />
              <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
              <Area type="monotone" dataKey="BEV" stroke={COLORS.BEV} strokeWidth={2.5} fill="url(#bevGrad)" dot={{ r: 3 }} activeDot={{ r: 7 }} />
              <Area type="monotone" dataKey="PHEV" stroke={COLORS.PHEV} strokeWidth={2.5} fill="url(#phevGrad)" dot={{ r: 3 }} activeDot={{ r: 7 }} />
            </AreaChart>
          </ResponsiveContainer>, 300
        )}

        {chartCard(`Country Comparison — ${timelineYear}`, 'EV Car Sales in millions',
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} layout="vertical">
              <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--text3)' }} tickFormatter={v => `${v}M`} />
              <YAxis dataKey="country" type="category" tick={{ fontSize: 11, fill: 'var(--text2)' }} width={75} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v.toFixed(2)}M`, 'Sales']} />
              <Bar dataKey="sales" radius={[0, 6, 6, 0]}>
                {barData.map((_, i) => <Cell key={i} fill={COUNTRY_COLORS[i % COUNTRY_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>, 300
        )}
      </div>

      {/* Charts Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {chartCard('Powertrain Donut', 'Global sales split 2024',
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={donutData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {donutData.map((_, i) => <Cell key={i} fill={[COLORS.BEV, COLORS.PHEV, COLORS.FCEV][i]} />)}
              </Pie>
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v}%`, '']} />
              <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
            </PieChart>
          </ResponsiveContainer>, 220
        )}

        {chartCard('Charging Points Growth', 'Public slow vs fast · Millions',
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chargData}>
              <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" />
              <XAxis dataKey="year" tick={{ fontSize: 10, fill: 'var(--text3)' }} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text3)' }} tickFormatter={v => `${v}M`} />
              <Tooltip {...TOOLTIP_STYLE}  />
              <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
              <Bar dataKey="Slow" fill={COLORS.BEV} radius={[4,4,0,0]} opacity={0.8} />
              <Bar dataKey="Fast" fill="#FF2D7A" radius={[4,4,0,0]} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>, 220
        )}

        {chartCard('Sales by Mode 2024', 'Cars · Buses · Vans · Trucks · 2W',
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={[
                  { name: 'Cars', value: 17.5 },
                  { name: '2&3 Wheelers', value: 60 },
                  { name: 'Buses', value: 0.73 },
                  { name: 'Vans', value: 1.9 },
                  { name: 'Trucks', value: 0.4 },
                ]}
                cx="50%" cy="50%" outerRadius={80} dataKey="value" paddingAngle={2}
              >
                {[COLORS.BEV, COLORS.PHEV, '#00FF88', '#FFB800', '#FF2D7A'].map((c, i) => <Cell key={i} fill={c} />)}
              </Pie>
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v.toFixed(1)}M`, '']} />
              <Legend wrapperStyle={{ fontSize: '0.72rem' }} />
            </PieChart>
          </ResponsiveContainer>, 220
        )}
      </div>

      {/* BEV vs PHEV Stacked Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)', marginBottom: '1.5rem' }}
      >
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>BEV vs PHEV Car Sales — Stacked Area</div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginBottom: '1rem' }}>World · Historical · 2010–2024</div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={stackedData}>
            <defs>
              <linearGradient id="bevStackGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.BEV} stopOpacity={0.4}/>
                <stop offset="95%" stopColor={COLORS.BEV} stopOpacity={0.02}/>
              </linearGradient>
              <linearGradient id="phevStackGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.PHEV} stopOpacity={0.4}/>
                <stop offset="95%" stopColor={COLORS.PHEV} stopOpacity={0.02}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" />
            <XAxis dataKey="year" tick={{ fontSize: 11, fill: 'var(--text3)' }} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--text3)' }} tickFormatter={v => `${v.toFixed(0)}M`} />
            <Tooltip {...TOOLTIP_STYLE}  />
            <Legend wrapperStyle={{ fontSize: '0.82rem' }} />
            <Area type="monotone" dataKey="BEV" stroke={COLORS.BEV} strokeWidth={2.5} fill="url(#bevStackGrad)" dot={{ r: 3 }} />
            <Area type="monotone" dataKey="PHEV" stroke={COLORS.PHEV} strokeWidth={2.5} fill="url(#phevStackGrad)" dot={{ r: 3 }} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* EV Stock */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)', marginBottom: '2rem' }}
      >
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>Global EV Stock Accumulation</div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginBottom: '1rem' }}>Cumulative vehicles on road worldwide · Cars · Million</div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={stockData}>
            <defs>
              <linearGradient id="stockBEV" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00C8FF" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#00C8FF" stopOpacity={0.02}/>
              </linearGradient>
              <linearGradient id="stockPHEV" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00FF88" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#00FF88" stopOpacity={0.02}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(0,200,255,0.06)" strokeDasharray="3 3" />
            <XAxis dataKey="year" tick={{ fontSize: 11, fill: 'var(--text3)' }} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--text3)' }} tickFormatter={v => `${v.toFixed(0)}M`} />
            <Tooltip {...TOOLTIP_STYLE} formatter={(v: any) => [`${v.toFixed(1)}M`, '']} />
            <Legend wrapperStyle={{ fontSize: '0.82rem' }} />
            <Area type="monotone" dataKey="BEV" stroke="#00C8FF" strokeWidth={2.5} fill="url(#stockBEV)" dot={{ r: 3 }} />
            <Area type="monotone" dataKey="PHEV" stroke="#00FF88" strokeWidth={2.5} fill="url(#stockPHEV)" dot={{ r: 3 }} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Data Table */}
      <DataTable data={filteredData} total={filteredData.length} onExportCSV={() => exportCSV(filteredData)} />
    </section>
  );
}
