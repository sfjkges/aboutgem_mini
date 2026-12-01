import React, { useState } from 'react';
import { QUIZ_QUESTIONS, PERSONA_RESULTS } from '../data/mockData';
import { getGeminiModelById, GBTI_MODEL_MAPPING } from '../data/geminiModels';
import { PersonaResult } from '../types';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Share2,
  Check,
  CheckCircle2,
  Zap,
  BookOpen,
  HelpCircle,
  Eye,
  X,
} from 'lucide-react';

interface AITypeTestProps {
  onOpenTrial: (planId?: string) => void;
  onScrollToPricing?: (planId: string) => void;
  onResultCalculated?: (persona: PersonaResult) => void;
}

export const AITypeTest: React.FC<AITypeTestProps> = ({
  onOpenTrial,
  onScrollToPricing,
  onResultCalculated,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [resultPersona, setResultPersona] = useState<PersonaResult | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [showCatalogModal, setShowCatalogModal] = useState<boolean>(false);
  const [selectedCatalogPersona, setSelectedCatalogPersona] = useState<PersonaResult | null>(null);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentStep];

  const handleSelectOption = (targetScore: Record<string, number>) => {
    const updatedScores = { ...scores };
    Object.entries(targetScore).forEach(([key, value]) => {
      updatedScores[key] = (updatedScores[key] || 0) + value;
    });
    setScores(updatedScores);

    if (currentStep < totalQuestions - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Calculate final result
      setIsAnalyzing(true);
      setTimeout(() => {
        let maxKey = 'pro';
        let maxVal = -1;

        const candidates = [
          'midnight',
          'inbox',
          'architect',
          'creator',
          'minimalist',
          'slide',
          'audio',
          'hoarder',
          'singularity',
          'nomad',
        ];

        candidates.forEach((key) => {
          const val = updatedScores[key] || 0;
          if (val > maxVal) {
            maxVal = val;
            maxKey = key;
          }
        });

        const computedPersona = PERSONA_RESULTS[maxKey] || PERSONA_RESULTS['midnight'];
        setResultPersona(computedPersona);
        if (onResultCalculated) {
          onResultCalculated(computedPersona);
        }
        setIsAnalyzing(false);
      }, 1200);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setScores({});
    setResultPersona(null);
    setIsAnalyzing(false);
  };

  const handleCopyShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <section id="test" className="py-20 relative px-4 sm:px-6">
      <div className="max-w-5xl mx-auto rounded-[32px] bg-[#c5b0f4] text-black p-6 sm:p-12 border border-black/10 shadow-sm relative overflow-hidden">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-white font-figma-mono text-[11px] font-medium tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>GBTI DIAGNOSTIC · AI PSYCHOLOGY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight leading-tight">
            당신의 GBTI (젬비티아이) 유형은?
          </h2>
          <p className="text-neutral-800 text-sm sm:text-base mt-2 font-normal" style={{ textWrap: 'balance' }}>
            성격, 작업 스타일, 데이터 저장 습관까지 분석해 딱 맞는 <strong>추천 요금제</strong>와 <strong>구글 기능 120% 뽕뽑기 치트키</strong>를 처방해 드립니다.
          </p>
        </div>

        {/* 1. Analyzing Screen */}
        {isAnalyzing && (
          <div className="rounded-2xl bg-white text-black border border-black/10 p-12 text-center shadow-lg">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#c5b0f4]/30 border border-black/20 flex items-center justify-center text-black animate-spin">
              <Sparkles className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-black mb-2">
              답변 데이터 분석 중...
            </h3>
            <p className="text-sm text-neutral-600 max-w-md mx-auto">
              당신의 일상 패턴, 스트레스 요인, 구글 워크스페이스 및 클라우드 사용 성향을 매핑하고 있습니다.
            </p>
            <div className="w-48 h-1.5 bg-neutral-200 rounded-full mx-auto mt-6 overflow-hidden">
              <div className="h-full bg-black animate-pulse w-full" />
            </div>
          </div>
        )}

        {/* 2. Question View */}
        {!isAnalyzing && !resultPersona && (
          <div className="rounded-2xl bg-white text-black border border-black/10 p-6 sm:p-10 shadow-lg">
            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs font-medium text-neutral-500 mb-2">
                <span className="font-figma-mono font-bold text-black">
                  QUESTION {currentStep + 1} / {totalQuestions}
                </span>
                <span className="text-black font-semibold font-mono">
                  {Math.round(((currentStep + 1) / totalQuestions) * 100)}% 완료
                </span>
              </div>
              <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-black transition-all duration-300 rounded-full"
                  style={{
                    width: `${((currentStep + 1) / totalQuestions) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Question Title */}
            <div className="mb-8">
              <span className="font-figma-mono text-[11px] font-bold text-neutral-500 uppercase tracking-widest block mb-2">
                {currentQuestion.situation}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-black leading-snug">
                Q{currentStep + 1}. {currentQuestion.question}
              </h3>
            </div>

            {/* Options List */}
            <div className="space-y-3 mb-8">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(option.targetScore)}
                  className="w-full text-left p-4 sm:p-5 rounded-2xl bg-white hover:bg-neutral-50 border border-neutral-300 hover:border-black transition-all duration-150 group cursor-pointer shadow-sm hover:shadow"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-neutral-100 group-hover:bg-black group-hover:text-white border border-neutral-200 text-xs font-mono font-bold text-neutral-800 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-black leading-snug mb-1">
                        {option.text}
                      </p>
                      <p className="text-xs text-neutral-500 font-normal">
                        {option.subtext}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Step navigation actions */}
            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              {currentStep > 0 ? (
                <button
                  onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                  className="text-xs font-semibold text-neutral-600 hover:text-black flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>이전 질문</span>
                </button>
              ) : (
                <div />
              )}

              <button
                onClick={() => setShowCatalogModal(true)}
                className="text-xs font-semibold text-neutral-600 hover:text-black flex items-center gap-1 transition-colors cursor-pointer underline underline-offset-4"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>10가지 전체 유형 미리보기</span>
              </button>
            </div>
          </div>
        )}

        {/* 3. Result Persona Screen */}
        {!isAnalyzing && resultPersona && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-white text-black border border-black/10 p-6 sm:p-10 shadow-xl relative overflow-hidden">
              {/* Persona Header Lockup */}
              <div className="text-center pb-8 border-b border-neutral-200">
                <div className="text-5xl mb-3">{resultPersona.emoji}</div>
                <div className="inline-block px-3 py-1 rounded-full bg-neutral-100 border border-neutral-300 font-figma-mono text-[11px] font-bold text-black mb-2">
                  {resultPersona.badge}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-1">
                  {resultPersona.title}
                </h3>
                <p className="font-figma-mono text-xs text-neutral-500 tracking-wider mb-4">
                  {resultPersona.englishTitle}
                </p>

                {/* Relatable Quote */}
                <div className="max-w-md mx-auto p-4 rounded-xl bg-[#f7f7f5] border border-[#e6e6e6] text-sm italic font-medium text-neutral-800">
                  {resultPersona.quote}
                </div>

                {/* Trait Tags */}
                <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                  {resultPersona.traits.map((t) => (
                    <span
                      key={t}
                      className="text-xs text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full font-medium border border-neutral-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Persona Deep Analysis (팩폭 해설) */}
              <div className="py-6 border-b border-neutral-200">
                <h4 className="font-figma-mono text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-black" />
                  <span>작업 성향 정밀 분석</span>
                </h4>
                <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-normal">
                  {resultPersona.analysisText}
                </p>

                <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-[#c8e6cd]/60 border border-black/10 text-black">
                    <span className="text-neutral-600 block text-[11px] mb-0.5">환상의 파트너</span>
                    <strong className="text-black font-bold text-xs sm:text-sm">
                      {resultPersona.compatibilityBest}
                    </strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#efd4d4]/60 border border-black/10 text-black">
                    <span className="text-neutral-600 block text-[11px] mb-0.5">파멸의 상극</span>
                    <strong className="text-black font-bold text-xs sm:text-sm">
                      {resultPersona.compatibilityWorst}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Recommended Subscription & Matched Gemini 4 Model Banner in Figma Cream Ground */}
              {(() => {
                const matchedModelId =
                  GBTI_MODEL_MAPPING[resultPersona.id] || resultPersona.recommendedModelId;
                const matchedModel = getGeminiModelById(matchedModelId);
                return (
                  <div className="py-6 border-b border-neutral-200 flex flex-col gap-5 bg-[#f4ecd6] -mx-6 sm:-mx-10 px-6 sm:px-10 border-t border-black/5">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <span className="font-figma-mono text-[11px] font-bold text-neutral-600 uppercase tracking-wider block mb-1">
                          RECOMMENDED PLAN & GEMINI 4 ENGINE
                        </span>
                        <div className="text-xl font-bold text-black flex flex-wrap items-center gap-2">
                          <span>{resultPersona.recommendedPlanName}</span>
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-black text-white font-figma-mono">
                            {matchedModel.name}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-700 mt-1 font-normal">
                          성향 맞춤 엔진: <strong>{matchedModel.roleTitle}</strong> — {matchedModel.description}
                        </p>
                      </div>

                      <button
                        onClick={() => onOpenTrial(resultPersona.recommendedPlanId)}
                        className="px-6 py-3 text-xs font-bold text-white bg-black hover:bg-neutral-800 rounded-full transition-all shrink-0 cursor-pointer shadow-md active:scale-95"
                      >
                        추천 요금제 즉시 시작하기
                      </button>
                    </div>

                    {/* Matched Gemini 4 Specs Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-black/10 text-xs">
                      <div className="p-2.5 rounded-xl bg-white/80 border border-black/10">
                        <span className="text-[10px] font-figma-mono text-neutral-500 block">AA 지능</span>
                        <strong className="text-sm font-bold text-black font-mono">{matchedModel.aaIntelligence}점</strong>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/80 border border-black/10">
                        <span className="text-[10px] font-figma-mono text-neutral-500 block">출력 속도</span>
                        <strong className="text-sm font-bold text-black font-mono">{matchedModel.speedTokPerSec} tok/s</strong>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/80 border border-black/10">
                        <span className="text-[10px] font-figma-mono text-neutral-500 block">장문 맥락</span>
                        <strong className="text-sm font-bold text-black font-mono">
                          {matchedModel.longContext !== null ? `${matchedModel.longContext}%` : matchedModel.longContextNote}
                        </strong>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/80 border border-black/10">
                        <span className="text-[10px] font-figma-mono text-neutral-500 block">API 단가</span>
                        <strong className="text-sm font-bold text-black font-mono">{matchedModel.priceLabel}</strong>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Cheat Codes: 구글 기능 120% 뽑아먹기 비법 */}
              <div className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-500 dark:text-purple-400" />
                    <span>이 요금제에서 구글 기능 120% 뽑아먹는 치트키</span>
                  </h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400">실전 꿀팁 3선</span>
                </div>

                <div className="space-y-3.5">
                  {resultPersona.cheatCodes.map((cheat, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-300 font-mono flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
                          {cheat.toolName}
                        </span>
                        <span className="text-[11px] text-slate-400 dark:text-slate-500">
                          치트키 0{idx + 1}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-200">
                        {cheat.action}
                      </p>
                      <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-black/50 border border-slate-200 dark:border-white/[0.04] text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                        💡 <strong className="text-purple-600 dark:text-purple-300">실전 활용법:</strong>{' '}
                        {cheat.proTip}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bridge to Pricing Section: "이런 요금들은 어때요?" */}
              <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-blue-100/70 via-purple-100/70 to-indigo-100/70 dark:from-blue-950/60 dark:via-purple-950/60 dark:to-indigo-950/60 border border-purple-300 dark:border-purple-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>GBTI 결과 맞춤 플랜</span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                    이런 요금들은 어때요?
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-lg">
                    당신의 작업 스타일에 최적화된 <strong className="text-blue-700 dark:text-white underline">{resultPersona.recommendedPlanName}</strong>을 비롯해, 구글의 전체 요금제(Free · Plus · Pro · Ultra)를 아래 비교표에서 바로 확인해 보세요!
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (onScrollToPricing) {
                      onScrollToPricing(resultPersona.recommendedPlanId);
                    } else {
                      onOpenTrial(resultPersona.recommendedPlanId);
                    }
                  }}
                  className="px-6 py-3.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-full shadow-lg shadow-blue-600/30 transition-all transform hover:-translate-y-0.5 flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0"
                >
                  <span>이런 요금들은 어때요? 비교표 보기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Share and Restart actions */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-8 pt-6 border-t border-white/[0.08]">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-4 py-2 text-xs text-slate-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>테스트 다시하기</span>
                </button>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setShowCatalogModal(true)}
                    className="w-full sm:w-auto px-4 py-2 text-xs text-slate-300 hover:text-white bg-white/[0.05] rounded-lg border border-white/10 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>전체 10개 유형 도감</span>
                  </button>

                  <button
                    onClick={handleCopyShare}
                    className="w-full sm:w-auto px-4 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-purple-600/30"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>링크 복사 완료!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>결과 공유하기</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Catalog Modal: 10 Types Showcase */}
      {showCatalogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#11141c] border border-white/10 rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>Gemini AI 페르소나 10대 유형 도감</span>
                </h3>
                <p className="text-xs text-slate-400">
                  클릭하면 해당 유형의 상세 분석과 추천 요금제 치트키를 확인할 수 있습니다.
                </p>
              </div>
              <button
                onClick={() => {
                  setShowCatalogModal(false);
                  setSelectedCatalogPersona(null);
                }}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {selectedCatalogPersona ? (
                <div className="space-y-4">
                  <button
                    onClick={() => setSelectedCatalogPersona(null)}
                    className="text-xs text-blue-400 hover:underline flex items-center gap-1 cursor-pointer mb-2"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>전체 목록으로 돌아가기</span>
                  </button>

                  <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-4xl">{selectedCatalogPersona.emoji}</span>
                      <div>
                        <span className="text-xs text-purple-300 font-semibold">
                          {selectedCatalogPersona.badge}
                        </span>
                        <h4 className="text-xl font-bold text-white">
                          {selectedCatalogPersona.title}
                        </h4>
                        <p className="text-xs text-slate-400 font-mono">
                          {selectedCatalogPersona.englishTitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                      {selectedCatalogPersona.analysisText}
                    </p>

                    <div className="p-3 rounded-lg bg-blue-950/30 border border-blue-500/20 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="text-xs text-blue-300 font-semibold">추천 요금제 & 매칭 모델</div>
                        <div className="text-sm font-bold text-white">
                          {selectedCatalogPersona.recommendedPlanName}
                        </div>
                      </div>
                      <div className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/10 text-emerald-300 border border-white/10">
                        {getGeminiModelById(GBTI_MODEL_MAPPING[selectedCatalogPersona.id] || selectedCatalogPersona.recommendedModelId).name} · {getGeminiModelById(GBTI_MODEL_MAPPING[selectedCatalogPersona.id] || selectedCatalogPersona.recommendedModelId).speedTokPerSec} tok/s
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold text-white">구글 기능 120% 뽑아먹기:</div>
                      {selectedCatalogPersona.cheatCodes.map((c, i) => (
                        <div key={i} className="text-xs text-slate-300 p-2.5 rounded bg-black/40">
                          <strong className="text-blue-300">{c.toolName}:</strong> {c.proTip}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {Object.values(PERSONA_RESULTS).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedCatalogPersona(item)}
                      className="p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] hover:border-purple-500/30 text-left transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-3xl shrink-0">{item.emoji}</span>
                        <div>
                          <span className="text-[11px] text-purple-400 font-semibold block">
                            {item.badge}
                          </span>
                          <div className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-slate-400 truncate max-w-[220px]">
                            추천: {item.recommendedPlanName}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
