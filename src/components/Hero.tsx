import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { getGeminiModelById } from '../data/geminiModels';

interface HeroProps {
  onOpenTrial: (planId?: string) => void;
  onScrollToQuiz: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTrial, onScrollToQuiz }) => {
  return (
    <section className="relative pt-28 pb-20 overflow-hidden bg-white dark:bg-[#000000] text-black dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-12">
          {/* Figma Mono Eyebrow */}
          <div className="inline-flex items-center gap-2 font-figma-mono text-xs text-neutral-500 dark:text-neutral-400 mb-4 tracking-widest">
            <span>NEXT-GENERATION INTELLIGENCE</span>
            <span aria-hidden="true">·</span>
            <span className="text-black dark:text-white font-semibold">GOOGLE ONE AI PREMIUM</span>
          </div>

          {/* Figma Display-XL Headline */}
          <h1 className="font-display-tight text-4xl sm:text-6xl lg:text-7xl font-light text-black dark:text-white mb-6 tracking-tight" style={{ textWrap: 'balance' }}>
            생각의 속도로 현실이 되는 AI, <br className="hidden sm:inline" />
            <span className="font-bold underline decoration-neutral-300 dark:decoration-neutral-700 underline-offset-8">
              Gemini Advanced
            </span>
          </h1>

          <p className="text-base sm:text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto leading-relaxed mb-8 font-normal" style={{ textWrap: 'balance' }}>
            구글의 최상위 AI 모델부터 NotebookLM 오디오 팟캐스트, 5TB 대용량 클라우드, 그리고 Gmail과 Docs 내장 연동까지. 단 하나의 구독으로 지적 생산성을 극대화하세요.
          </p>

          {/* Figma Pill Buttons (button-primary & button-secondary) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={onScrollToQuiz}
              className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-white bg-black dark:bg-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-white dark:text-black" />
              <span>GBTI (젬비티아이) 검사 시작 (3분)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onOpenTrial('pro')}
              className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-black dark:text-white bg-white dark:bg-neutral-900 border border-[#e6e6e6] dark:border-neutral-700 hover:border-black dark:hover:border-white rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>1개월 무료 체험 바로가기</span>
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-neutral-500 dark:text-neutral-400 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1ea64a]" />
              언제든 위약금 없이 해지 가능
            </span>
            <span aria-hidden="true">·</span>
            <span>첫 달 ₩0원 무료 체험</span>
            <span aria-hidden="true">·</span>
            <span>가족 5인 스토리지 공유</span>
          </div>
        </div>

        {/* Stageshow Faux UI Product Stage */}
        <div className="relative max-w-5xl mx-auto mt-6">
          {/* Top-Right Floating Satellite Card: NotebookLM Audio Overview */}
          <div className="hidden sm:flex absolute -top-5 right-4 z-20 items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-900/95 dark:bg-[#121622]/95 border border-sky-400/30 text-white shadow-xl shadow-black/40 backdrop-blur-md">
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-sky-400 flex items-center justify-center font-bold text-xs">
              🎙️
            </div>
            <div>
              <div className="text-[11px] font-semibold text-sky-300 flex items-center gap-1.5">
                <span>NotebookLM Audio Overview</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <div className="text-[10px] text-slate-300">
                184p 보고서 → 14분 심층 팟캐스트 브리핑 생성 완료
              </div>
            </div>
          </div>

          {/* Main Stage Window */}
          <div className="rounded-2xl overflow-hidden border border-slate-300/80 dark:border-white/[0.12] bg-white dark:bg-[#0b0e14] shadow-2xl shadow-blue-900/10 dark:shadow-black/70">
            {/* macOS Chrome Header */}
            <div className="px-4 py-3 bg-slate-100 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/[0.07] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-black/20 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-black/20 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-black/20 inline-block"></span>
              </div>

              {/* URL Capsule */}
              <div className="hidden md:flex items-center gap-2 px-4 py-1 rounded-full bg-slate-200/70 dark:bg-black/40 border border-slate-300 dark:border-white/10 text-[11px] text-slate-600 dark:text-slate-300 font-mono">
                <span className="text-emerald-500">🔒</span>
                <span>gemini.google.com/app/gemini-4-neon</span>
              </div>

              {/* Model & Latency Chip */}
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-sky-300 text-[11px] font-medium font-mono">
                  {getGeminiModelById('gemini-4-neon').name} · {getGeminiModelById('gemini-4-neon').speedTokPerSec} tok/s
                </span>
              </div>
            </div>

            {/* Window Content: Authentic Reasoning & Multimodal Canvas */}
            <div className="p-5 sm:p-7 space-y-4 text-left">
              {/* Document Source Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-xs">
                <span className="text-rose-500 font-bold">PDF</span>
                <span className="text-slate-800 dark:text-slate-200 font-medium">2026_글로벌_기술전략_보고서.pdf</span>
                <span className="text-slate-400 text-[11px] font-mono">184p · 428,000 토큰 인덱싱됨</span>
              </div>

              {/* User Prompt */}
              <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-500/20 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                "이 184페이지 보고서 전체의 3분기 실적과 2026 신규 R&D 투자 리스크를 크로스체크해서, 경영진 보고용 실행 로드맵 3가지로 압축해줘."
              </div>

              {/* Reasoning Trace (Stageshow selective realism) */}
              <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 px-1">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
                <span>Thinking for 1.8s: Section 4.2 Capex 수치와 각주 12번 재무 리스크 교차 검증 완료</span>
              </div>

              {/* AI Structured Synthesis Response */}
              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="text-blue-500">📋</span>
                    <span>경영진 브리핑: 2026 핵심 R&D 및 인프라 실행 로드맵</span>
                  </h4>
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded">
                    신뢰도 99.4%
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                  <div className="p-3 rounded-lg bg-white dark:bg-black/30 border border-slate-200 dark:border-white/5 space-y-1">
                    <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase">1. 하이브리드 전환</span>
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      온디바이스 AI 분산으로 클라우드 인프라 비용 <strong className="text-slate-900 dark:text-white">-34.2%</strong> 절감
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-white dark:bg-black/30 border border-slate-200 dark:border-white/5 space-y-1">
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">2. 글로벌 규제 대응</span>
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      EU AI Act 기준 감사 로깅 파이프라인 3분기 내 즉시 배포 가능
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-white dark:bg-black/30 border border-slate-200 dark:border-white/5 space-y-1">
                    <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase">3. Workspace 연동</span>
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      Google Docs 및 Slides 발표자료 4K 자동 동기화 준비 완료
                    </p>
                  </div>
                </div>

                {/* In-Line Action Toolbar */}
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs border-t border-slate-200 dark:border-white/[0.04]">
                  <span className="text-[11px] text-slate-400">원클릭 내보내기:</span>
                  <span className="px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-300 text-[11px] font-medium border border-blue-200 dark:border-blue-500/20">
                    Google Docs로 내보내기 ↗
                  </span>
                  <span className="px-2.5 py-1 rounded bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-300 text-[11px] font-medium border border-purple-200 dark:border-purple-500/20">
                    Slides 발표 슬라이드 생성
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-Left Floating Satellite Card: Workspace Copilot */}
          <div className="hidden sm:flex absolute -bottom-4 left-4 z-20 items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-900/95 dark:bg-[#121622]/95 border border-purple-400/30 text-white shadow-xl shadow-black/40 backdrop-blur-md">
            <span className="text-xs">✨</span>
            <span className="text-[11px] text-slate-200">
              <strong className="text-purple-300 font-semibold">Gmail In-Line:</strong> 파트너사 회신 메일 초안 3초 만에 자동 완성됨
            </span>
          </div>

          {/* Bottom-Right Satellite Tag */}
          <div className="hidden md:flex absolute -bottom-3 right-6 z-20 items-center gap-1.5 text-[10px] font-mono text-slate-400 bg-black/60 px-2.5 py-1 rounded-md border border-white/10 backdrop-blur-sm">
            <span>⚡ 428,000 / 2,000,000 토큰 소비됨</span>
          </div>
        </div>

        {/* 4 Quantitative Proof Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mt-8">
          <div className="p-5 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.07] shadow-sm dark:shadow-none">
            <div className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 font-mono tabular-nums mb-1">
              1,000,000+
            </div>
            <div className="text-xs font-semibold text-slate-900 dark:text-white mb-0.5">토큰 컨텍스트 윈도우</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">책 30권 분량 또는 1시간 영상을 한 번에 이해</div>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.07] shadow-sm dark:shadow-none">
            <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono tabular-nums mb-1">
              5 TB
            </div>
            <div className="text-xs font-semibold text-slate-900 dark:text-white mb-0.5">Google One 스토리지</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">무료 대비 330배 용량, 가족 5인 공유 포함</div>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.07] shadow-sm dark:shadow-none">
            <div className="text-2xl font-extrabold text-purple-600 dark:text-purple-400 font-mono tabular-nums mb-1">
              In-Line
            </div>
            <div className="text-xs font-semibold text-slate-900 dark:text-white mb-0.5">Workspace 완전 내장</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Gmail, Docs, Slides, Sheets 화면 내 즉시 호출</div>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.07] shadow-sm dark:shadow-none">
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums mb-1">
              300 개
            </div>
            <div className="text-xs font-semibold text-slate-900 dark:text-white mb-0.5">NotebookLM Pro 소스</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">무제한 대화형 오디오 팟캐스트 생성</div>
          </div>
        </div>
      </div>
    </section>
  );
};
