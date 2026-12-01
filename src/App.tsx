import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LiveSandbox } from './components/LiveSandbox';
import { BentoGrid } from './components/BentoGrid';
import { AITypeTest } from './components/AITypeTest';
import { PersonaWorkflows } from './components/PersonaWorkflows';
import { PricingSection } from './components/PricingSection';
import { GooglePerksVisualComparison } from './components/GooglePerksVisualComparison';
import { FAQSection } from './components/FAQSection';
import { StickyBottomBar } from './components/StickyBottomBar';
import { TrialModal } from './components/TrialModal';
import { TopRegretPrologue } from './components/TopRegretPrologue';
import { GeminiTechArena } from './components/GeminiTechArena';
import { CollapsibleSection } from './components/CollapsibleSection';
import { PersonaResult } from './types';

type SectionId =
  | 'prologue'
  | 'test'
  | 'pricing'
  | 'tech-arena'
  | 'sandbox'
  | 'features'
  | 'google-perks'
  | 'personas'
  | 'faq';

const INITIAL_OPEN_SECTIONS: Record<SectionId, boolean> = {
  prologue: true,
  test: true,
  pricing: true,
  'tech-arena': false,
  sandbox: false,
  features: false,
  'google-perks': false,
  personas: false,
  faq: false,
};

