export type AlertSeverity = 'Extreme' | 'Severe' | 'Moderate' | 'Minor' | 'Unknown';

export interface Alert {
  id: string;
  title: string;
  description: string;
  link: string;
  pubDate: string;
  category: string;
  severity: AlertSeverity;
  state?: string;
  district?: string;
}
