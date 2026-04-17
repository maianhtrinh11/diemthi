export interface Score {
  subject: string;
  value: number;
}

export interface StudentResult {
  sbd: string;
  name: string;
  area: string;
  scores: Score[];
  total: number;
}

export interface School {
  id: string;
  name: string;
  provinceId: string;
  cutoff2026: number; // For demo purposes, we'll treat this as the current goal or prediction
  history: {
    year: number;
    score: number;
  }[];
  competitionRatio2026: string;
  quota2026: number;
  tier: 'high' | 'medium' | 'low';
  description?: string;
}

export interface Province {
  id: string;
  name: string;
}
