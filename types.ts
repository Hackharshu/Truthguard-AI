export interface AnalysisResult {
  filename: string;
  visual_score: number;
  audio_score: number;
  confidence_percent: number;
  verdict: 'AUTHENTIC' | 'MANIPULATED';
  visual_signals: string[];
  audio_signals: string[];
  explanation: string[];
  frame_analysis: { timestamp: string; score: number; anomaly: boolean }[];
}

export type AppState = 'LANDING' | 'ANALYZING' | 'RESULT' | 'ERROR';

export interface LogEntry {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}