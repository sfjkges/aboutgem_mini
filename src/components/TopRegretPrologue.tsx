import React from 'react';
import { ArrowDown, CreditCard, Sparkles, Quote } from 'lucide-react';

interface TopRegretPrologueProps {
  onOpenTrial: (planId?: string) => void;
  onScrollToPricing: () => void;
}

const REGRET_STORIES = [
  {
    highlight: '“대학 논문 조사를 해야 하는데 틀린 정보로 망신당했어요...”',
    quote: '대학 과제 논문 조사를 해야 하는데 무료 AI 버전을 썼다가, 엉터리 가짜 정보를 그대로 적어 내서 교수님과 동기들 앞에서 대망신당했습니다...',
    author: '— 일반 무료 요금제 대학생 박모 씨 —',
    tag: '출처 없는 환각 정보 참사',
  },
  {
    highlight: '“가장 좋은 요금제 구독하긴 했는데 뭐가 뭔지 모르겠어요...”',
    quote: '가장 좋은 최고 요금제라길래 Pro를 덜컥 결제했는데, 지메일이랑 드라이브 연동 기능은 어디서 켜는지도 몰라 매달 29,000원씩 돈만 날렸습니다...',
    author: '— Pro 요금제 직장인 김모 씨 —',
    tag: '기능 활용법 모름 & 구독료 낭비',
  },
  {
    highlight: '“15GB 용량 꽉 찼다고 백업이 중단돼서 사진 다 날아갈 뻔...”',
    quote: '구글 드라이브 기본 15GB 용량이 꽉 찼다고 백업이 중단돼서, 유럽 해외여행 사진과 중요한 업무 계약서 파일이 전부 날아갈 뻔했습니다...',
    author: '— 기본 무료 플랜 프리랜서 최모 씨 —',
    tag: '15GB 용량 초과 백업 중단',
  },
  {
    highlight: '“남들 다 쓴다고 해서 비싼 Ultra 끊었다가 통장 잔고만 거덜...”',
    quote: '남들 다 쓴다고 해서 제일 비싼 Ultra를 끊었는데, 정작 코딩이나 고성능 GPU는 쓸 줄도 모르는 나한테는 통장 잔고만 거덜내는 애물단지였어요...',
    author: '— Ultra 요금제 1인 사업자 정모 씨 —',
    tag: '오버스펙 과소비 & 낭비',
  },
  {
    highlight: '“슬라이드 디자인 외주 맡겼는데 이미 포함된 기능이었다니...”',
    quote: '발표 슬라이드와 포스터 이미지 만든다고 비싸게 유료 외주를 맡겼는데, 구글 문서 안에서 고화질로 뽑아주는 AI 기능이 이미 요금제에 포함돼 있었다니 피눈물 납니다...',
    author: '— Plus 요금제 마케터 이모 씨 —',
    tag: '중복 외주비 지출 & 피눈물',
  },
];

export const TopRegretPrologue: React.FC<TopRegretPrologueProps> = ({
  onOpenTrial,
  onScrollToPricing,
}) => {
  return (
    <section className="relative pt-24 sm:pt-28 pb-20 bg-[#07090e] text-white border-b border-blue-900/30 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-blue-600/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-sky-500/10 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute top-2/3 right-10 w-80 h-80 bg-indigo-600/10 blur-[110px] pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-5 sm:px-6 relative z-10">
        {/* 5 Vertical Scrollable Regret Stories with alternating left/right staggered alignment and expanded spacing */}
        <div className="space-y-16 sm:space-y-24 md:space-y-28">
          {REGRET_STORIES.map((story, idx) => {
            const isRight = idx % 2 === 1;
            return (
              <div
                key={idx}
                className={`group relative p-6 sm:p-8 rounded-2xl bg-[#0d121c]/90 border border-sky-500/20 hover:border-sky-400/40 shadow-xl shadow-black/40 transition-all duration-300 w-full max-w-2xl ${
                  isRight ? 'ml-auto sm:translate-x-2' : 'mr-auto sm:-translate-x-2'
                }`}
              >
                {/* Card Header Tag & Sequence Number */}
                <div className="flex items-center justify-between gap-3 mb-3 pb-3 border-b border-white/[0.06]">
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                    {story.tag}
                  </span>
                  <span className="text-xs font-mono text-sky-400/80 font-bold">
                    고백 #{idx + 1}
                  </span>
                </div>

                {/* Quote Mark & Content */}
                <div className="relative">
                  <Quote className="w-8 h-8 text-sky-400/20 absolute -top-1 -left-1 pointer-events-none" />

                  <div className="pl-4 sm:pl-6 space-y-2.5">
                    {/* 밝은 파란 글씨 하이라이트 */}
                    <h3 className="font-handwriting text-xl sm:text-2xl md:text-3xl text-sky-300 font-bold tracking-wide leading-snug">
                      {story.highlight}
                    </h3>

                    {/* 하얀 글씨 상세 대사 */}
                    <p className="font-handwriting text-lg sm:text-2xl md:text-[26px] text-white font-normal leading-relaxed tracking-wide">
                      {story.quote}
                    </p>

                    {/* 작성자 정보 (밝은 파란/하늘색 톤) */}
                    <div className="pt-2 text-xs sm:text-sm text-sky-200/90 font-medium">
                      {story.author}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Figma Oversized Color-Block Section (Lime ground) for Provocative Challenge */}
        <div className="mt-16 sm:mt-20 p-8 sm:p-12 rounded-[28px] bg-[#dceeb1] text-black border border-black/10 text-center shadow-lg relative overflow-hidden">
          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-white font-figma-mono text-[11px] font-medium tracking-wider">
              <span>⚠️ SYSTEM NOTICE · TIME & MONEY RECOVERY</span>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black tracking-tight leading-tight">
              “아직도 당신에게 맞지 않는 요금제 써서 <br />
              <span className="underline decoration-black/40 underline-offset-8">
                고생하고 돈 버리실 겁니까?
              </span>”
            </h3>

            <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-normal">
              더 이상 잘못된 선택으로 고통받지 마세요. <br className="hidden sm:inline" />
              첫 달 0원으로 당신의 일상과 업무에 딱 맞는 구글 공식 요금제를 지금 바로 결제하고 시작하세요.
            </p>

            {/* Figma Pill Buttons (button-primary & button-secondary) */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => onOpenTrial('pro')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-black text-white hover:bg-neutral-800 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <CreditCard className="w-4 h-4 text-white" />
                <span>지금 1개월 무료로 요금제 결제하기 (₩0원)</span>
              </button>

              <button
                onClick={onScrollToPricing}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white text-black border border-black/20 hover:border-black font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>내게 맞는 요금제 둘러보기</span>
                <ArrowDown className="w-3.5 h-3.5 text-black" />
              </button>
            </div>

            <div className="pt-2 text-[11px] text-neutral-700 font-medium flex flex-wrap items-center justify-center gap-3">
              <span>✓ 첫 30일 ₩0원 무료</span>
              <span aria-hidden="true">·</span>
              <span>✓ 클릭 한 번으로 위약금 없이 즉시 해지 가능</span>
              <span aria-hidden="true">·</span>
              <span>✓ 5TB 클라우드 & 지메일 완전 통합</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
