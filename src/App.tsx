import React, { useState, useEffect } from 'react';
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
import { PersonaResult } from './types';

export default function App() {
  const [isTrialOpen, setIsTrialOpen] = useState<boolean>(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('pro');
  const [gbtiPersona, setGbtiPersona] = useState<PersonaResult | null>(null);

  // Theme state: dark (default) or light
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('gemini_theme');
      if (savedTheme) return savedTheme === 'dark';
    }
    return true; // default dark mode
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

  const handleOpenTrial = (planId: string = 'pro') => {
    setSelectedPlanId(planId);
    setIsTrialOpen(true);
  };

  const scrollToQuiz = () => {
    const el = document.getElementById('test');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPricing = (planId: string = 'pro') => {
    setSelectedPlanId(planId);
    const el = document.getElementById('pricing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen bg-white dark:bg-[#0a0c10] text-black dark:text-white flex flex-col selection:bg-black selection:text-white pb-24 transition-colors duration-200 ${isDarkMode ? 'dark' : ''}`}>
      {/* 1. Navigation Bar with Dark/Light Toggle */}
      <Navbar
        onOpenTrial={handleOpenTrial}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      {/* 2. Main Content Flow */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenTrial={handleOpenTrial}
          onScrollToQuiz={scrollToQuiz}
        />

        {/* 2. 풀모션 3D 인터랙티브 섹션: AI 엔진 5대 개념 조종석 & 벤치마크 라이브 트랙 */}
        <GeminiTechArena />

        {/* 3. 요금제에서 쓸 수 있는 구글 핵심 기능들 (벤토 그리드) */}
        <BentoGrid />

        {/* 4. 실시간 인터랙티브 시뮬레이터 (샌드박스) */}
        <LiveSandbox />

        {/* 5. 직무별 맞춤 실전 워크플로우 */}
        <PersonaWorkflows />

        {/* 6. 제미나이 제외 비AI 구글 부가 혜택 시각적 그래프 & 인포그래픽 비교 목차 */}
        <div id="google-perks">
          <GooglePerksVisualComparison />
        </div>

        {/* 7. AI 요금제 잘못 써서 피눈물 흘린 5인 스크롤 독백 + 자극 멘트 & 요금제 결제 CTA */}
        <TopRegretPrologue
          onOpenTrial={handleOpenTrial}
          onScrollToPricing={() => scrollToPricing('pro')}
        />

        {/* 8. GBTI (젬비티아이) 진단 테스트 & 결과 */}
        <AITypeTest
          onOpenTrial={handleOpenTrial}
          onScrollToPricing={scrollToPricing}
          onResultCalculated={(p) => setGbtiPersona(p)}
        />

        {/* 9. 이런 요금들은 어때요? (화살표 네비게이션 창 & 공식 요금제) */}
        <PricingSection
          onOpenTrial={handleOpenTrial}
          highlightedPlanId={selectedPlanId}
          gbtiResultPersona={gbtiPersona}
        />

        {/* 10. FAQ Accordion */}
        <FAQSection />
      </main>

      {/* 3. Quiet Editorial Footer */}
      <footer className="border-t border-[#e6e6e6] dark:border-neutral-800 py-12 bg-[#f7f7f5] dark:bg-black/40 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#e6e6e6] dark:border-neutral-800">
            <div>
              <span className="text-base font-bold text-black dark:text-white tracking-tight">
                Google Gemini Advanced
              </span>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 max-w-sm">
                구글의 최상위 AI 모델, 5TB Google One 스토리지, 그리고 지메일 및 문서 완전 내장 생산성 플랫폼.
              </p>
            </div>

            <nav className="flex flex-wrap items-center gap-6 text-xs text-neutral-600 dark:text-neutral-400">
              <a href="#test" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                GBTI 테스트
              </a>
              <a href="#pricing" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                요금제
              </a>
              <a href="#google-perks" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                비AI 혜택 비교
              </a>
              <a href="#tech-arena" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                3D 테크 아레나
              </a>
              <a href="#features" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                핵심 기능
              </a>
              <a href="#sandbox" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                시뮬레이터
              </a>
              <a href="#faq" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                FAQ
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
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
