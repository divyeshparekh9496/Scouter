
export type ObjectCategory = 'TECH' | 'BIO' | 'GEO' | 'ARCANE' | 'CIVILIAN' | 'HAZARD' | 'TACTICAL';
export type HazardLevel = 'SAFE' | 'CAUTION' | 'WARNING' | 'DANGER' | 'CRITICAL';

export interface TacticalMetric {
  label: string;
  value: string;
  status: 'OPTIMAL' | 'NOMINAL' | 'DEGRADED' | 'CRITICAL';
  unit?: string;
}

export interface AnalysisResult {
  asset: string;
  category: ObjectCategory;
  rarity: 'COMMON' | 'UNCOMMON' | 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHICAL';
  value: string;
  description: string;
  tactical_metrics: TacticalMetric[];
  hazard_level: HazardLevel;
  sources?: string[];
}

export interface HistoryItem extends AnalysisResult {
  id: string;
  timestamp: number;
  thumbnail: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
