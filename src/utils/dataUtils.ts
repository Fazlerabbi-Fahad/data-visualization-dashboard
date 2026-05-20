import { EVRecord, Filters } from '../types';

export function queryData(data: EVRecord[], filters: Partial<EVRecord>): EVRecord[] {
  return data.filter(r => {
    for (const [k, v] of Object.entries(filters)) {
      if (v !== undefined && v !== null && v !== '') {
        if (r[k as keyof EVRecord] !== v) return false;
      }
    }
    return true;
  });
}

export function sumValues(data: EVRecord[]): number {
  return data.reduce((s, r) => s + (Number(r.value) || 0), 0);
}

export function applyFilters(data: EVRecord[], filters: Filters): EVRecord[] {
  return data.filter(r => {
    if (filters.country && r.region_country !== filters.country) return false;
    if (filters.parameter && r.parameter !== filters.parameter) return false;
    if (filters.mode && r.mode !== filters.mode) return false;
    if (filters.powertrain && r.powertrain !== filters.powertrain) return false;
    if (filters.year && String(r.year) !== filters.year) return false;
    return true;
  });
}

export function getUnique<K extends keyof EVRecord>(data: EVRecord[], key: K): string[] {
  return Array.from(new Set(data.map(r => String(r[key])))).sort();
}

export function formatValue(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toLocaleString();
}

// Colors
export const COLORS = {
  BEV: '#00C8FF',
  PHEV: '#7B2FFF',
  FCEV: '#FFB800',
  EV: '#00FF88',
  'Publicly available slow': '#FF2D7A',
  'Publicly available fast': '#FF8C00',
};

export const COUNTRY_COLORS = [
  '#00C8FF','#7B2FFF','#00FF88','#FFB800','#FF2D7A',
  '#00FFDD','#FF8C00','#4A9EFF','#B06AFF','#00DDAA','#FFD966','#FF6699',
];

export function alpha(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
}

export const YEARS = [2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024];
