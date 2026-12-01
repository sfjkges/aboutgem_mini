import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface NavbarProps {
  onOpenTrial: (planId?: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenTrial,
  isDarkMode,
  onToggleTheme,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#000000]/95 backdrop-blur-md border-b border-[#e6e6e6] dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between gap-6">
        {/* Figma Wordmark with mono taxonomy tag */}
        <a
          href="#"
          className="text-base font-bold tracking-tight text-black dark:text-white whitespace-nowrap shrink-0 flex items-center gap-2 group"
        >
          <span className="group-hover:opacity-80 transition-opacity">
            Google Gemini
          </span>
          <span className="font-figma-mono text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white font-medium">
            Advanced
          </span>
        </a>

        {/* Figma Editorial Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-neutral-600 dark:text-neutral-300">
          <a
            href="#test"
            className="hover:text-black dark:hover:text-white transition-colors whitespace-nowrap shrink-0 font-semibold text-black dark:text-white flex items-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff3d8b]"></span>
            <span>GBTI 진단</span>
          </a>
          <a
            href="#pricing"
            className="hover:text-black dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            요금제
          </a>
          <a
            href="#google-perks"
            className="hover:text-black dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            비AI 혜택 비교
          </a>
          <a
            href="#tech-arena"
            className="hover:text-black dark:hover:text-white transition-colors whitespace-nowrap shrink-0 font-semibold text-black dark:text-white"
          >
            3D 테크 아레나
          </a>
          <a
            href="#features"
            className="hover:text-black dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            핵심 기능
          </a>
          <a
            href="#sandbox"
            className="hover:text-black dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            시뮬레이터
          </a>
          <a
            href="#faq"
            className="hover:text-black dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
        </nav>

        {/* Figma Pill Action Pair & Circular Theme Icon */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onToggleTheme}
            aria-label={isDarkMode ? '라이트 모드로 전환' : '다크 모드로 전환'}
            className="w-9 h-9 rounded-full bg-[#f7f7f5] hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-black dark:text-white flex items-center justify-center transition-colors cursor-pointer border border-[#e6e6e6] dark:border-neutral-700"
            title={isDarkMode ? '라이트 모드' : '다크 모드'}
          >
            {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-neutral-700" />}
          </button>

          <a
            href="#test"
            className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold text-black dark:text-white bg-white dark:bg-neutral-900 border border-[#e6e6e6] dark:border-neutral-700 hover:border-black dark:hover:border-white rounded-full transition-all cursor-pointer whitespace-nowrap"
          >
            GBTI 검사
          </a>

          <button
            onClick={() => onOpenTrial('pro')}
            className="px-4 py-2 text-xs font-semibold text-white bg-black dark:bg-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm active:scale-95"
          >
            1개월 무료 체험
          </button>
        </div>
      </div>
    </header>
  );
};
