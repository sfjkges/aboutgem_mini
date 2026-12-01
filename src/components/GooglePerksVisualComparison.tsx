import React, { useState } from 'react';
import {
  HardDrive,
  BookOpen,
  Image as ImageIcon,
  Cpu,
  CheckCircle2,
  XCircle,
  Users,
  Video,
  Sparkles,
} from 'lucide-react';

export const GooglePerksVisualComparison: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'storage' | 'notebook' | 'media' | 'infra'>('storage');

  return (
    <section className="py-12 sm:py-16 relative px-4 sm:px-6">
      <div className="max-w-6xl mx-auto rounded-[32px] bg-[#e0f2fe] dark:bg-[#0d1528] text-slate-950 dark:text-white p-6 sm:p-12 border border-[#bae6fd] dark:border-blue-800/40 shadow-sm relative overflow-hidden transition-colors">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 font-figma-mono text-xs text-sky-900 dark:text-sky-300 mb-3 tracking-widest uppercase font-bold">
            <span>NON-AI GOOGLE ECOSYSTEM COMPARISON</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
            제미나이 빼고도 이렇게 차이 납니다
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base mt-2 font-normal" style={{ textWrap: 'balance' }}>
            순수 챗봇 기능 외에 스토리지, NotebookLM, 클라우드 드라이브, 영상·오디오 생성, 개발자 인프라까지 요금제별 격차를 시각적으로 확인하세요.
          </p>

          {/* Figma Pill Tab Navigation / 목차 */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setActiveTab('storage')}
              className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'storage'
                  ? 'bg-black dark:bg-[#c4b5fd] text-white dark:text-black shadow-sm'
                  : 'bg-white dark:bg-white/10 text-slate-900 dark:text-white border border-slate-300 dark:border-white/15 hover:border-blue-500'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5" />
              <span>클라우드 스토리지 (5TB)</span>
            </button>

            <button
              onClick={() => setActiveTab('notebook')}
              className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'notebook'
                  ? 'bg-black dark:bg-[#c4b5fd] text-white dark:text-black shadow-sm'
                  : 'bg-white dark:bg-white/10 text-slate-900 dark:text-white border border-slate-300 dark:border-white/15 hover:border-blue-500'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>NotebookLM Pro 팟캐스트</span>
            </button>

            <button
              onClick={() => setActiveTab('media')}
              className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'media'
                  ? 'bg-black dark:bg-[#c4b5fd] text-white dark:text-black shadow-sm'
                  : 'bg-white dark:bg-white/10 text-slate-900 dark:text-white border border-slate-300 dark:border-white/15 hover:border-blue-500'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>영상/오디오/이미지 (Veo 2 & Imagen 3)</span>
            </button>

            <button
              onClick={() => setActiveTab('infra')}
              className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'infra'
                  ? 'bg-black dark:bg-[#c4b5fd] text-white dark:text-black shadow-sm'
                  : 'bg-white dark:bg-white/10 text-slate-900 dark:text-white border border-slate-300 dark:border-white/15 hover:border-blue-500'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>개발자 GPU (Colab Pro)</span>
            </button>
          </div>
        </div>

        {/* Dynamic Visual Content based on activeTab */}
        <div className="bg-white dark:bg-[#11141c] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-6 sm:p-9 shadow-xl">
          {/* 1. Storage Comparison Visualizer */}
          {activeTab === 'storage' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-white/[0.06]">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <HardDrive className="w-5 h-5 text-blue-500" />
                    <span>Google One 클라우드 저장 용량 시각 비교</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Google Drive, Gmail, Google Photos에서 원본 화질로 공유되는 용량입니다.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-sky-300">
                  <Users className="w-4 h-4" />
                  <span>Pro 플랜: 가족 5인 무료 공유</span>
                </div>
              </div>

              {/* Visual Bars */}
              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    <span>Gemini Free</span>
                    <span className="font-mono">15 GB (기본 기준점)</span>
                  </div>
                  <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-400 rounded-full" style={{ width: '2%' }} />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    사진 몇백 장과 첨부파일만 넣어도 금세 차오르는 용량
                  </p>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    <span>Google AI Plus</span>
                    <span className="font-mono text-blue-600 dark:text-blue-400">400 GB (기본의 26배)</span>
                  </div>
                  <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '15%' }} />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    일상적인 스마트폰 사진 백업과 문서 저장에 적당한 용량
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-500/30">
                  <div className="flex justify-between text-xs font-bold mb-1 text-blue-900 dark:text-white">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                      Google AI Pro (강력 추천)
                    </span>
                    <span className="font-mono text-blue-600 dark:text-blue-400 text-sm">5,000 GB (5 TB · 기본의 330배!)</span>
                  </div>
                  <div className="w-full h-5 bg-blue-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full shadow-md" style={{ width: '70%' }} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-600 dark:text-slate-300 mt-2">
                    <span>고화질 사진 120만 장 or 4K 영화 250편 보관 가능</span>
                    <strong className="text-blue-700 dark:text-sky-300">가족 5명에게 독립된 스토리지 분할 제공</strong>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    <span>Google AI Ultra</span>
                    <span className="font-mono text-purple-600 dark:text-purple-400">30 TB+ (기본의 2,000배)</span>
                  </div>
                  <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-600 rounded-full" style={{ width: '100%' }} />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    빅데이터셋, AI 학습용 원시 영상 및 사내 서버 전체 백업용
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 2. NotebookLM Comparison Visualizer */}
          {activeTab === 'notebook' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/[0.06]">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-purple-500" />
                    <span>NotebookLM Pro 소스 및 오디오 팟캐스트 한도</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    PDF, 구글 문서, 웹사이트를 올리고 나만의 대화형 오디오 팟캐스트를 생성하는 능력 차이입니다.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
                  <span className="text-xs font-bold text-slate-500">Gemini Free</span>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">50개</div>
                  <div className="text-xs text-slate-500 mt-1">노트북당 소스 업로드 한도</div>
                  <div className="mt-3 text-[11px] text-slate-500">
                    기본 오디오 개요(일일 생성 제한 있음)
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
                  <span className="text-xs font-bold text-blue-500">Google AI Plus</span>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">100개</div>
                  <div className="text-xs text-slate-500 mt-1">노트북당 소스 업로드 한도</div>
                  <div className="mt-3 text-[11px] text-slate-500">
                    오디오 생성 쿼터 2배 확장
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-purple-50/70 dark:bg-purple-950/30 border-2 border-purple-500">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-600 dark:text-purple-300">Google AI Pro</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500 text-white font-bold">인기</span>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">300개 (6배!)</div>
                  <div className="text-xs text-purple-600 dark:text-purple-300 font-medium mt-1">전공서적 10권 통째 분석</div>
                  <div className="mt-3 text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
                    <div>✓ 대화형 오디오 팟캐스트 무제한 생성</div>
                    <div>✓ 심층 팩트체킹 & 각주 원문 100% 매핑</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
                  <span className="text-xs font-bold text-indigo-500">Google AI Ultra</span>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">무제한급</div>
                  <div className="text-xs text-slate-500 mt-1">기업/연구용 엔터프라이즈 한도</div>
                  <div className="mt-3 text-[11px] text-slate-500">
                    다자간 팀 협업 노트북 공유 및 커스텀 음성
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. Media & Visuals Comparison */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/[0.06]">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-sky-500 dark:text-sky-300" />
                    <span>이미지 & 비디오 생성 (Imagen 3 & Veo 2) 혜택</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    스톡 사진 결제 없이 프롬프트로 고화질 비주얼과 영상을 제작하는 기능입니다.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
                  <span className="text-xs font-bold text-slate-500">Free / Plus</span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">표준 해상도 생성</h4>
                  <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                      <span>기본 Imagen 3 1080p 생성</span>
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-400">
                      <XCircle className="w-3.5 h-3.5 text-slate-400" />
                      <span>Veo 2 비디오 생성 미지원</span>
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-400">
                      <XCircle className="w-3.5 h-3.5 text-slate-400" />
                      <span>Slides 내장 자동 삽입 미지원</span>
                    </li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-[#e0f2fe]/80 dark:bg-sky-950/30 border-2 border-sky-400 dark:border-sky-400">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-sky-800 dark:text-sky-300">Google AI Pro</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-600 text-white font-bold">크리에이터 필수</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">4K UHD + Veo 2 비디오</h4>
                  <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-200">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-sky-300" />
                      <span><strong>Imagen 3 4K</strong> 포토리얼리스틱 초고화질</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-sky-300" />
                      <span><strong>Veo 2</strong> 6초 시네마틱 모션 비디오 클립</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-sky-300" />
                      <span>Google Slides & Docs 화면 내 원클릭 이미지 배치</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-sky-300" />
                      <span>Google 포토 매직 에디터 무제한 AI 사진 보정</span>
                    </li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
                  <span className="text-xs font-bold text-indigo-500">Google AI Ultra</span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">시네마틱 영상 스튜디오</h4>
                  <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" />
                      <span>우선 대기열 초고속 비디오 렌더링</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" />
                      <span>장면 간 연속성 유지 멀티컷 비디오</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" />
                      <span>전문가용 RAW 포맷 및 무손실 내보내기</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* 4. Infrastructure & Colab Comparison */}
          {activeTab === 'infra' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/[0.06]">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-indigo-500" />
                    <span>클라우드 인프라 (Colab GPU & Jules & Antigravity)</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    복잡한 설치 없이 브라우저에서 A100 GPU를 돌리고 코딩 에이전트를 자율 가동하는 성능입니다.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
                  <span className="text-xs font-bold text-slate-500">Free / Plus</span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">기본 CPU 한도</h4>
                  <p className="text-xs text-slate-500 mt-2">
                    Colab 무료 티어의 기본 CPU/T4 GPU 제공 (세션 시간제한 및 연결 끊김 발생 가능)
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-blue-50/70 dark:bg-blue-950/20 border border-blue-300 dark:border-blue-500/30">
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-300">Google AI Pro</span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">Jules 에이전트 + 기본 GPU</h4>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <li>✓ Jules AI 코딩 에이전트 기본 연동</li>
                    <li>✓ 100만 토큰으로 수만 줄 코드 분석</li>
                    <li>✓ 5TB 드라이브 데이터셋 즉시 마운트</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border-2 border-indigo-500">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-300">Google AI Ultra</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-600 text-white font-bold">파워유저</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">Colab Pro+ 200 Compute Units</h4>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-800 dark:text-slate-200">
                    <li>✓ <strong>NVIDIA A100 / V100 GPU</strong> 월 200 컴퓨트 유닛</li>
                    <li>✓ Jules 에이전트 무제한 PR & 버그 패치</li>
                    <li>✓ Antigravity 자율 에이전트 스트리밍</li>
                    <li>✓ Google Cloud Vertex AI 우선 대기열</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
