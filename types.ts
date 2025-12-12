export enum HealthRiskLevel {
  LOW = 'LOW',
  MODERATE = 'MODERATE',
  HIGH = 'HIGH',
  EMERGENCY = 'EMERGENCY'
}

export interface AnalysisResult {
  summary: string;
  possibleCauses: string[];
  suggestedActions: string[];
  riskLevel: HealthRiskLevel;
  disclaimer: string;
  lifestyleFactors?: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface HealthLog {
  date: string;
  sleepHours: number;
  waterIntake: number; // liters
  stressLevel: number; // 1-10
  symptomSeverity: number; // 1-10
}

export enum TabView {
  DASHBOARD = 'DASHBOARD',
  SYMPTOMS = 'SYMPTOMS',
  VISUAL_CHECK = 'VISUAL_CHECK',
  CHAT = 'CHAT'
}