import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

// Inline — no external type dependency
interface Filters {
  country: string;
  parameter: string;
  mode: string;
  powertrain: string;
  year: string;
}

interface EVRecord {
  [key: string]: any;
}

function getUnique(data: EVRecord[], key: string): string[] {
  return Array.from(new Set(data.map(r => String(r[key])))).sort();
}

interface FilterBarProps {
  data: EVRecord[];
  filters: Filters;
  onChange: (f: Filters) => void;
  onReset: () => void;
}

const FilterSelect = ({
  label, value, options, onChange,
}: { label: string; value: string; options: string[]; onChange: (v: string) => void }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 140 }}>
    <label style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text3)' }}>
      {label}
    </label>
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        padding: '7px 28px 7px 10px', borderRadius: 8,
        background: 'var(--bg3)', border: '1px solid var(--border)',
        color: 'var(--text)', fontSize: '0.85rem', appearance: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%234A6A8A' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center',
        cursor: 'pointer', outline: 'none',
      }}
    >
      <option value="">All</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);

export function FilterBar({ data, filters, onChange, onReset }: FilterBarProps) {
  const upd = (key: keyof Filters) => (v: string) => onChange({ ...filters, [key]: v });
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-end', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1rem 1.5rem', marginBottom: '1.5rem', backdropFilter: 'blur(12px)' }}
    >
      <FilterSelect label="Country"    value={filters.country}    options={getUnique(data, 'region_country')} onChange={upd('country')} />
      <FilterSelect label="Parameter"  value={filters.parameter}  options={getUnique(data, 'parameter')}      onChange={upd('parameter')} />
      <FilterSelect label="Mode"       value={filters.mode}       options={getUnique(data, 'mode')}           onChange={upd('mode')} />
      <FilterSelect label="Powertrain" value={filters.powertrain} options={getUnique(data, 'powertrain')}     onChange={upd('powertrain')} />
      <FilterSelect label="Year"       value={filters.year}       options={getUnique(data, 'year')}           onChange={upd('year')} />
      <motion.button
        onClick={onReset}
        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
        style={{ padding: '7px 16px', borderRadius: 8, marginTop: 20, background: 'rgba(0,200,255,0.1)', border: '1px solid rgba(0,200,255,0.2)', color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}
      >
        <RotateCcw size={13} /> Reset
      </motion.button>
    </motion.div>
  );
}
