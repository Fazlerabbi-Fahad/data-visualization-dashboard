// Centralized color palette for all charts

export const PALETTE = [
  '#00C8FF','#7B2FFF','#00FF88','#FFB800','#FF2D7A',
  '#00FFDD','#FF8C00','#4A9EFF','#B06AFF','#00DDAA',
  '#FFD966','#FF6699','#5CE65C','#FF9933','#CC44FF',
  '#33CCFF','#FF5555','#88FF44','#FFCC00','#FF88BB',
];

export const GDP_CLASS_COLORS: Record<string, string> = {
  'High income':          '#00C8FF',
  'Upper-middle income':  '#FFB800',
  'Lower-middle income':  '#FF2D7A',
  'Low income':           '#7B2FFF',
};

export const DEV_STATUS_COLORS: Record<string, string> = {
  'Developed':   '#00C8FF',
  'Developing':  '#FFB800',
};

export const COUNTRY_COLORS: Record<string, string> = {
  'China':          '#FF4466',
  'USA':            '#4A9EFF',
  'Norway':         '#00FF88',
  'Germany':        '#FFB800',
  'France':         '#00FFDD',
  'United Kingdom': '#B06AFF',
  'Netherlands':    '#FF8C00',
  'Sweden':         '#00C8FF',
  'Korea':          '#FF2D7A',
  'Japan':          '#FFD966',
  'India':          '#FF6699',
  'Australia':      '#5CE65C',
  'Canada':         '#FF9933',
  'Belgium':        '#CC44FF',
  'Denmark':        '#33CCFF',
  'Finland':        '#FF5555',
  'Iceland':        '#88FF44',
  'Brazil':         '#FFCC00',
  'Switzerland':    '#FF88BB',
};

export function getCountryColor(country: string, index: number): string {
  return COUNTRY_COLORS[country] ?? PALETTE[index % PALETTE.length];
}

export function alpha(hex: string, a: number): string {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
}

// Box-plot statistics helper
export function boxStats(values: number[]) {
  if (!values.length) return null;
  const sorted = [...values].sort((a,b) => a-b);
  const n = sorted.length;
  const q1 = sorted[Math.floor(n * 0.25)];
  const median = n % 2 === 0
    ? (sorted[n/2-1] + sorted[n/2]) / 2
    : sorted[Math.floor(n/2)];
  const q3 = sorted[Math.floor(n * 0.75)];
  const iqr = q3 - q1;
  const whiskerLow  = Math.max(sorted[0], q1 - 1.5 * iqr);
  const whiskerHigh = Math.min(sorted[n-1], q3 + 1.5 * iqr);
  const outliers = sorted.filter(v => v < whiskerLow || v > whiskerHigh);
  return { q1, median, q3, whiskerLow, whiskerHigh, outliers, min: sorted[0], max: sorted[n-1] };
}
