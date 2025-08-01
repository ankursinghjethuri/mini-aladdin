export interface KeyMetric {
  name: string;
  value: string;
  change: string;
}

export interface Insight {
  text: string;
  type: 'positive' | 'negative' | 'neutral';
  impact?: string;
}

export interface AnalysisResult {
  summary: string;
  keyMetrics: KeyMetric[];
  insights: Insight[];
  overallSentiment: 'positive' | 'negative' | 'neutral';
  processingTime?: number;
}