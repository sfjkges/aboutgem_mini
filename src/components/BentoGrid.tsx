import React, { useState } from 'react';
import {
  Sparkles,
  Layers,
  Database,
  Cpu,
  FileSearch,
  ExternalLink,
} from 'lucide-react';

export const BentoGrid: React.FC = () => {
  // Interactive slider for Token Context Window
  const [tokenSliderValue, setTokenSliderValue] = useState<number>(1000); // in thousands (1M)

  // Calculations based on slider
  const bookCount = Math.round((tokenSliderValue / 1000) * 30);
  const videoMinutes = Math.round((tokenSliderValue / 1000) * 60);

  return (
    <section className="py-10 sm:py-14 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 font-figma-mono text-xs text-neutral-500 dark:text-neutral-400 mb-3 tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-black dark:text-white" />
            <span>INTEGRATED GOOGLE ECOSYSTEM</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-black dark:text-white tracking-tight leading-tight">
            구글의 모든 기술력이 하나로 연결되는 순간
          </h2>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm sm:text-base mt-3 font-normal" style={{ textWrap: 'balance' }}>
            단순한 챗봇 창을 벗어나, 매일 사용하는 업무 도구와 인프라 전반에서 지능형 에이전트가 완벽하게 통합 작동합니다.
          </p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Workspace In-Line (Large Span 2) */}
          <div className="lg:col-span-2 rounded-3xl bg-white dark:bg-neutral-900 border border-[#e6e6e6] dark:border-neutral-800 p-7 md:p-8 flex flex-col justify-between hover:border-black/30 dark:hover:border-white/30 transition-all duration-300 group shadow-sm">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-figma-mono text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5 uppercase tracking-wider font-semibold">
                  <Layers className="w-3.5 h-3.5 text-black dark:text-white" />
                  Workspace In-Line Integration
                </span>
                <span className="font-figma-mono text-[11px] text-neutral-400 dark:text-neutral-500">Gmail · Docs · Slides · Sheets</span>
              </div>
              <h3 className="text-2xl font-bold text-black dark:text-white mb-3">
                구글 워크스페이스 연쇄 성능 향상
              </h3>
              <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed max-w-xl">
                탭을 옮겨 다닐 필요 없이 지메일 메일 타래 요약, Docs 보고서 초안 생성, Slides 발표용 4K 비주얼 배치를 작업 화면 안에서 1초 만에 실행합니다.
              </p>
            </div>

            {/* Stageshow Faux UI Workspace In-Line Stage */}
            <div className="rounded-2xl overflow-hidden border border-[#e6e6e6] dark:border-neutral-700 relative w-full bg-[#f7f7f5] dark:bg-neutral-950 mt-2">
              {/* Workspace Window Header */}
              <div className="px-4 py-2.5 bg-white dark:bg-neutral-900 border-b border-[#e6e6e6] dark:border-neutral-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-black dark:bg-white"></span>
                  <span className="font-semibold text-black dark:text-white">Google Docs & Gmail In-Line Suite</span>
                </div>
                <span className="font-figma-mono text-[11px] text-neutral-400">Auto-saved to 5TB Cloud</span>
              </div>

              {/* Document + Gemini Side-Panel Viewport */}
              <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Left: Document text with inline Gemini diff */}
                <div className="md:col-span-2 p-4 rounded-xl bg-white dark:bg-neutral-900 border border-[#e6e6e6] dark:border-neutral-800 space-y-2.5 text-xs text-left">
                  <div className="font-figma-mono text-[11px] font-bold text-neutral-400 uppercase tracking-wide">
                    📄 2026_Enterprise_Q4_Strategy.gdoc
                  </div>
                  <p className="text-neutral-800 dark:text-neutral-200 leading-relaxed">
                    당사의 차세대 플랫폼 도입 이후 업무 파이프라인의 처리 속도가 획기적으로 개선되었습니다.{' '}
                    <span className="bg-[#dbeafe] text-blue-950 px-1.5 py-0.5 rounded font-medium">
                      Gemini가 추천한 3단계 자동화 모델을 적용하여 12시간 소요되던 데이터 검증을 4분으로 단축 완료.
                    </span>
                  </p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7f7f5] dark:bg-neutral-800 text-black dark:text-white text-[11px] font-medium border border-[#e6e6e6] dark:border-neutral-700">
                    <span>제안 수락하기 [Tab]</span>
                    <span className="text-neutral-400 text-[10px]">또는 ⌘Z</span>
                  </div>
                </div>

                {/* Right: Gmail In-Line Copilot Side-Panel */}
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-900 border border-[#e6e6e6] dark:border-neutral-800 space-y-2.5 text-left">
                  <div className="flex items-center justify-between text-[11px] text-black dark:text-white font-bold">
                    <span>Gmail Copilot</span>
                    <span className="text-sky-600 dark:text-sky-300 font-semibold font-figma-mono">LIVE</span>
                  </div>
                  <div className="text-[11px] text-neutral-600 dark:text-neutral-300 line-clamp-2">
                    "Sarah 이사에게 보낼 99.95% SLA 계약 회신 초안이 생성되었습니다."
                  </div>
                  <button
                    type="button"
                    className="w-full py-1.5 px-3 rounded-full bg-black text-white text-[11px] font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    메일에 바로 삽입
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Interactive 100만~200만 토큰 컨텍스트 게이지 (Span 1) */}
          <div className="rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] p-7 md:p-8 flex flex-col justify-between hover:border-purple-500/30 transition-all duration-300 shadow-md dark:shadow-none">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 flex items-center gap-1.5 uppercase tracking-wide">
                  <Database className="w-3.5 h-3.5" />
                  Infinite Context Memory
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">1M - 2M Tokens</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                100만 토큰 컨텍스트 윈도우
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed mb-6">
                책 수십 권 분량의 원문이나 1시간 분량의 강연 영상도 통째로 올려 한 번에 질문하고 요약할 수 있습니다.
              </p>

              {/* Interactive Token Simulator */}
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/[0.06] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400">분석 토큰 용량:</span>
                  <span className="text-sm font-bold text-purple-600 dark:text-purple-300 font-mono">
                    {tokenSliderValue >= 1000
                      ? `${(tokenSliderValue / 1000).toFixed(1)}M 토큰`
                      : `${tokenSliderValue}K 토큰`}
                  </span>
                </div>

                <input
                  type="range"
                  min="200"
                  max="2000"
                  step="100"
                  value={tokenSliderValue}
                  onChange={(e) => setTokenSliderValue(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
                />

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-white/[0.06] text-center">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-white/[0.02]">
                    <div className="text-lg font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                      {bookCount} 권
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">책 환산 분량</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-white/[0.02]">
                    <div className="text-lg font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                      {videoMinutes} 분
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">영상 통짜 분석</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-xs text-slate-500 dark:text-slate-400">
              💡 <strong className="text-slate-700 dark:text-slate-300">실시간 체감:</strong> 논문 10편을 드래그 앤 드롭해도 첫 줄부터 끝 줄까지 오차 없이 각주를 추적합니다.
            </div>
          </div>

          {/* Card 3: NotebookLM Pro (Span 1) */}
          <div className="rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] p-7 md:p-8 flex flex-col justify-between hover:border-sky-400/40 transition-all duration-300 group shadow-md dark:shadow-none">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-sky-600 dark:text-sky-300 flex items-center gap-1.5 uppercase tracking-wide">
                  <FileSearch className="w-3.5 h-3.5" />
                  NotebookLM Pro
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Audio Overview</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                나만의 맞춤형 오디오 팟캐스트
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed mb-4">
                전공 서적과 리포트를 올리면 두 명의 AI 호스트가 대화하며 핵심 맥락을 짚어주는 팟캐스트 브리핑을 생성합니다.
              </p>

              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 relative aspect-[4/3] w-full bg-slate-950 mb-3">
                <img
                  src={`${import.meta.env.BASE_URL}assets/images/notebooklm_audio_overview_1793686886947.jpg`}
                  alt="NotebookLM Audio Overview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400">
              <strong className="text-sky-600 dark:text-sky-300 font-semibold">Pro 업그레이드:</strong> 소스 300개 대폭 확장 & 무제한 생성
            </div>
          </div>

          {/* Card 4: Jules AI 코딩 에이전트 & Colab (Large Span 2) */}
          <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] p-7 md:p-8 flex flex-col justify-between hover:border-blue-500/30 transition-all duration-300 group shadow-md dark:shadow-none">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5 uppercase tracking-wide">
                  <Cpu className="w-3.5 h-3.5" />
                  Jules Coding Agent & Colab
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">GPU A100 / V100 200 Compute Units</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                Jules 자율 코딩 에이전트 & Colab 연동
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed max-w-xl">
                수만 줄 레거시 코드베이스의 숨겨진 버그를 탐지하고, 단위 테스트를 실행하여 PR(Pull Request)을 자동 생성합니다. 클라우드 고성능 GPU로 딥러닝 모델을 즉시 가동하세요.
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 relative aspect-[16/9] w-full bg-slate-950 mt-2">
              <img
                src={`${import.meta.env.BASE_URL}assets/images/jules_colab_coding_1793686886188.jpg`}
                alt="Jules AI Coding Agent and Colab"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-5">
                <div className="text-xs text-slate-200">
                  <span className="font-semibold text-white">Automated Refactoring:</span> 비동기 DB 세션 풀 메모리 누수 68% 절감 패치 자동 적용
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
