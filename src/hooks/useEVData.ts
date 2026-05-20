import { useState, useMemo } from 'react';

// useEVData is not used in the new viz dashboard (App.tsx uses evVizData.json directly).
// This stub exists to satisfy any leftover imports and prevent compile errors.
export function useEVData() {
  const [timelineYear, setTimelineYear] = useState<number>(2024);
  return {
    allData: [] as any[],
    filteredData: [] as any[],
    filters: { country:'', parameter:'', mode:'', powertrain:'', year:'' },
    setFilters: (_f: any) => {},
    resetFilters: () => {},
    timelineYear,
    setTimelineYear,
  };
}
