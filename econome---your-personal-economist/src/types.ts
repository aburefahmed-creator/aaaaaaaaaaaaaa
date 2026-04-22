export interface EconomicIndicator {
  name: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface EconomicInsight {
  title: string;
  summary: string;
  details: string;
  tags: string[];
}
