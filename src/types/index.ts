export interface EVRecord {
  region_country: string;
  parameter: string;
  mode: string;
  powertrain: string;
  year: number;
  unit: string;
  value: number;
}

export type Page = 'home' | 'dashboard' | 'insights' | 'gallery' | 'about';
export type Theme = 'dark' | 'light';

export interface Filters {
  country: string;
  parameter: string;
  mode: string;
  powertrain: string;
  year: string;
}

export interface KPIStat {
  icon: string;
  value: string;
  label: string;
  change: string;
  changeType: 'up' | 'down';
  accentColor: string;
}

export interface InsightCard {
  icon: string;
  title: string;
  text: string;
  highlight: string;
}