export default function App() {
  const [isTrialOpen, setIsTrialOpen] = useState<boolean>(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('pro');
  const [gbtiPersona, setGbtiPersona] = useState<PersonaResult | null>(null);
  const [openSections, setOpenSections] = useState<Record<SectionId, boolean>>(
    INITIAL_OPEN_SECTIONS
  );

  // Theme state: black (#000000, default) or pure white (#ffffff)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('gemini_theme');
      if (savedTheme) return savedTheme === 'dark';
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('gemini_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('gemini_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const toggleSection = (id: SectionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllSections = () => {
    setOpenSections({
      prologue: true,
      test: true,
      pricing: true,
      'tech-arena': true,
      sandbox: true,
      features: true,
      'google-perks': true,
      personas: true,
      faq: true,
    });
  };

  const collapseToCoreSections = () => {
    setOpenSections(INITIAL_OPEN_SECTIONS);
  };

  const navigateToSection = useCallback((sectionId: string, planId?: string) => {
    const typedId = sectionId as SectionId;
    if (planId) {
      setSelectedPlanId(planId);
    }
    setOpenSections((prev) => {
      if (prev[typedId] === undefined || prev[typedId]) return prev;
      return { ...prev, [typedId]: true };
    });
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  }, []);

  const handleOpenTrial = (planId: string = 'pro') => {
    setSelectedPlanId(planId);
    setIsTrialOpen(true);
  };

  const scrollToQuiz = () => {
    navigateToSection('test');
  };

  const scrollToPricing = (planId: string = 'pro') => {
    navigateToSection('pricing', planId);
  };

  const openCount = Object.values(openSections).filter(Boolean).length;
  const allExpanded = openCount === 9;

  return (
    <div
      className={`min-h-screen bg-white dark:bg-[#000000] text-black dark:text-white flex flex-col selection:bg-sky-200 selection:text-black pb-24 transition-colors duration-200 ${
        isDarkMode ? 'dark' : ''
      }`}
    >
      {/* 1. Navigation Bar with White/Black Toggle */}
      <Navbar
        onOpenTrial={handleOpenTrial}
        onNavigateSection={navigateToSection}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      {/* 2. Main Content Flow */}
      <main className="flex-1">
        {/* Hero */}
        <Hero onOpenTrial={handleOpenTrial} onScrollToQuiz={scrollToQuiz} />

        {/* Quiet Collapsible Guide & Quick Expand/Collapse Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-4">
          <div className="rounded-2xl bg-gradient-to-r from-[#eff6ff] via-[#f5f3ff] to-[#f0f9ff] dark:from-[#0b1220] dark:via-[#120f24] dark:to-[#0a1628] border border-sky-200/80 dark:border-slate-800 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
              <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-sky-200 dark:border-slate-700 font-mono font-bold text-blue-700 dark:text-sky-300">
                {openCount}/9 펼침
              </span>
              <span>
                핵심 3단계(문제 공감 → GBTI 추천 → 요금제)만 먼저 펼쳐져 있으며, 나머지 상세 섹션은 원할 때 눌러 열어볼 수 있습니다.
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={collapseToCoreSections}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  !allExpanded
                    ? 'bg-black text-white dark:bg-[#bae6fd] dark:text-black'
                    : 'bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300'
                }`}
              >
                핵심만 보기
              </button>
              <button
                type="button"
                onClick={expandAllSections}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  allExpanded
                    ? 'bg-black text-white dark:bg-[#c4b5fd] dark:text-black'
                    : 'bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                }`}
              >
                전체 9개 펼치기
              </button>
            </div>
          </div>
        </div>

        {/* 01. 문제 공감 프롤로그 (기본 펼침) */}
        <CollapsibleSection
          id="prologue"
          indexLabel="01 · 문제 공감"
          title="AI 요금제 잘못 써서 후회한 5가지 순간"
          summary="왜 지금 Gemini 4 생태계로 넘어와야 하는지 직관적인 실제 사례로 먼저 확인하세요."
          accentTone="sky"
          isOpen={openSections.prologue}
          onToggle={() => toggleSection('prologue')}
        >
          <TopRegretPrologue
            onOpenTrial={handleOpenTrial}
            onScrollToPricing={() => scrollToPricing('pro')}
          />
        </CollapsibleSection>

        {/* 02. GBTI 맞춤형 추천 (기본 펼침) */}
        <CollapsibleSection
          id="test"
          indexLabel="02 · GBTI 추천"
          title="1분 AI 성향 테스트 & 최적 Gemini 4 모델 매칭"
          summary="7문항으로 나의 작업 패턴을 분석해 가장 손해 보지 않는 요금제와 모델을 골라줍니다."
          accentTone="lavender"
          isOpen={openSections.test}
          onToggle={() => toggleSection('test')}
        >
          <AITypeTest
            onOpenTrial={handleOpenTrial}
            onScrollToPricing={scrollToPricing}
            onResultCalculated={(p) => setGbtiPersona(p)}
          />
        </CollapsibleSection>

        {/* 03. 요금제 비교 & 1개월 무료 체험 (기본 펼침) */}
        <CollapsibleSection
          id="pricing"
          indexLabel="03 · 요금제"
          title="요금제 한눈에 보기 & 공식 비교 매트릭스"
          summary="GBTI 추천 배지가 자동 반영된 월간·연간 플랜과 5TB Google One 혜택을 비교하세요."
          accentTone="blue"
          isOpen={openSections.pricing}
          onToggle={() => toggleSection('pricing')}
        >
          <PricingSection
            onOpenTrial={handleOpenTrial}
            highlightedPlanId={selectedPlanId}
            gbtiResultPersona={gbtiPersona}
          />
        </CollapsibleSection>

        {/* 04. 3D AI 엔진 조종석 & 벤치마크 운동회 (기본 접힘) */}
        <CollapsibleSection
          id="tech-arena"
          indexLabel="04 · 3D 아레나"
          title="Three.js 3D AI 엔진 조종석 & 벤치마크 운동회"
          summary="마우스로 돌리는 3D 5대 핵심 개념 모델링과 Gemini 4 모델별 실시간 레이스 트랙을 체험하세요."
          accentTone="sky"
          isOpen={openSections['tech-arena']}
          onToggle={() => toggleSection('tech-arena')}
        >
          <GeminiTechArena />
        </CollapsibleSection>

        {/* 05. 실시간 Gemini API 샌드박스 (기본 접힘) */}
        <CollapsibleSection
          id="sandbox"
          indexLabel="05 · 샌드박스"
          title="직접 프롬프트로 테스트하는 실시간 Gemini API 체험실"
          summary="Gmail 답장, Docs 기획서, Sheets 수식 자동화를 즉시 실행하고 결과를 복사할 수 있습니다."
          accentTone="lavender"
          isOpen={openSections.sandbox}
          onToggle={() => toggleSection('sandbox')}
        >
          <LiveSandbox />
        </CollapsibleSection>

        {/* 06. 구글 핵심 기능 벤토 그리드 (기본 접힘) */}
        <CollapsibleSection
          id="features"
          indexLabel="06 · 핵심 기능"
          title="Google Workspace, 100만 토큰, NotebookLM 통합 기능"
          summary="메일과 문서 내부 사이드바 통합부터 초대형 컨텍스트 창까지 핵심 기능을 모아봤습니다."
          accentTone="blue"
          isOpen={openSections.features}
          onToggle={() => toggleSection('features')}
        >
          <BentoGrid />
        </CollapsibleSection>

        {/* 07. 비AI 구글 부가 혜택 비교 (기본 접힘) */}
        <CollapsibleSection
          id="google-perks"
          indexLabel="07 · 비AI 혜택"
          title="AI 빼고도 본전 뽑는 5TB 스토리지 & YouTube·패밀리 혜택"
          summary="타사 AI 구독과 달리 Google One 5TB 클라우드와 YouTube Premium 제휴까지 함께 제공됩니다."
          accentTone="sky"
          isOpen={openSections['google-perks']}
          onToggle={() => toggleSection('google-perks')}
        >
          <GooglePerksVisualComparison />
        </CollapsibleSection>

        {/* 08. 직무별 워크플로우 Before/After (기본 접힘) */}
        <CollapsibleSection
          id="personas"
          indexLabel="08 · 직무 활용"
          title="기획자 · 개발자 · 마케터 · 대학원생 실전 Before / After"
          summary="내 직무에서 실제로 몇 시간씩 단축되는지 Before/After 실무 시나리오로 확인하세요."
          accentTone="lavender"
          isOpen={openSections.personas}
          onToggle={() => toggleSection('personas')}
        >
          <PersonaWorkflows />
        </CollapsibleSection>

        {/* 09. FAQ 자주 묻는 질문 (기본 접힘) */}
        <CollapsibleSection
          id="faq"
          indexLabel="09 · FAQ"
          title="자주 묻는 질문 (결제 · 해지 · 보안 · 가족 공유)"
          summary="무료 체험 해지, Google One 스토리지 공유, 워크스페이스 데이터 보호 정책을 안내합니다."
          accentTone="blue"
          isOpen={openSections.faq}
          onToggle={() => toggleSection('faq')}
        >
          <FAQSection />
        </CollapsibleSection>
      </main>

      {/* 3. Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 bg-slate-50/70 dark:bg-[#05070c] transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-base font-bold text-black dark:text-white tracking-tight">
                Google Gemini Advanced
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                구글의 최상위 AI 모델, 5TB Google One 스토리지, 그리고 지메일 및 문서 완전 내장 생산성 플랫폼.
              </p>
            </div>

            <nav className="flex flex-wrap items-center gap-5 text-xs text-slate-600 dark:text-slate-400">
              <button
                type="button"
                onClick={() => navigateToSection('prologue')}
                className="hover:text-blue-700 dark:hover:text-sky-300 transition-colors font-medium cursor-pointer"
              >
                공감 스토리
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('test')}
                className="hover:text-blue-700 dark:hover:text-sky-300 transition-colors font-medium cursor-pointer"
              >
                GBTI 테스트
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('pricing')}
                className="hover:text-blue-700 dark:hover:text-sky-300 transition-colors font-medium cursor-pointer"
              >
                요금제
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('tech-arena')}
                className="hover:text-blue-700 dark:hover:text-sky-300 transition-colors font-medium cursor-pointer"
              >
                3D 테크 아레나
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('sandbox')}
                className="hover:text-blue-700 dark:hover:text-sky-300 transition-colors font-medium cursor-pointer"
              >
                시뮬레이터
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('google-perks')}
                className="hover:text-blue-700 dark:hover:text-sky-300 transition-colors font-medium cursor-pointer"
              >
                비AI 혜택 비교
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('faq')}
                className="hover:text-blue-700 dark:hover:text-sky-300 transition-colors font-medium cursor-pointer"
              >
                FAQ
              </button>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div>
              © 2026 Google LLC. Google, Gemini, Gmail, Google Docs 및 Google One은 Google LLC의 상표입니다.
            </div>
            <div className="flex items-center gap-4">
              <span>개인정보처리방침</span>
              <span aria-hidden="true">·</span>
              <span>서비스 이용약관</span>
              <span aria-hidden="true">·</span>
              <span>Google One 고객센터</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Bar */}
      <StickyBottomBar onOpenTrial={handleOpenTrial} />

      {/* 1 Month Free Trial Modal */}
      <TrialModal
        isOpen={isTrialOpen}
        initialPlanId={selectedPlanId}
        onClose={() => setIsTrialOpen(false)}
      />
    </div>
  );
}
