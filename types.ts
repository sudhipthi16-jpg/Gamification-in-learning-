export interface PerformanceMetric {
  previous: number;
  current: number;
}

export interface PerformanceMetrics {
  skillDevelopment: PerformanceMetric;
  accuracy: PerformanceMetric;
  completionRate: PerformanceMetric;
  academicPerformance: PerformanceMetric;
  growthMindset: PerformanceMetric;
}

export interface Goal {
  id: string;
  description: string;
  status: 'In Progress' | 'Completed';
}

export interface PlayerStats {
  xp: number;
  streak: number;
  badges: string[];
  goals: Goal[];
  performance: PerformanceMetrics;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  isTyping?: boolean;
  feedback?: 'good' | 'bad';
}