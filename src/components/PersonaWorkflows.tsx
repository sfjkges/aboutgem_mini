import React, { useState } from 'react';
import { WORK_PERSONAS } from '../data/mockData';
import { GraduationCap, Terminal, Briefcase, Video, Clock } from 'lucide-react';

export const PersonaWorkflows: React.FC = () => {
  const [activePersonaId, setActivePersonaId] = useState<string>('student');

  const current = WORK_PERSONAS.find((p) => p.id === activePersonaId) || WORK_PERSONAS[0];

  const getIcon = (id: string) => {
    switch (id) {
      case 'student':
        return <GraduationCap className="w-4 h-4" />;
      case 'developer':
        return <Terminal className="w-4 h-4" />;
      case 'office':
        return <Briefcase className="w-4 h-4" />;
      case 'creator':
      default:
        return <Video className="w-4 h-4" />;
    }
  };

  return (
    <section className="py-12 sm:py-16 relative px-4 sm:px-6">
      <div className="max-w-6xl mx-auto rounded-[32px] bg-[#ede9fe] dark:bg-[#131127] text-slate-950 dark:text-white p-6 sm:p-12 border border-[#ddd6fe] dark:border-violet-500/30 shadow-sm relative overflow-hidden transition-colors">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black dark:bg-[#c4b5fd] text-white dark:text-black font-figma-mono text-[11px] font-medium tracking-wider mb-3">
            <span>TAILORED PRODUCTIVITY WORKFLOWS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
            직무별 맞춤형 실전 생산성 혁신
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-sm mt-2 font-normal">
            어떤 분야에서 일하든, 하루 평균 2~4시간의 반복 작업을 단번에 덜어냅니다.
          </p>
        </div>

        {/* Persona Tabs as Pills */}
        <div className="flex items-center justify-center gap-2 mb-8 overflow-x-auto pb-2">
          {WORK_PERSONAS.map((item) => {
            const isActive = item.id === activePersonaId;
            return (
              <button
                key={item.id}
                onClick={() => setActivePersonaId(item.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-black dark:bg-[#7dd3fc] text-white dark:text-black shadow-sm'
                    : 'bg-white dark:bg-white/10 text-slate-900 dark:text-white border border-slate-300 dark:border-white/15 hover:border-blue-500'
                }`}
              >
                {getIcon(item.id)}
                <span>{item.role}</span>
              </button>
            );
          })}
        </div>

        {/* Persona Card Showcase */}
        <div className="rounded-2xl bg-white dark:bg-[#090d16] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100 dark:border-white/[0.06]">
            <div>
              <span className="text-xs font-semibold text-violet-700 dark:text-violet-300 uppercase tracking-wide">
                {current.badge}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                {current.role}을 위한 핵심 워크플로우
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {current.primaryTools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[#e0f2fe] dark:bg-sky-500/15 text-blue-800 dark:text-sky-300 border border-[#bae6fd] dark:border-sky-500/25"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08]">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                기존의 비효율 (Pain Point)
              </span>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {current.painPoint}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#e0f2fe]/70 dark:bg-sky-950/35 border border-[#bae6fd] dark:border-sky-500/25">
              <span className="text-xs font-bold text-blue-700 dark:text-sky-300 block mb-1">
                Gemini 도입 솔루션 (Solution)
              </span>
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                {current.solution}
              </p>
            </div>
          </div>

          {/* Quantitative Before vs After */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              실제 소요 시간 비교 (Before vs After)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {current.beforeVsAfter.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white">
                      {item.task}
                    </span>
                    <span className="text-xs font-bold text-blue-700 dark:text-sky-300 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.savedHours}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                    <div className="flex items-start gap-1.5">
                      <span className="text-slate-500 dark:text-slate-400 shrink-0 font-medium">이전:</span>
                      <span>{item.before}</span>
                    </div>
                    <div className="flex items-start gap-1.5 text-slate-900 dark:text-slate-100 font-medium">
                      <span className="text-blue-700 dark:text-sky-300 shrink-0">도입 후:</span>
                      <span>{item.after}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
