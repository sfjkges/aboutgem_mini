import React from 'react';
import { ChevronDown } from 'lucide-react';

interface CollapsibleSectionProps {
  id?: string;
  indexLabel: string;
  title: string;
  summary: string;
  accentTone?: 'sky' | 'blue' | 'lavender';
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

export const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  id,
  indexLabel,
  title,
  summary,
  accentTone = 'blue',
  isOpen,
  onToggle,
  children,
}) => {
  const pillStyle =
    accentTone === 'lavender'
      ? 'bg-[#ede9fe] text-[#4c1d95] dark:bg-[#231b42] dark:text-[#ddd6fe] border-[#ddd6fe] dark:border-[#6d28d9]/40'
      : accentTone === 'sky'
      ? 'bg-[#e0f2fe] text-[#0c4a6e] dark:bg-[#0f253a] dark:text-[#bae6fd] border-[#bae6fd] dark:border-[#0284c7]/40'
      : 'bg-[#dbeafe] text-[#1e3a8a] dark:bg-[#132042] dark:text-[#bfdbfe] border-[#bfdbfe] dark:border-[#2563eb]/40';

  return (
    <div
      id={id}
      className="scroll-mt-20 border-t border-slate-200/80 dark:border-slate-800/80 transition-colors"
    >
      {/* Compact Collapsible Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-3">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className={`w-full text-left rounded-2xl px-4 sm:px-6 py-3.5 sm:py-4 border transition-all flex items-center justify-between gap-4 cursor-pointer group ${
            isOpen
              ? 'bg-slate-50/90 dark:bg-[#0b0f19] border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/60'
              : 'bg-slate-50/60 dark:bg-[#080b12] border-slate-200/90 dark:border-slate-800/90 hover:bg-[#eff6ff]/70 dark:hover:bg-[#0f172a] hover:border-blue-300 dark:hover:border-indigo-500/40'
          }`}
        >
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border shrink-0 whitespace-nowrap ${pillStyle}`}
            >
              {indexLabel}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <h2 className="text-sm sm:text-base font-extrabold text-black dark:text-white tracking-tight truncate">
                  {title}
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate hidden md:inline">
                  {summary}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate md:hidden mt-0.5">
                {summary}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-block text-xs font-semibold text-blue-700 dark:text-sky-300 whitespace-nowrap">
              {isOpen ? '섹션 접기' : '펼쳐보기'}
            </span>
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                isOpen
                  ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-sky-300'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 group-hover:border-blue-300'
              }`}
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </span>
          </div>
        </button>
      </div>

      {/* Section Content Body */}
      {isOpen && <div className="pb-4">{children}</div>}
    </div>
  );
};
