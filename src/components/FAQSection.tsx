import React, { useState } from 'react';
import { FAQS } from '../data/mockData';
import { ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-12 sm:py-16 relative px-4 sm:px-6">
      <div className="max-w-4xl mx-auto rounded-[32px] bg-gradient-to-br from-[#e0f2fe] to-[#ede9fe] dark:from-[#0d1526] dark:to-[#16122d] text-slate-950 dark:text-white p-6 sm:p-12 border border-[#bae6fd] dark:border-indigo-500/30 shadow-sm relative overflow-hidden transition-colors">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black dark:bg-[#c4b5fd] text-white dark:text-black font-figma-mono text-[11px] font-medium tracking-wider mb-3">
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
            자주 묻는 질문
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-sm mt-2 font-normal">
            Google AI 구독과 기능에 대해 궁금한 점을 빠르게 확인하세요.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-[#090d16] text-slate-950 dark:text-white border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors shadow-sm"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-white/[0.03]"
                >
                  <span className="text-sm sm:text-base font-bold leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600 dark:text-sky-300' : 'text-slate-500'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 font-normal">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
