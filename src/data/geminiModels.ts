export type GeminiModelId =
  | 'gemini-4-neon'
  | 'gemini-4-carbon'
  | 'gemini-4-hydrogen'
  | 'gemini-4-argon'
  | 'gemini-3.1-pro';

export interface GeminiModelSpec {
  id: GeminiModelId;
  name: string;
  shortName: string;
  generation: '4세대' | '3세대 레거시';
  aaIntelligence: number; // AA 지능 (점)
  agenticCoding: number | null; // 에이전트 코딩 (%)
  agenticCodingNote?: string;
  longContext: number | null; // 장문 맥락 (%)
  longContextNote?: string;
  speedTokPerSec: number; // 출력 속도 (tok/s)
  priceLabel: string; // 단가
  inputPricePer1M: number | null;
  outputPricePer1M: number | null;
  roleTitle: string;
  description: string;
  // Calm pastel sky/blue/lavender spectrum for 2D UI & Benchmark track
  color: string;
  glowColor: string;
  // Full multi-spectrum color strictly reserved for inside Three.js 3D scene
  color3d: string;
  badgeText: string;
  isLegacy?: boolean;
}

export const GEMINI_MODELS: readonly GeminiModelSpec[] = [
  {
    id: 'gemini-4-neon',
    name: 'Gemini 4 Neon',
    shortName: '4 Neon',
    generation: '4세대',
    aaIntelligence: 61,
    agenticCoding: 65.2,
    longContext: 95.2,
    speedTokPerSec: 115,
    priceLabel: '$3/$15',
    inputPricePer1M: 3,
    outputPricePer1M: 15,
    roleTitle: '실사용 1티어 올라운더',
    description:
      '압도적인 지능(61점)과 최상급 에이전트 코딩(65.2%), 빠른 응답 속도(115 tok/s)를 모두 갖춘 4세대 주력 올라운더 모델',
    color: '#7dd3fc',
    glowColor: 'rgba(125, 211, 252, 0.55)',
    color3d: '#00f5d4',
    badgeText: '1티어 올라운더',
  },
  {
    id: 'gemini-4-carbon',
    name: 'Gemini 4 Carbon',
    shortName: '4 Carbon',
    generation: '4세대',
    aaIntelligence: 60,
    agenticCoding: 65.2,
    longContext: 96.2,
    speedTokPerSec: 52,
    priceLabel: '$4/$20',
    inputPricePer1M: 4,
    outputPricePer1M: 20,
    roleTitle: '초장문·고난도 심층 연구원',
    description:
      '장문 맥락 이해도 최고 기록(96.2%)과 깊은 추론 밀도로 방대한 논문·풀스택 레포지토리를 완벽히 해석하는 연구 특화 모델',
    color: '#c4b5fd',
    glowColor: 'rgba(196, 181, 253, 0.55)',
    color3d: '#c084fc',
    badgeText: '딥리서치 특화',
  },
  {
    id: 'gemini-4-hydrogen',
    name: 'Gemini 4 Hydrogen',
    shortName: '4 Hydrogen',
    generation: '4세대',
    aaIntelligence: 54,
    agenticCoding: null,
    agenticCodingNote: '상위권 비공개',
    longContext: null,
    longContextNote: '상위권 비공개',
    speedTokPerSec: 170,
    priceLabel: '$1.5/$7.5',
    inputPricePer1M: 1.5,
    outputPricePer1M: 7.5,
    roleTitle: '초고속 보급형',
    description:
      '170 tok/s의 경이로운 출력 속도와 절반 수준의 초저비용($1.5/$7.5)으로 일상 업무와 실시간 대화를 순식간에 처리하는 모델',
    color: '#93c5fd',
    glowColor: 'rgba(147, 197, 253, 0.55)',
    color3d: '#4ade80',
    badgeText: '초고속 · 가성비',
  },
  {
    id: 'gemini-4-argon',
    name: 'Gemini 4 Argon',
    shortName: '4 Argon',
    generation: '4세대',
    aaIntelligence: 50,
    agenticCoding: 57.6,
    longContext: 84.2,
    speedTokPerSec: 66,
    priceLabel: '$4/$20',
    inputPricePer1M: 4,
    outputPricePer1M: 20,
    roleTitle: '초기 4세대 모델',
    description:
      'Gemini 4 세대 아키텍처의 포문을 연 초기 모델. 안정적인 추론과 장문 처리 성능으로 4세대 생태계 전환의 기준을 제시',
    color: '#a5b4fc',
    glowColor: 'rgba(165, 180, 252, 0.5)',
    color3d: '#fbbf24',
    badgeText: '초기 4세대',
  },
  {
    id: 'gemini-3.1-pro',
    name: 'Gemini 3.1 Pro',
    shortName: '3.1 Pro',
    generation: '3세대 레거시',
    aaIntelligence: 30,
    agenticCoding: 2.5,
    longContext: 45.0,
    speedTokPerSec: 40,
    priceLabel: '구세대 아키텍처',
    inputPricePer1M: null,
    outputPricePer1M: null,
    roleTitle: '비교용 레거시 모델',
    description:
      '4세대 아키텍처 도입 이전의 3세대 기준 모델. 에이전트 코딩(2.5%)과 장문 맥락(45.0%)에서 4세대 대비 세대 격차를 보여주는 비교 지표',
    color: '#94a3b8',
    glowColor: 'rgba(148, 163, 184, 0.45)',
    color3d: '#94a3b8',
    badgeText: '전 세대 레거시',
    isLegacy: true,
  },
] as const;

export function getGeminiModelById(id: GeminiModelId): GeminiModelSpec {
  return GEMINI_MODELS.find((m) => m.id === id) || GEMINI_MODELS[0];
}

// GBTI 성향별 Gemini 4 라인업 정밀 매칭
// - 속도/일상형 -> Gemini 4 Hydrogen
// - 밸런스/작업형 -> Gemini 4 Neon
// - 딥리서치/헤비유저형 -> Gemini 4 Carbon
export const GBTI_MODEL_MAPPING: Record<string, GeminiModelId> = {
  minimalist: 'gemini-4-hydrogen',
  inbox: 'gemini-4-hydrogen',
  audio: 'gemini-4-hydrogen',
  midnight: 'gemini-4-neon',
  creator: 'gemini-4-neon',
  slide: 'gemini-4-neon',
  nomad: 'gemini-4-neon',
  architect: 'gemini-4-carbon',
  hoarder: 'gemini-4-carbon',
  singularity: 'gemini-4-carbon',
};
