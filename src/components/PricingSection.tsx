import React, { useState, useEffect } from 'react';
import { PRICING_PLANS } from '../data/mockData';
import { getGeminiModelById } from '../data/geminiModels';
import { PersonaResult } from '../types';
import {
  Check,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  CreditCard,
} from 'lucide-react';

interface PricingSectionProps {
  onOpenTrial: (planId?: string) => void;
  highlightedPlanId?: string;
  gbtiResultPersona?: PersonaResult | null;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onOpenTrial,
  highlightedPlanId = 'pro',
  gbtiResultPersona,
}) => {
  const [isAnnual, setIsAnnual] = useState<boolean>(true);
  const [showFullMatrix, setShowFullMatrix] = useState<boolean>(false);

  // Determine initial plan index based on GBTI recommendation or default
  const activeRecommendId = gbtiResultPersona
    ? gbtiResultPersona.recommendedPlanId
    : highlightedPlanId;

  const initialIdx = PRICING_PLANS.findIndex((p) => p.id === activeRecommendId);
  const [activePlanIdx, setActivePlanIdx] = useState<number>(initialIdx !== -1 ? initialIdx : 2);

  // Sync index if recommendation updates
  useEffect(() => {
    if (activeRecommendId) {
      const idx = PRICING_PLANS.findIndex((p) => p.id === activeRecommendId);
      if (idx !== -1) setActivePlanIdx(idx);
    }
  }, [activeRecommendId]);

  // View mode: 'stepper' (single plan with arrows, perfect for mobile) vs 'grid' (all 4)
  const [viewMode, setViewMode] = useState<'stepper' | 'grid'>('stepper');

  const handleNextPlan = () => {
    setActivePlanIdx((prev) => (prev + 1) % PRICING_PLANS.length);
  };

  const handlePrevPlan = () => {
    setActivePlanIdx((prev) => (prev - 1 + PRICING_PLANS.length) % PRICING_PLANS.length);
  };

  const currentPlan = PRICING_PLANS[activePlanIdx];
  const currentModel = getGeminiModelById(currentPlan.primaryModelId);
  const currentPrice = isAnnual ? currentPlan.annualMonthlyPrice : currentPlan.monthlyPrice;
  const isCurrentGbti = activeRecommendId === currentPlan.id;

  return (
    <section className="py-10 sm:py-14 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header & Title with Figma Mono Eyebrow */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 font-figma-mono text-xs text-neutral-500 dark:text-neutral-400 mb-3 tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-black dark:text-white" />
            <span>GBTI TAILORED & GOOGLE OFFICIAL PLANS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-black dark:text-white tracking-tight leading-tight">
            이런 요금들은 어때요?
          </h2>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm sm:text-base mt-3 font-normal" style={{ textWrap: 'balance' }}>
            당신의 사용 스타일에 꼭 맞는 요금제부터 5TB 스토리지, Workspace 내장, 코딩 에이전트까지 구글 생태계의 모든 요금제 혜택을 한눈에 비교해 보세요.
          </p>

          {/* Figma Pill Toggles: Monthly / Annual & View Mode */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#f7f7f5] dark:bg-neutral-900 border border-[#e6e6e6] dark:border-neutral-800 text-xs">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  !isAnnual
                    ? 'bg-black text-white shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                월간 결제
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isAnnual
                    ? 'bg-black text-white shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <span>연간 결제</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#dbeafe] dark:bg-sky-500/20 text-blue-800 dark:text-sky-300 font-bold">
                  20% 할인
                </span>
              </button>
            </div>

            {/* Stepper vs Grid Toggle */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#f7f7f5] dark:bg-neutral-900 border border-[#e6e6e6] dark:border-neutral-800 text-xs">
              <button
                onClick={() => setViewMode('stepper')}
                className={`px-3.5 py-1.5 rounded-full font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'stepper'
                    ? 'bg-white dark:bg-neutral-800 text-black dark:text-white shadow-sm font-semibold'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <CreditCard className="w-3.5 h-3.5 text-black dark:text-white" />
                <span>화살표 뷰어 모드</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3.5 py-1.5 rounded-full font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-neutral-800 text-black dark:text-white shadow-sm font-semibold'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5 text-black dark:text-white" />
                <span>4개 한눈에 보기</span>
              </button>
            </div>
          </div>
        </div>

        {/* GBTI Result Highlight Banner if persona exists */}
        {gbtiResultPersona && (
          <div className="mb-8 p-5 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 dark:from-purple-950/50 dark:via-indigo-950/40 dark:to-blue-950/40 border border-purple-300 dark:border-purple-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
            <div className="flex items-center gap-3.5">
              <span className="text-4xl shrink-0">{gbtiResultPersona.emoji}</span>
              <div>
                <span className="text-xs text-purple-700 dark:text-purple-300 font-semibold block">
                  당신의 GBTI ({gbtiResultPersona.title}) 분석 완료!
                </span>
                <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  "{gbtiResultPersona.recommendedPlanName}" 플랜이 당신의 작업 스타일에 가장 적합합니다!
                </div>
              </div>
            </div>
            <button
              onClick={() => onOpenTrial(gbtiResultPersona.recommendedPlanId)}
              className="px-5 py-2.5 text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 rounded-xl shadow-md shadow-purple-600/30 transition-all shrink-0 cursor-pointer"
            >
              맞춤 플랜 1개월 무료 신청
            </button>
          </div>
        )}

        {/* 1. 화살표 네비게이션 뷰어 모드 (모바일 친화형 & 밑 화살표 클릭 지원) */}
        {viewMode === 'stepper' && (
          <div className="max-w-2xl mx-auto mb-12">
            {/* Top Stepper Navigation Header */}
            <div className="p-2.5 bg-[#f7f7f5] dark:bg-neutral-900 rounded-full border border-[#e6e6e6] dark:border-neutral-800 mb-6 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 overflow-x-auto pl-2">
                {PRICING_PLANS.map((plan, idx) => (
                  <button
                    key={plan.id}
                    onClick={() => setActivePlanIdx(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-figma-mono transition-all whitespace-nowrap cursor-pointer ${
                      activePlanIdx === idx
                        ? 'bg-black text-white shadow-sm font-semibold'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                    }`}
                  >
                    <span>0{idx + 1}. {plan.name}</span>
                  </button>
                ))}
              </div>

              {/* Arrow Buttons - 40px circular icon buttons */}
              <div className="flex items-center gap-1.5 shrink-0 pr-1">
                <button
                  onClick={handlePrevPlan}
                  aria-label="이전 요금제"
                  className="w-9 h-9 rounded-full bg-white dark:bg-neutral-800 text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700 border border-[#e6e6e6] dark:border-neutral-700 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextPlan}
                  aria-label="다음 요금제"
                  className="w-9 h-9 rounded-full bg-white dark:bg-neutral-800 text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700 border border-[#e6e6e6] dark:border-neutral-700 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Focused Plan Card */}
            <div
              className={`rounded-3xl p-7 sm:p-9 transition-all duration-300 relative bg-white dark:bg-neutral-900 border ${
                isCurrentGbti
                  ? 'border-2 border-black dark:border-white shadow-xl'
                  : currentPlan.isPopular
                  ? 'border-2 border-neutral-900 dark:border-neutral-200 shadow-xl'
                  : 'border-[#e6e6e6] dark:border-neutral-800'
              }`}
            >
              {/* Badge */}
              {isCurrentGbti ? (
                <div className="inline-block px-3.5 py-1 rounded-full bg-[#c4b5fd] text-black text-xs font-bold tracking-tight mb-4">
                  당신의 GBTI 맞춤 추천 요금제
                </div>
              ) : currentPlan.badge ? (
                <div className="inline-block px-3.5 py-1 rounded-full bg-[#bae6fd] text-slate-950 text-xs font-bold tracking-tight mb-4">
                  {currentPlan.badge}
                </div>
              ) : null}

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-2xl font-extrabold text-black dark:text-white">
                    {currentPlan.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
                    {currentPlan.tagline}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-black dark:text-white font-mono tabular-nums">
                      {currentPrice === 0 ? '0원' : `₩${currentPrice.toLocaleString()}`}
                    </span>
                    {currentPrice > 0 && (
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">/월</span>
                    )}
                  </div>
                  {isAnnual && currentPrice > 0 && (
                    <div className="text-[11px] text-blue-600 dark:text-sky-300 font-semibold">
                      연간 결제 20% 절감
                    </div>
                  )}
                </div>
              </div>

              {/* Key Specs Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6 p-4 rounded-2xl bg-[#f7f7f5] dark:bg-neutral-800/60 border border-[#e6e6e6] dark:border-neutral-700/60 text-center">
                <div>
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400">클라우드 저장소</div>
                  <div className="text-sm font-bold text-black dark:text-white mt-0.5">{currentPlan.storage}</div>
                </div>
                <div>
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400">탑재 AI 엔진</div>
                  <div className="text-sm font-bold text-black dark:text-white mt-0.5 truncate">{currentModel.name}</div>
                </div>
                <div>
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400">AA 지능 / 속도</div>
                  <div className="text-sm font-bold text-black dark:text-white font-mono mt-0.5">
                    {currentModel.aaIntelligence}점 · {currentModel.speedTokPerSec}t/s
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400">컨텍스트 윈도우</div>
                  <div className="text-sm font-bold text-black dark:text-white font-mono mt-0.5">{currentPlan.contextWindow}</div>
                </div>
              </div>

              {/* Feature List */}
              <div className="space-y-3 mb-8">
                <div className="font-figma-mono text-[11px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                  포함된 핵심 구글 혜택
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentPlan.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                      <Check className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary Action Button - Solid Black Pill */}
              <button
                onClick={() => onOpenTrial(currentPlan.id)}
                className="w-full py-3.5 px-6 rounded-full text-xs sm:text-sm font-bold text-white bg-black hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>{currentPlan.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Quick Next Plan Arrow Button (as requested by user) */}
              <div className="mt-5 pt-4 border-t border-[#e6e6e6] dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                <button
                  onClick={handlePrevPlan}
                  className="flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronUp className="w-4 h-4" />
                  <span>▲ 이전 요금제 보기</span>
                </button>
                <span className="font-figma-mono">{activePlanIdx + 1} / {PRICING_PLANS.length}</span>
                <button
                  onClick={handleNextPlan}
                  className="flex items-center gap-1.5 font-bold text-black dark:text-white hover:underline cursor-pointer"
                >
                  <span>▼ 다음 요금제 나타나기</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. Grid 전체 펼쳐보기 모드 (데스크톱/한눈에 보기) */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 items-stretch">
            {PRICING_PLANS.map((plan) => {
              const isGbtiRecommended = activeRecommendId === plan.id;
              const isFeatured = plan.isPopular || isGbtiRecommended;
              const price = isAnnual ? plan.annualMonthlyPrice : plan.monthlyPrice;
              const planModel = getGeminiModelById(plan.primaryModelId);

              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative bg-white dark:bg-neutral-900 border ${
                    isGbtiRecommended
                      ? 'border-2 border-black dark:border-white shadow-xl'
                      : isFeatured
                      ? 'border-2 border-neutral-900 dark:border-neutral-200 shadow-xl'
                      : 'border-[#e6e6e6] dark:border-neutral-800 hover:border-black/30 dark:hover:border-white/30'
                  }`}
                >
                  {isGbtiRecommended ? (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#c4b5fd] text-black text-[11px] font-bold shadow-md whitespace-nowrap">
                      GBTI 맞춤 추천 플랜
                    </div>
                  ) : isFeatured ? (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#bae6fd] text-slate-950 text-[11px] font-bold shadow-md whitespace-nowrap">
                      가장 인기 · 1개월 무료 체험
                    </div>
                  ) : null}

                  <div>
                    <h3 className="text-lg font-bold text-black dark:text-white">{plan.name}</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-5 min-h-[32px] leading-tight">
                      {plan.tagline}
                    </p>

                    <div className="mb-6 pb-6 border-b border-[#e6e6e6] dark:border-neutral-800">
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl sm:text-4xl font-extrabold text-black dark:text-white font-mono tabular-nums">
                          {price === 0 ? '0원' : `₩${price.toLocaleString()}`}
                        </span>
                        {price > 0 && (
                          <span className="text-xs text-neutral-500 dark:text-neutral-400">/월</span>
                        )}
                      </div>
                      {isAnnual && price > 0 && (
                        <div className="text-[11px] text-blue-600 dark:text-sky-300 mt-1 font-semibold">
                          정가 ₩{plan.monthlyPrice.toLocaleString()} 대비 20% 절감
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 mb-6 text-xs">
                      <div className="flex items-center justify-between py-1 border-b border-[#f0f0ee] dark:border-neutral-800/60">
                        <span className="text-neutral-500 dark:text-neutral-400">클라우드 스토리지</span>
                        <strong className="text-black dark:text-white font-semibold">{plan.storage}</strong>
                      </div>
                      <div className="flex items-center justify-between py-1 border-b border-[#f0f0ee] dark:border-neutral-800/60">
                        <span className="text-neutral-500 dark:text-neutral-400">주력 Gemini 4</span>
                        <strong className="text-black dark:text-white font-semibold truncate max-w-[140px]">{planModel.name}</strong>
                      </div>
                      <div className="flex items-center justify-between py-1 border-b border-[#f0f0ee] dark:border-neutral-800/60">
                        <span className="text-neutral-500 dark:text-neutral-400">지능 / 출력 속도</span>
                        <strong className="text-black dark:text-white font-semibold font-mono">
                          {planModel.aaIntelligence}점 · {planModel.speedTokPerSec} tok/s
                        </strong>
                      </div>
                      <div className="flex items-center justify-between py-1 border-b border-[#f0f0ee] dark:border-neutral-800/60">
                        <span className="text-neutral-500 dark:text-neutral-400">컨텍스트 윈도우</span>
                        <strong className="text-black dark:text-white font-semibold font-mono">{plan.contextWindow}</strong>
                      </div>
                    </div>

                    <div className="space-y-2.5 mb-8">
                      <div className="font-figma-mono text-[11px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider mb-2">
                        포함된 핵심 혜택
                      </div>
                      {plan.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300 leading-snug">
                          <Check className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenTrial(plan.id)}
                    className={`w-full py-3 px-4 rounded-full text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                      isFeatured
                        ? 'bg-black hover:bg-neutral-800 text-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 shadow-md font-bold'
                        : 'bg-white dark:bg-neutral-800 hover:bg-[#f7f7f5] dark:hover:bg-neutral-700 text-black dark:text-white border border-[#e6e6e6] dark:border-neutral-700'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Detailed Spec Comparison Table Toggle */}
        <div className="text-center mb-8">
          <button
            onClick={() => setShowFullMatrix(!showFullMatrix)}
            className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors underline underline-offset-4 cursor-pointer"
          >
            {showFullMatrix ? '요금제 세부 스펙 비교표 접기 ▲' : '요금제별 전체 기능 상세 비교 매트릭스 보기 ▼'}
          </button>
        </div>

        {/* Detailed Spec Comparison Table */}
        {showFullMatrix && (
          <div className="rounded-2xl bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.08] p-6 overflow-x-auto shadow-2xl">
            <table className="w-full text-left text-xs min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/[0.08] text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4">기능 항목</th>
                  <th className="py-3 px-4">Gemini Free</th>
                  <th className="py-3 px-4">Google AI Plus</th>
                  <th className="py-3 px-4 text-blue-600 dark:text-blue-300 font-bold">Google AI Pro</th>
                  <th className="py-3 px-4">Google AI Ultra</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/[0.04] text-slate-700 dark:text-slate-300">
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">탑재 Gemini 4 모델</td>
                  <td className="py-3 px-4 font-mono">{getGeminiModelById('gemini-4-hydrogen').name} (170t/s)</td>
                  <td className="py-3 px-4 font-mono">{getGeminiModelById('gemini-4-hydrogen').name} 우선</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-300 font-bold font-mono">{getGeminiModelById('gemini-4-neon').name} (AA 61점)</td>
                  <td className="py-3 px-4 font-mono">{getGeminiModelById('gemini-4-carbon').name} (장문 96.2%)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Google One 저장용량</td>
                  <td className="py-3 px-4">15 GB 기본</td>
                  <td className="py-3 px-4">400 GB (26배)</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-300 font-bold">5 TB (330배 대용량)</td>
                  <td className="py-3 px-4">30 TB+ 무제한급</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">가족 공유 지원</td>
                  <td className="py-3 px-4 text-slate-400">미지원</td>
                  <td className="py-3 px-4">최대 5명 공유</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-300 font-bold">최대 5명 완전 공유</td>
                  <td className="py-3 px-4">엔터프라이즈 계정 공유</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Gmail / Docs / Slides 내장</td>
                  <td className="py-3 px-4 text-slate-400">미지원</td>
                  <td className="py-3 px-4">기본 텍스트 지원</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-300 font-bold">사이드패널 전체 기능 완전 내장</td>
                  <td className="py-3 px-4">전체 내장 + 커스텀 워크플로우</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">NotebookLM Pro 한도</td>
                  <td className="py-3 px-4">소스 50개 제한</td>
                  <td className="py-3 px-4">소스 100개</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-300 font-bold">소스 300개 + 오디오 무제한</td>
                  <td className="py-3 px-4">엔터프라이즈 팀 공유</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">최대 컨텍스트 윈도우</td>
                  <td className="py-3 px-4 font-mono">32K</td>
                  <td className="py-3 px-4 font-mono">128K</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-300 font-mono font-bold">1,000,000 (100만)</td>
                  <td className="py-3 px-4 font-mono">2,000,000 (200만)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Google Colab & Jules 코딩 에이전트</td>
                  <td className="py-3 px-4 text-slate-400">미지원</td>
                  <td className="py-3 px-4 text-slate-400">미지원</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-300">기본 에이전트 모드</td>
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">A100 200 Units + Jules 무제한</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Deep Research 심층 리서치 에이전트</td>
                  <td className="py-3 px-4 text-slate-400">미지원</td>
                  <td className="py-3 px-4 text-slate-400">미지원</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-300 font-bold">무제한 심층 학술 리포트</td>
                  <td className="py-3 px-4">최우선 대기열 실행</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
