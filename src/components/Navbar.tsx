import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface NavbarProps {
  onOpenTrial: (planId?: string) => void;
  onNavigateSection: (sectionId: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenTrial,
  onNavigateSection,
  isDarkMode,
  onToggleTheme,
}) => {
  const navItems = [
    { id: 'prologue', label: '공감 스토리' },
    { id: 'test', label: 'GBTI 진단', highlight: true },
    { id: 'pricing', label: '요금제' },
    { id: 'tech-arena', label: '3D 테크 아레나' },
    { id: 'sandbox', label: '샌드박스' },
    { id: 'google-perks', label: '비AI 혜택' },
    { id: 'faq', label: 'FAQ' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#000000]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <a
          href="#"
          className="text-base font-bold tracking-tight text-black dark:text-white whitespace-nowrap shrink-0 flex items-center gap-2 group"
        >
          <span className="group-hover:opacity-80 transition-opacity">
            Google Gemini
          </span>
          <span className="font-figma-mono text-[10px] px-2 py-0.5 rounded-full bg-[#ede9fe] dark:bg-[#1e1b3a] text-[#4c1d95] dark:text-[#ddd6fe] font-semibold">
            Advanced
          </span>
        </a>

        {/* Clean Single-Line Nav Links (Auto-expands collapsible sections on click) */}
        <nav className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-slate-600 dark:text-slate-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateSection(item.id)}
              className={`hover:text-blue-700 dark:hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                item.highlight
                  ? 'font-bold text-blue-700 dark:text-sky-300'
                  : ''
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Theme Switch (White / Black) + Primary Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onToggleTheme}
            aria-label={isDarkMode ? '하양 배경으로 전환' : '검정 배경으로 전환'}
            className="px-2.5 sm:px-3 h-9 rounded-full bg-slate-100 hover:bg-[#e0f2fe] dark:bg-slate-900 dark:hover:bg-[#132042] text-black dark:text-white flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-200 dark:border-slate-700 text-xs font-medium whitespace-nowrap"
            title={isDarkMode ? '하양 배경으로 전환' : '검정 배경으로 전환'}
          >
            {isDarkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-sky-300" />
                <span className="hidden sm:inline text-[11px] text-sky-200">하양</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden sm:inline text-[11px] text-indigo-700">검정</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('test')}
            className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold text-blue-900 dark:text-sky-100 bg-[#e0f2fe] dark:bg-[#132042] border border-[#bae6fd] dark:border-blue-800/60 hover:border-blue-500 rounded-full transition-all cursor-pointer whitespace-nowrap"
          >
            GBTI 검사
          </button>

          <button
            onClick={() => onOpenTrial('pro')}
            className="px-4 py-2 text-xs font-semibold text-white bg-black dark:bg-[#c4b5fd] dark:text-black hover:bg-slate-800 dark:hover:bg-[#ddd6fe] rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm active:scale-95"
          >
            1개월 무료 체험
          </button>
        </div>
      </div>
    </header>
  );
};
