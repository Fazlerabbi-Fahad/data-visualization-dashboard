export type Theme = "dark" | "light";
export type ChartId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface Chart1Country {
  data: Record<string, number>;
  gdp_class: string;
  dev_status: string;
}

export interface Chart2Country {
  year: number;
  share: number;
  gdp: number;
  gdp_class: string;
}

// year → country → Chart2Country
export type Chart2Yearly = Record<string, Record<string, Chart2Country>>;

export interface Chart3Data {
  [gdpClass: string]: Record<string, number[]>;
}

// year → gdpClass → country → single share value
export type Chart3Yearly = Record<
  string,
  Record<string, Record<string, number>>
>;

export interface Chart4Bubble {
  country: string;
  gdp: number;
  share: number;
  gdp_class: string;
  dev_status: string;
  ev_vol: number;
}

export interface Chart5Year {
  ev: number;
  ice: number;
  total: number;
}

export interface Chart6Entry {
  country: string;
  value: number;
}

export interface Chart7Row {
  country: string;
  [year: string]: number | string;
}

export interface Chart8Data {
  series: Record<string, Record<string, number>>;
  groups: {
    developed: string[];
    developing: string[];
    exporters: string[];
    importers: string[];
  };
}

export interface Chart9DimensionData {
  data: Record<string, Record<string, number[]>>;
  order: string[];
  label: string;
}

export interface Chart9Data {
  gdp_class: Chart9DimensionData;
  development_status: Chart9DimensionData;
  energy_import_class: Chart9DimensionData;
  oil_import_class: Chart9DimensionData;
}

export interface YearStats {
  median: number;
  mean: number;
  max: number;
  min: number;
  count: number;
}

export interface Chart9LinesDim {
  label: string;
  order: string[];
  series: Record<string, Record<string, YearStats | null>>;
}

export interface Chart9LinesData {
  gdp_class: Chart9LinesDim;
  development_status: Chart9LinesDim;
  energy_import_class: Chart9LinesDim;
  oil_import_class: Chart9LinesDim;
}

// In EVVizData, change:
// chart9: Chart9LinesData;
// Also add to EVVizData interface:
// chart9: Chart9Data;
export interface EVVizData {
  chart1: Record<string, Chart1Country>;
  chart2: Record<string, Chart2Country>;
  chart2_yearly: Chart2Yearly;
  chart3: Chart3Data;
  chart3_yearly: Chart3Yearly;
  chart4: Chart4Bubble[];
  chart5: Record<string, Chart5Year>;
  chart6: Record<string, Chart6Entry[]>;
  chart7: Chart7Row[];
  chart8: Chart8Data;
  chart9: Chart9LinesData;
}
