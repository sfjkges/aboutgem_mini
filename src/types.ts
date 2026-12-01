import { GeminiModelId } from './data/geminiModels';

export interface SandboxTab {
  id: string;
  label: string;
  category: string;
  iconName: string;
  modelId: GeminiModelId;
  userPrompt: string;
  aiResponseTitle: string;
  aiResponseContent: string;
  tags: string[];
  actionLabel?: string;
  previewType: 'notebook' | 'gmail' | 'code' | 'visual';
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  storage: string;
  contextWindow: string;
  modelTier: string;
  primaryModelId: GeminiModelId;
  features: string[];
  googlePerks: {
    title: string;
    description: string;
  }[];
  ctaText: string;
  isPopular?: boolean;
}

export interface QuizQuestion {
  id: number;
  question: string;
  situation: string;
  options: {
    text: string;
    subtext: string;
    targetScore: Record<string, number>;
  }[];
}

export interface PersonaResult {
  id: string;
  title: string;
  englishTitle: string;
  badge: string;
  emoji: string;
  quote: string;
  traits: string[];
  analysisText: string;
  recommendedPlanId: 'free' | 'plus' | 'pro' | 'ultra';
  recommendedPlanName: string;
  recommendedModelId: GeminiModelId;
  compatibilityBest: string;
  compatibilityWorst: string;
  cheatCodes: {
    toolName: string;
    action: string;
    proTip: string;
  }[];
}

export interface WorkPersona {
  id: string;
  role: string;
  badge: string;
  painPoint: string;
  solution: string;
  beforeVsAfter: {
    task: string;
    before: string;
    after: string;
    savedHours: string;
  }[];
  primaryTools: string[];
}
