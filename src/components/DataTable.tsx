import React from 'react';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

// Inline types — no external dependency
interface EVRecord {
  region_country: string;
  parameter: string;
  mode: string;
  powertrain: string;
  year: number;
  unit: string;
  value: number;
}

function formatValue(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toLocaleString();
}

const PILL: Record<string, React.CSSProperties> = {
  BEV:  { background: 'rgba(0,200,255,0.1)',  color: 'var(--accent)' },
  PHEV: { background: 'rgba(123,47,255,0.1)', color: 'var(--accent3)' },
  FCEV: { background: 'rgba(255,184,0,0.1)',  color: 'var(--amber)' },
  EV:   { background: 'rgba(0,255,136,0.1)',  color: 'var(--green)' },
};

interface DataTableProps {
  data: EVRecord[];
  total: number;
  onExportCSV: () => void;
}

export function DataTable({ data, total, onExportCSV }: DataTableProps) {
  const shown = data.slice(0, 200);

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', backdropFilter: 'blur(12px)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-d)', fontWeight: 700, fontSize: '0.95rem' }}>Filtered Data Table</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginTop: 2 }}>
            Showing {shown.length} of {total.toLocaleString()} records
          </div>
        </div>
        <motion.button
          onClick={onExportCSV}
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          style={{ padding: '7px 14px', borderRadius: 8, fontSize: '0.8rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)', color: 'var(--green)', cursor: 'pointer' }}
        >
          <Download size={13} /> Export CSV
        </motion.button>
      </div>
      <div style={{ overflowX: 'auto', borderRadius: 10, border: '1px solid var(--border)', maxHeight: 400, overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr>
              {['Country', 'Parameter', 'Mode', 'Powertrain', 'Year', 'Value', 'Unit'].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text3)', background: 'var(--bg2)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 2, whiteSpace: 'nowrap' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((r, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '9px 14px', color: 'var(--text)' }}>{r.region_country}</td>
                <td style={{ padding: '9px 14px', color: 'var(--text2)', fontSize: '0.8rem' }}>{r.parameter}</td>
                <td style={{ padding: '9px 14px', color: 'var(--text2)' }}>{r.mode}</td>
                <td style={{ padding: '9px 14px' }}>
                  <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: 5, fontSize: '0.72rem', fontWeight: 600, ...(PILL[r.powertrain] || { background: 'var(--surface2)', color: 'var(--text3)' }) }}>
                    {r.powertrain}
                  </span>
                </td>
                <td style={{ padding: '9px 14px', color: 'var(--text2)', fontFamily: 'var(--font-d)', fontWeight: 600 }}>{r.year}</td>
                <td style={{ padding: '9px 14px', color: 'var(--text)', fontFamily: 'var(--font-d)', fontWeight: 700 }}>{formatValue(r.value)}</td>
                <td style={{ padding: '9px 14px', color: 'var(--text3)', fontSize: '0.78rem' }}>{r.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
