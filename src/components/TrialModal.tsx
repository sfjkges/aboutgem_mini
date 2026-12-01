import React, { useState, useEffect } from 'react';
import { PRICING_PLANS } from '../data/mockData';
import { X, CheckCircle2, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

interface TrialModalProps {
  isOpen: boolean;
  initialPlanId?: string;
  onClose: () => void;
}

export const TrialModal: React.FC<TrialModalProps> = ({
  isOpen,
  initialPlanId = 'pro',
  onClose,
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(initialPlanId);
  const [email, setEmail] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  useEffect(() => {
    setSelectedPlanId(initialPlanId);
  }, [initialPlanId]);

  if (!isOpen) return null;

  const currentPlan =
    PRICING_PLANS.find((p) => p.id === selectedPlanId) || PRICING_PLANS[2];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 900);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setEmail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md">
      <div className="bg-white dark:bg-[#0d111d] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <button
          onClick={handleReset}
          aria-label="모달 닫기"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!isSuccess ? (
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-sky-300 uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Google AI 구독 활성화</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {currentPlan.name} 1개월 무료 체험
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6">
              첫 30일간 ₩0원으로 모든 플래그십 기능을 사용해 보세요. 무료 체험 중 언제든 클릭 한 번으로 위약금 없이 해지 가능합니다.
            </p>

            {/* Plan Selector Pills */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              {PRICING_PLANS.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedPlanId === plan.id
                      ? 'bg-[#e0f2fe] dark:bg-sky-950/50 border-blue-500 dark:border-sky-400 text-blue-950 dark:text-white font-medium'
                      : 'bg-slate-50 dark:bg-white/[0.02] border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="text-xs font-bold">{plan.name}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {plan.monthlyPrice === 0
                      ? '무료 플랜'
                      : `월 ₩${plan.monthlyPrice.toLocaleString()}`}
                  </div>
                </button>
              ))}
            </div>

            {/* Key plan summary banner */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] mb-6 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span>클라우드 저장소:</span>
                <strong className="text-slate-900 dark:text-white font-semibold">
                  {currentPlan.storage}
                </strong>
              </div>
              <div className="flex items-center justify-between">
                <span>컨텍스트 윈도우:</span>
                <strong className="text-indigo-600 dark:text-violet-300 font-mono">
                  {currentPlan.contextWindow}
                </strong>
              </div>
              <div className="flex items-center justify-between">
                <span>첫 30일 결제 금액:</span>
                <strong className="text-blue-600 dark:text-sky-300 font-bold">₩0 (무료)</strong>
              </div>
            </div>

            {/* Email form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  구글 계정 이메일 주소
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-black/50 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0" />
                <span>체험 기간 종료 3일 전 이메일로 자동 안내해 드립니다.</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 rounded-full text-xs font-bold text-white bg-black dark:bg-[#c4b5fd] dark:text-black hover:bg-slate-800 dark:hover:bg-[#ddd6fe] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>연결 중...</span>
                ) : (
                  <>
                    <span>1개월 무료 혜택 즉시 활성화</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#e0f2fe] dark:bg-sky-500/15 border border-[#bae6fd] dark:border-sky-400/30 text-blue-600 dark:text-sky-300 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {currentPlan.name} 무료 체험 신청 완료!
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto leading-relaxed">
              <strong>{email}</strong> 계정으로 1개월 무료 체험 활성화 링크가 전송되었습니다. 지메일과 구글 문서에서 새로워진 Gemini를 바로 확인해 보세요.
            </p>
            <div className="pt-4">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-full bg-slate-100 dark:bg-white/[0.08] hover:bg-slate-200 dark:hover:bg-white/[0.15] text-xs font-semibold text-slate-800 dark:text-white transition-colors cursor-pointer"
              >
                확인 및 닫기
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
