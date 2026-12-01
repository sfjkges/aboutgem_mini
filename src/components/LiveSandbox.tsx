import React, { useState, useEffect } from 'react';
import { SANDBOX_TABS } from '../data/mockData';
import { GEMINI_MODELS, getGeminiModelById, GeminiModelId } from '../data/geminiModels';
import {
  BookOpen,
  Mail,
  Code2,
  Sparkles,
  Play,
  Pause,
  Copy,
  Check,
  Volume2,
  Send,
  Loader2,
  RotateCcw,
} from 'lucide-react';

interface LiveResponseState {
  text: string;
  source: 'preset' | 'live-api' | 'fallback';
  latencyMs?: number;
  modelUsed?: string;
}

export const LiveSandbox: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>('notebooklm');
  const [copied, setCopied] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [audioSpeed, setAudioSpeed] = useState<number>(1);
  const [gmailTone, setGmailTone] = useState<'polite' | 'casual' | 'firm'>('polite');

  const currentTab = SANDBOX_TABS.find((t) => t.id === activeTabId) || SANDBOX_TABS[0];
  const [selectedModelId, setSelectedModelId] = useState<GeminiModelId>(currentTab.modelId);
  const [customPrompt, setCustomPrompt] = useState<string>(currentTab.userPrompt);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [liveResponse, setLiveResponse] = useState<LiveResponseState | null>(null);

  useEffect(() => {
    setSelectedModelId(currentTab.modelId);
    setCustomPrompt(currentTab.userPrompt);
    setLiveResponse(null);
  }, [currentTab.id, currentTab.modelId, currentTab.userPrompt]);

  const activeModel = getGeminiModelById(selectedModelId);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildSimulationFallback = (promptText: string): string => {
    const trimmed = promptText.trim();
    if (!trimmed || trimmed === currentTab.userPrompt.trim()) {
      return currentTab.aiResponseContent;
    }

    return `[${activeModel.name} 시뮬레이션 모범 답안 — ${currentTab.category}]

• 입력 프롬프트 분석: "${trimmed}"
• 적용 엔진 특성: ${activeModel.roleTitle} (AA 지능 ${activeModel.aaIntelligence}점 · ${activeModel.speedTokPerSec} tok/s)

1. 핵심 요약 및 구조화
   - 요청하신 주제의 핵심 맥락과 실행 제약 조건을 3단계로 분해하여 정리했습니다.
   - ${activeModel.longContext !== null ? `장문 맥락 ${activeModel.longContext}% 정밀도로` : '초고속 스트리밍 파이프라인으로'} 앞뒤 문맥 누락 없이 답변을 구성했습니다.

2. 즉시 실행 가능한 액션 플랜
   - [Step 1] 구글 워크스페이스(Docs / Gmail / Colab)에 해당 초안 구조를 바로 삽입해 보세요.
   - [Step 2] 필요 시 추가 조건(대상 독자, 분량, 출력 형식)을 덧붙여 한 번 더 정교화할 수 있습니다.

✓ API 키가 미연결된 프리뷰 환경에서도 중단 없이 모범 시뮬레이션 응답이 안전하게 출력되었습니다.`;
  };

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const promptToSend = customPrompt.trim();
    if (!promptToSend || isGenerating) return;

    setIsGenerating(true);
    const startedAt = performance.now();

    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/gemini/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptToSend,
          category: currentTab.category,
          requestedModelName: activeModel.name,
        }),
      });

      const elapsed = Math.round(performance.now() - startedAt);
      if (!res.ok) {
        setLiveResponse({
          text: buildSimulationFallback(promptToSend),
          source: 'fallback',
          latencyMs: elapsed,
          modelUsed: `${activeModel.name} (시뮬레이션)`,
        });
        return;
      }

      const data = (await res.json()) as {
        ok?: boolean;
        fallback?: boolean;
        text?: string;
        model?: string;
      };

      if (data.ok && data.text) {
        setLiveResponse({
          text: data.text,
          source: 'live-api',
          latencyMs: elapsed,
          modelUsed: data.model || 'gemini-4-hydrogen',
        });
      } else {
        setLiveResponse({
          text: buildSimulationFallback(promptToSend),
          source: 'fallback',
          latencyMs: elapsed,
          modelUsed: `${activeModel.name} (시뮬레이션)`,
        });
      }
    } catch {
      const elapsed = Math.round(performance.now() - startedAt);
      setLiveResponse({
        text: buildSimulationFallback(promptToSend),
        source: 'fallback',
        latencyMs: elapsed,
        modelUsed: `${activeModel.name} (시뮬레이션)`,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'BookOpen':
        return <BookOpen className="w-4 h-4" />;
      case 'Mail':
        return <Mail className="w-4 h-4" />;
      case 'Code2':
        return <Code2 className="w-4 h-4" />;
      case 'Sparkles':
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const getGmailContent = () => {
    if (gmailTone === 'casual') {
      return `[친근한 파트너십 톤]\n"Hi Sarah, Thanks for sending this over! We're totally good with the 99.95% SLA as long as the bi-weekly maintenance windows are locked in. Let's do a quick 15-min sync next Tuesday at 10 AM KST to wrap this up! Best,"`;
    }
    if (gmailTone === 'firm') {
      return `[단호한 계약 조건 명시 톤]\n"Dear Sarah, Regarding Section 4.2, our technical infrastructure can commit to 99.95% SLA strictly under the condition that maintenance windows occur bi-weekly with 48h prior notice. If aligned, please confirm for next Tuesday 10:00 AM KST meeting."`;
    }
    return `[기본 정중한 비즈니스 톤]\n"Dear Sarah, Thank you for the detailed feedback on Section 4.2. Our engineering team reviewed the SLA metrics and we are confident in aligning on 99.95% provided maintenance windows are scheduled bi-weekly. Let’s convene next Tuesday at 10:00 AM KST via Google Meet to finalize the addendum."`;
  };

  const activeCopyText = liveResponse
    ? liveResponse.text
    : currentTab.id === 'gmail'
    ? getGmailContent()
    : currentTab.aiResponseContent;

  return (
    <section className="py-10 sm:py-14 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 font-figma-mono text-xs text-neutral-500 dark:text-neutral-400 mb-3 tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-black dark:text-white" />
            <span>INTERACTIVE LIVE SANDBOX · GEMINI API</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-black dark:text-white tracking-tight leading-tight">
            말로 설명하는 것보다 직접 경험하는 1초
          </h2>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm mt-3 font-normal">
            프롬프트를 직접 입력하거나 프리셋을 선택해 전송하면 Gemini API가 실시간으로 응답을 생성합니다.
          </p>
        </div>

        {/* Sandbox Window Frame with Stageshow Chrome */}
        <div className="relative bg-white dark:bg-[#0c0f17] border border-[#e6e6e6] dark:border-neutral-800 rounded-3xl overflow-hidden shadow-xl">
          {/* Window Chrome Header */}
          <div className="px-5 py-3 bg-[#f7f7f5] dark:bg-white/[0.03] border-b border-[#e6e6e6] dark:border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-300 dark:bg-sky-400/70 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-blue-300 dark:bg-blue-400/70 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-violet-300 dark:bg-violet-400/70 inline-block"></span>
              <span className="ml-2 font-figma-mono text-[11px] text-neutral-400">gemini-sandbox-workspace.app</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs text-neutral-500">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: activeModel.color }}
              ></span>
              <span className="font-figma-mono text-[11px] text-neutral-700 dark:text-neutral-300">
                Engine: {activeModel.name} ({activeModel.speedTokPerSec} tok/s · AA {activeModel.aaIntelligence}점)
              </span>
            </div>
          </div>

          {/* Top Bar with Tabs - Figma Pill Buttons */}
          <div className="p-3 bg-white dark:bg-neutral-900 border-b border-[#e6e6e6] dark:border-neutral-800 flex items-center justify-between gap-3 overflow-x-auto">
            <div className="flex items-center gap-1.5 shrink-0">
              {SANDBOX_TABS.map((tab, idx) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTabId(tab.id);
                      setIsPlayingAudio(false);
                    }}
                    className={`px-4 py-1.5 text-xs rounded-full flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-black text-white shadow-sm font-semibold'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:bg-[#f7f7f5] dark:hover:bg-neutral-800'
                    }`}
                  >
                    {renderIcon(tab.iconName)}
                    <span>{tab.label}</span>
                    <span className="text-[10px] opacity-60 font-figma-mono hidden md:inline">⌘{idx + 1}</span>
                  </button>
                );
              })}
            </div>
            <div className="font-figma-mono text-[11px] text-neutral-400 shrink-0 hidden lg:block">
              LIVE API & FALLBACK READY
            </div>
          </div>

          {/* Sandbox Body */}
          <div className="p-6 md:p-8 space-y-6">
            {/* Gemini 4 Engine Selector Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#f7f7f5] dark:bg-white/[0.03] border border-[#e6e6e6] dark:border-white/[0.06]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-figma-mono text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mr-1">
                  ACTIVE ENGINE:
                </span>
                {GEMINI_MODELS.filter((m) => !m.isLegacy).map((model) => {
                  const isSelected = model.id === activeModel.id;
                  return (
                    <button
                      key={model.id}
                      onClick={() => setSelectedModelId(model.id)}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                          : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-[#e6e6e6] dark:border-neutral-700 hover:border-black dark:hover:border-white'
                      }`}
                    >
                      {model.name}
                    </button>
                  );
                })}
              </div>
              <div className="font-figma-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                단가 {activeModel.priceLabel} · {activeModel.roleTitle}
              </div>
            </div>

            {/* Interactive Prompt Form */}
            <form
              onSubmit={handleGenerate}
              className="bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/[0.08] rounded-2xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Send className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>직접 프롬프트 입력 및 실시간 Gemini 전송</span>
                </span>
                <span className="text-[11px] text-slate-500 font-mono">
                  {currentTab.category}
                </span>
              </div>

              <textarea
                rows={2}
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Gemini에게 물어볼 질문이나 작업을 직접 입력해 보세요..."
                className="w-full rounded-xl bg-white dark:bg-neutral-900 border border-[#e6e6e6] dark:border-neutral-700 px-3.5 py-2.5 text-sm text-black dark:text-white placeholder-neutral-400 focus:outline-none focus:border-black dark:focus:border-white transition-colors resize-none"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCustomPrompt(currentTab.userPrompt);
                    setLiveResponse(null);
                  }}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium text-neutral-600 dark:text-neutral-300 bg-white dark:bg-neutral-800 border border-[#e6e6e6] dark:border-neutral-700 hover:border-black dark:hover:border-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>예시 프롬프트 초기화</span>
                </button>

                <button
                  type="submit"
                  disabled={isGenerating || !customPrompt.trim()}
                  className="px-5 py-2 rounded-full text-xs font-bold text-white bg-black dark:bg-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:opacity-50 transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Gemini 응답 생성 중...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>실시간 Gemini 생성 요청</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* AI Output Card */}
            <div className="bg-slate-50/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-5 md:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200 dark:border-white/[0.06]">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {liveResponse
                          ? liveResponse.source === 'live-api'
                            ? 'Gemini 실시간 생성 응답'
                            : 'Gemini 시뮬레이션 모범 답안'
                          : currentTab.aiResponseTitle}
                      </h4>
                      {liveResponse && (
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                            liveResponse.source === 'live-api'
                              ? 'bg-[#e0f2fe] text-blue-800 border border-[#bae6fd] dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30'
                              : 'bg-[#ede9fe] text-violet-900 border border-[#ddd6fe] dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30'
                          }`}
                        >
                          {liveResponse.source === 'live-api'
                            ? `LIVE API · ${liveResponse.latencyMs}ms`
                            : `FALLBACK SIMULATION · ${liveResponse.latencyMs}ms`}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {currentTab.tags.map((tag, idx) => (
                        <React.Fragment key={tag}>
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <span>{tag}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(activeCopyText)}
                    className="px-3.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-200/70 dark:bg-white/[0.05] hover:bg-slate-300/70 dark:hover:bg-white/[0.1] rounded-full border border-slate-300 dark:border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-blue-600 dark:text-sky-300" />
                        <span>복사됨</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>내용 복사</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* If user submitted a live prompt (either Live API or graceful Fallback), render it cleanly */}
              {liveResponse ? (
                <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-black/50 border border-[#e6e6e6] dark:border-white/10 text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed whitespace-pre-line font-normal">
                  {liveResponse.text}
                </div>
              ) : (
                <>
                  {/* Dynamic Interactive Widgets per category */}
                  {currentTab.id === 'notebooklm' && (
                    <div className="space-y-4">
                      <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line font-normal">
                        {currentTab.aiResponseContent}
                      </div>

                      {/* Interactive Audio Overview Player */}
                      <div className="mt-4 p-4 rounded-xl bg-slate-100 dark:bg-black/50 border border-blue-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                          <button
                            onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                            className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/30 transition-transform active:scale-95 cursor-pointer"
                          >
                            {isPlayingAudio ? (
                              <Pause className="w-4 h-4" />
                            ) : (
                              <Play className="w-4 h-4 ml-0.5" />
                            )}
                          </button>
                          <div>
                            <div className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                              <Volume2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                              <span>딥러닝 팟캐스트 브리핑 (Audio Overview)</span>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              {isPlayingAudio ? '재생 중 · 03:42 / 14:15' : '일시정지됨 · 14분 트랙'}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 h-6">
                          {[12, 24, 16, 28, 20, 10, 26, 18, 22, 14, 25, 17].map((h, i) => (
                            <div
                              key={i}
                              className={`w-1 rounded-full transition-all duration-300 ${
                                isPlayingAudio ? 'bg-blue-500 dark:bg-blue-400' : 'bg-slate-300 dark:bg-slate-700'
                              }`}
                              style={{
                                height: isPlayingAudio ? `${Math.max(6, h * (i % 2 === 0 ? 1.2 : 0.8))}px` : '6px',
                              }}
                            />
                          ))}
                        </div>

                        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                          <span>배속:</span>
                          {[1, 1.25, 1.5].map((speed) => (
                            <button
                              key={speed}
                              onClick={() => setAudioSpeed(speed)}
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono cursor-pointer ${
                                audioSpeed === speed
                                  ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 font-semibold'
                                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                              }`}
                            >
                              {speed}x
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {currentTab.id === 'gmail' && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="text-slate-600 dark:text-slate-400">답장 톤 조정:</span>
                        <button
                          onClick={() => setGmailTone('polite')}
                          className={`px-3 py-1 rounded-full text-xs transition-colors cursor-pointer ${
                            gmailTone === 'polite'
                              ? 'bg-black text-white dark:bg-white dark:text-black font-medium'
                              : 'bg-slate-200/70 dark:bg-white/[0.05] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          정중한 비즈니스 톤
                        </button>
                        <button
                          onClick={() => setGmailTone('casual')}
                          className={`px-3 py-1 rounded-full text-xs transition-colors cursor-pointer ${
                            gmailTone === 'casual'
                              ? 'bg-black text-white dark:bg-white dark:text-black font-medium'
                              : 'bg-slate-200/70 dark:bg-white/[0.05] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          친근한 파트너십 톤
                        </button>
                        <button
                          onClick={() => setGmailTone('firm')}
                          className={`px-3 py-1 rounded-full text-xs transition-colors cursor-pointer ${
                            gmailTone === 'firm'
                              ? 'bg-black text-white dark:bg-white dark:text-black font-medium'
                              : 'bg-slate-200/70 dark:bg-white/[0.05] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          명확한 단호한 톤
                        </button>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/[0.06] text-xs font-mono text-slate-800 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                        {getGmailContent()}
                      </div>
                    </div>
                  )}

                  {currentTab.id === 'coding' && (
                    <div className="space-y-2 font-mono text-xs">
                      <div className="flex items-center justify-between px-3 py-1.5 rounded-t-lg bg-slate-800 dark:bg-[#1a1f2c] border border-slate-700 dark:border-white/10 border-b-0 text-[11px] text-slate-300">
                        <div className="flex items-center gap-2">
                          <span className="text-blue-400">🐍</span>
                          <span className="font-semibold text-white">live_gemini_agent.py</span>
                          <span className="text-slate-500">· Python 3.12 · {activeModel.name} Backend</span>
                        </div>
                        <span className="text-sky-300 font-semibold">
                          Executed ({activeModel.speedTokPerSec} tok/s)
                        </span>
                      </div>

                      <div className="p-4 rounded-b-xl bg-slate-900 dark:bg-black/80 border border-slate-800 dark:border-white/[0.08] overflow-x-auto text-slate-200 leading-relaxed shadow-inner flex gap-4">
                        <div className="text-slate-500 select-none text-right font-mono pr-2 border-r border-slate-700/60">
                          {currentTab.aiResponseContent.split('\n').map((_, i) => (
                            <div key={i}>{String(i + 1).padStart(2, '0')}</div>
                          ))}
                        </div>
                        <pre className="text-sky-300 dark:text-sky-200 font-mono flex-1 overflow-x-auto whitespace-pre">
                          {currentTab.aiResponseContent}
                        </pre>
                      </div>
                    </div>
                  )}

                  {currentTab.id === 'visual' && (
                    <div className="space-y-4">
                      <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                        {currentTab.aiResponseContent}
                      </div>
                      <div className="rounded-xl overflow-hidden border border-slate-300 dark:border-white/10 relative aspect-[16/9] max-h-64 w-full bg-slate-950 group">
                        <img
                          src={`${import.meta.env.BASE_URL}assets/images/gemini_advanced_hero_1793686884938.jpg`}
                          alt="Multimodal visual preview"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 text-[10px] text-sky-300 font-mono border border-white/10 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                          <span>Imagen 3 Ultra · Seed: 849201 · 1.4s 렌더링</span>
                        </div>
                        <div className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-lg bg-black/80 text-[11px] text-slate-200 font-mono border border-white/10 flex items-center justify-between">
                          <span className="truncate">Prompt: "Cinematic futuristic Seoul city, neon rain reflections, 8K UHD"</span>
                          <span className="text-slate-400 shrink-0 text-[10px]">3840×2160 (16:9)</span>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
