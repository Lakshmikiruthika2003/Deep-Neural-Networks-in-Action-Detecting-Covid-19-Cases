
export interface AnalysisRecord {
  id: string;
  timestamp: number;
  imageUrl: string;
  result: string;
  confidence: number;
  status: 'COVID-19 Positive' | 'COVID-19 Negative' | 'Inconclusive';
}

export interface StatData {
  name: string;
  cases: number;
  recoveries: number;
}

// Interface for health assessment quiz questions used in QuizPage.tsx
export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
