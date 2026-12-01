import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';

interface StickyBottomBarProps {
  onOpenTrial: (planId?: string) => void;
}

export const StickyBottomBar: React.FC<StickyBottomBarProps> = ({ onOpenTrial }) => {
  const [isVisible, setIsVisible] = useState<boolean>(true);

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Promotional trial banner"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#050811]/95 backdrop-blur-md text-black dark:text-white border-t border-slate-200 dark:border-slate-800 px-4 py-3 sm:px-6 shadow-xl transition-colors"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-figma-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#e0f2fe] dark:bg-[#132042] text-blue-800 dark:text-sky-300 font-semibold shrink-0">
            SPECIAL OFFER
          </span>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 truncate">
            <strong className="text-black dark:text-white font-bold">Gemini Advanced</strong> 첫 달 ₩0원으로 최상위 모델과 5TB 클라우드를 경험하세요.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => onOpenTrial('pro')}
            className="px-5 py-2 text-xs font-bold text-white bg-black dark:bg-[#c4b5fd] dark:text-black hover:bg-slate-800 dark:hover:bg-[#ddd6fe] rounded-full shadow-sm transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-95"
          >
            <span>지금 시작하기</span>
            <ArrowRight className="w-3 h-3" />
          </button>
          <button
            onClick={() => setIsVisible(false)}
            aria-label="배너 닫기"
            className="w-7 h-7 rounded-full text-slate-400 hover:text-black dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
