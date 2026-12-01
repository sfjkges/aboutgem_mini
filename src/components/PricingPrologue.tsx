import React, { useState, useEffect } from 'react';
import { AlertTriangle, ArrowDown, Quote } from 'lucide-react';

const REAL_PAIN_QUOTES = [
  {
    quote: '“대학 과제 논문 조사하는데 무료 버전 썼다가 출처 없는 환각 정보 그대로 적어서 교수님 앞에서 대망신당했어요...”',
    author: '— 대학생 K군 (Gemini Free 이용자)',
    tag: '출처 없는 환각 & 논문 참사',
    bgColor: 'from-rose-500/10 to-orange-500/10',
    borderColor: 'border-rose-500/30',
  },
  {
    quote: '“제일 비싸고 좋은 거라길래 Pro 덜컥 결제했는데, 지메일이랑 드라이브 연동 기능은 어디서 켜는지 몰라 29,000원 날렸습니다.”',
    author: '— 직장 2년차 P대리 (Google AI Pro 이용자)',
    tag: '기능 활용법 모름 & 구독료 낭비',
    bgColor: 'from-amber-500/10 to-yellow-500/10',
    borderColor: 'border-amber-500/30',
  },
  {
    quote: '“가족 여행 사진이랑 영상 클라우드에 백업하려다 15GB 금방 꽉 차서 정작 중요한 업무 계약서 메일이 용량 초과로 반송됐어요...”',
    author: '— 프리랜서 L씨 (Gemini Free 이용자)',
    tag: '15GB 한계 & 메일 반송 사고',
    bgColor: 'from-red-500/10 to-pink-500/10',
    borderColor: 'border-red-500/30',
  },
  {
    quote: '“발표 기획서에 넣을 이미지 딴 데서 비싸게 유료 결제했는데, 구글 슬라이드 안에서 고화질로 바로 뽑아주는 기능이 이미 있었네요...”',
    author: '— 마케터 J과장 (Google AI Plus 이용자)',
    tag: '스톡 이미지 중복 결제 피눈물',
    bgColor: 'from-purple-500/10 to-indigo-500/10',
    borderColor: 'border-purple-500/30',
  },
  {
    quote: '“코딩이나 고성능 GPU 쓸 줄도 모르는데 남들 따라 Ultra 끊었다가 통장 잔고 보고 눈물 흘렸습니다...”',
    author: '— 스타트업 C대표 (Google AI Ultra 이용자)',
    tag: '오버스펙 과소비 & 눈물의 잔고',
    bgColor: 'from-blue-500/10 to-cyan-500/10',
    borderColor: 'border-blue-500/30',
  },
];

export const PricingPrologue: React.FC = () => {
  const [activeQuoteIdx, setActiveQuoteIdx] = useState<number>(0);

  // Auto-cycle through quotes every 4.5 seconds or allow manual click
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveQuoteIdx((prev) => (prev + 1) % REAL_PAIN_QUOTES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="py-14 mb-12 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Provocative Header Lead-in */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-400 dark:text-rose-300 text-xs font-semibold mb-4">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>잘못된 요금제 선택으로 피눈물 흘린 실제 사용자들의 증언</span>
        </div>

        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
          “아직도 당신에게 맞지 않는 요금제 써서 <br className="hidden sm:inline" />
          <span className="text-rose-500 dark:text-rose-400 underline decoration-rose-500/40 underline-offset-8">
            돈 버리고 고생하실 겁니까?
          </span>”
        </h3>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
          무작정 무료만 고집하다 낭패를 보거나, 사용법도 모른 채 비싼 요금제를 결제해 후회하는 분들이 너무나 많습니다.
        </p>

        {/* Emotion Handwritten Quotes Carousel / Strip */}
        <div className="relative mb-8">
          <div className="p-7 sm:p-9 rounded-2xl bg-gradient-to-br from-amber-50/80 via-white to-amber-50/50 dark:from-slate-900/90 dark:via-slate-900 dark:to-[#161a26] border border-amber-200/80 dark:border-white/10 shadow-xl transition-all duration-300 relative min-h-[190px] sm:min-h-[170px] flex flex-col justify-center">
            <Quote className="w-8 h-8 text-amber-500/30 dark:text-amber-400/20 absolute top-4 left-4" />

            <div className="relative z-10 space-y-3">
              <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-semibold bg-rose-500/15 text-rose-600 dark:text-rose-300">
                {REAL_PAIN_QUOTES[activeQuoteIdx].tag}
              </span>

              {/* Emotional Handwritten Quote Text */}
              <p className="font-handwriting text-2xl sm:text-3xl md:text-4xl text-slate-800 dark:text-amber-100 font-bold leading-snug tracking-wide">
                {REAL_PAIN_QUOTES[activeQuoteIdx].quote}
              </p>

              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                {REAL_PAIN_QUOTES[activeQuoteIdx].author}
              </p>
            </div>
          </div>

          {/* Quote Switcher Pills */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {REAL_PAIN_QUOTES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveQuoteIdx(idx)}
                aria-label={`리뷰 ${idx + 1}번 보기`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeQuoteIdx === idx
                    ? 'w-8 bg-amber-500 dark:bg-amber-400'
                    : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Call to Action Transition */}
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400 pt-2 animate-bounce">
          <span>나에게 딱 맞는 구글 요금제는 따로 있습니다. 아래에서 확인하세요</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
};
