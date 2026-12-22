import { ArrowRight, CheckCircle2, CircleAlert } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '../components/Reveal';
import {
  calculateBursaFeeBreakdown,
  formatRM,
  LEARNING_MODULES,
  type PageId,
} from '../data/tradoraData';

interface LearnPageProps {
  completedQuizzes: Record<string, number>;
  onCompleteQuiz: (moduleId: string, score: number) => void;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function LearnPage({
  completedQuizzes,
  onCompleteQuiz,
  onNavigate,
}: LearnPageProps) {
  const [activeModuleId, setActiveModuleId] = useState(LEARNING_MODULES[0].id);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submittedModules, setSubmittedModules] = useState<Record<string, boolean>>({});

  // Interactive Order Type Simulator state
  const [orderType, setOrderType] = useState<'LIMIT' | 'MARKET'>('LIMIT');
  const [limitPrice, setLimitPrice] = useState(1.71);
  const [lots, setLots] = useState(2);
  const [includeSst, setIncludeSst] = useState(false);
  const [orderFeedback, setOrderFeedback] = useState<string | null>(null);

  const activeModule =
    LEARNING_MODULES.find((m) => m.id === activeModuleId) ?? LEARNING_MODULES[0];

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    activeModule.quiz.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });
    setSubmittedModules((prev) => ({ ...prev, [activeModule.id]: true }));
    onCompleteQuiz(activeModule.id, score);
  };

  const bestAsk = 1.72;
  const bestBid = 1.71;
  const units = lots * 100;
  const previewGross = (orderType === 'MARKET' ? bestAsk : limitPrice) * units;
  const previewFees = calculateBursaFeeBreakdown(previewGross, includeSst);

  const handleSimulateOrder = () => {
    if (orderType === 'MARKET') {
      const gross = bestAsk * units;
      const fees = calculateBursaFeeBreakdown(gross, includeSst).total;
      setOrderFeedback(
        `Market Buy executed immediately at best seller ask ${formatRM(bestAsk)} for ${units} units (${formatRM(gross)} + ${formatRM(fees)} est. fees).`,
      );
      return;
    }

    if (limitPrice >= bestAsk) {
      const gross = bestAsk * units;
      const fees = calculateBursaFeeBreakdown(gross, includeSst).total;
      setOrderFeedback(
        `Limit Buy at ${formatRM(limitPrice)} matched immediately at seller ask ${formatRM(bestAsk)} (${formatRM(gross)} + ${formatRM(fees)} est. fees).`,
      );
    } else {
      setOrderFeedback(
        `Limit Buy queued at ${formatRM(limitPrice)} for ${units} units. Because sellers currently ask ${formatRM(bestAsk)}, your order waits safely in the order book until a seller matches ${formatRM(limitPrice)}.`,
      );
    }
  };

  const allAnswered = activeModule.quiz.every((q) => selectedAnswers[q.id] !== undefined);
  const isSubmitted = submittedModules[activeModule.id];
  const currentScore = activeModule.quiz.reduce(
    (acc, q) => acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
    0,
  );

  return (
    <div className="py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="tradora-hero-in flex flex-col justify-between gap-4 border-b border-[#9312ff]/20 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tradora-kicker text-xs sm:text-sm">TRADORA Learning Hub</p>
            <h1 className="tradora-h1 mt-2 text-balance text-3xl sm:text-4xl">
              Step-by-step investing education for beginners.
            </h1>
            <p className="tradora-body mt-3 text-[15px] sm:text-base">
              Work through core Malaysian market concepts, test how orders execute, and check your
              understanding with instant quizzes.
            </p>
          </div>
          <div className="shrink-0 text-sm text-[#d8d4e2]">
            Completed Modules:{' '}
            <span className="font-mono font-semibold text-[#c485ff] tabular-nums">
              {Object.keys(completedQuizzes).length} / {LEARNING_MODULES.length}
            </span>
          </div>
        </div>

        {/* Quick-Jump Links to Dedicated Sections */}
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
          <span className="mr-1 text-[#d8d4e2]">Related guides:</span>
          <button
            type="button"
            onClick={() => onNavigate('open-account')}
            className="tradora-glass-subtle rounded-lg px-3 py-1.5 font-medium text-[#c485ff] transition-colors hover:border-[#9312ff] hover:text-[#f7f7f8]"
          >
            Open Account (e-KYC)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('fees')}
            className="tradora-glass-subtle rounded-lg px-3 py-1.5 font-medium text-[#c485ff] transition-colors hover:border-[#9312ff] hover:text-[#f7f7f8]"
          >
            Fees &amp; Charges
          </button>
          <button
            type="button"
            onClick={() => onNavigate('risk')}
            className="tradora-glass-subtle rounded-lg px-3 py-1.5 font-medium text-[#c485ff] transition-colors hover:border-[#9312ff] hover:text-[#f7f7f8]"
          >
            Risk &amp; Protection
          </button>
        </div>

        {/* Module Navigation Tabs */}
        <div
          className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label="Learning tracks"
        >
          {LEARNING_MODULES.map((mod, idx) => {
            const active = mod.id === activeModule.id;
            const savedScore = completedQuizzes[mod.id];
            return (
              <Reveal key={mod.id} delayMs={idx * 65}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`tradora-card tradora-glass flex h-full w-full flex-col justify-between rounded-xl p-4 text-left ${
                    active
                      ? 'border-[#9312ff] bg-[#9312ff]/20 text-[#f7f7f8]'
                      : 'text-[#f7f7f8] hover:border-[#9312ff]/55'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#c485ff]">
                      <span className="font-mono">{mod.number}</span>
                      <span>{mod.readTime}</span>
                    </div>
                    <h2 className="mt-2 text-base font-semibold text-[#f7f7f8]">{mod.title}</h2>
                  </div>
                  <p className="mt-2 text-xs text-[#d8d4e2]">
                    {savedScore !== undefined
                      ? `Quiz passed · ${savedScore}/${mod.quiz.length} correct`
                      : mod.level}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Main Content + Interactive Order Sandbox */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <Reveal>
              <article className="tradora-card tradora-glass rounded-2xl p-6 text-[#f7f7f8] sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#d8d4e2]">
                  <span>Module {activeModule.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeModule.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeModule.readTime}</span>
                </div>
                <h2 className="tradora-h2 mt-2 text-2xl">
                  {activeModule.title}
                </h2>
                <p className="tradora-body mt-3 text-[15px] sm:text-base text-[#e6e1f2]">
                  {activeModule.overview}
                </p>

                <div className="mt-8 divide-y divide-[#9312ff]/20 border-t border-[#9312ff]/20">
                  {activeModule.keyPoints.map((point, index) => (
                    <div key={index} className="py-6 first:pt-6 last:pb-0">
                      <h3 className="tradora-h3 text-base sm:text-[17px]">
                        0{index + 1}. {point.heading}
                      </h3>
                      <p className="tradora-body mt-2 text-sm">{point.detail}</p>
                      <p className="tradora-body mt-3 rounded-lg border border-[#9312ff]/30 bg-[#9312ff]/10 px-4 py-3 text-sm text-[#f7f7f8]">
                        <span className="font-bold text-[#c485ff]">Malaysian Example: </span>
                        {point.example}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>

            {/* Knowledge Check Quiz */}
            <Reveal delayMs={80}>
              <section className="tradora-card tradora-glass rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-[#f7f7f8]">
                      Knowledge Check · {activeModule.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#d8d4e2]">
                      Answer all 3 questions to verify key concepts before practicing in the demo.
                    </p>
                  </div>
                  {isSubmitted && (
                    <span className="font-mono text-sm font-semibold text-[#c485ff] tabular-nums">
                      Score: {currentScore} / {activeModule.quiz.length}
                    </span>
                  )}
                </div>

                <div className="mt-6 space-y-6">
                  {activeModule.quiz.map((q, qIdx) => {
                    const chosen = selectedAnswers[q.id];
                    const isCorrect = chosen === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className="border-t border-[#9312ff]/18 pt-5 first:border-t-0 first:pt-0"
                      >
                        <p className="text-sm font-medium text-[#f7f7f8]">
                          {qIdx + 1}. {q.prompt}
                        </p>
                        <div className="mt-3 grid gap-2">
                          {q.options.map((opt, oIdx) => {
                            const selected = chosen === oIdx;
                            let optionStyle =
                              'border-[#9312ff]/20 bg-[rgba(10,8,20,0.7)] text-[#f7f7f8]/90 hover:border-[#9312ff]/60';
                            if (selected && !isSubmitted) {
                              optionStyle =
                                'border-[#9312ff] bg-[#9312ff]/20 text-[#f7f7f8]';
                            } else if (isSubmitted && oIdx === q.correctIndex) {
                              optionStyle =
                                'border-emerald-400/60 bg-emerald-500/15 text-emerald-100';
                            } else if (isSubmitted && selected && !isCorrect) {
                              optionStyle = 'border-rose-400/60 bg-rose-500/15 text-rose-100';
                            }

                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => handleSelectOption(q.id, oIdx)}
                                className={`flex min-h-11 items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${optionStyle}`}
                              >
                                <span>{opt}</span>
                                {isSubmitted && oIdx === q.correctIndex && (
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0 text-emerald-400"
                                    aria-hidden="true"
                                  />
                                )}
                                {isSubmitted && selected && !isCorrect && (
                                  <CircleAlert
                                    className="h-4 w-4 shrink-0 text-rose-400"
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {isSubmitted && (
                          <p className="mt-2.5 text-xs leading-relaxed text-[#c485ff]">
                            {isCorrect ? 'Correct: ' : 'Explanation: '}
                            {q.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#9312ff]/20 pt-5">
                  <button
                    type="button"
                    disabled={!allAnswered}
                    onClick={handleSubmitQuiz}
                    className="tradora-btn-primary inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Check Answers
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('portfolio')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c485ff] transition-colors hover:text-[#f7f7f8]"
                  >
                    <span>Apply this in Portfolio Demo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </section>
            </Reveal>
          </div>

          {/* Right Column: Interactive Order Type & Fee Lab */}
          <aside className="space-y-6 lg:col-span-5">
            <Reveal delayMs={120}>
              <div className="tradora-card tradora-glass rounded-2xl p-6">
                <p className="tradora-kicker text-xs">Interactive Lab</p>
                <h3 className="tradora-h3 mt-1 text-lg">
                  Bursa Order Book &amp; Fee Simulator
                </h3>
                <p className="tradora-body mt-2 text-sm">
                  Practice how a Limit Order differs from a Market Order on FBMKLCI-EA (0820EA)
                  before placing virtual trades.
                </p>

                <div className="tradora-glass-subtle mt-5 grid grid-cols-2 gap-3 rounded-xl p-4 font-mono text-xs tabular-nums">
                  <div>
                    <p className="text-[#d8d4e2]">Best Buyer Bid</p>
                    <p className="mt-1 text-base font-semibold text-emerald-400">
                      RM {bestBid.toFixed(2)}
                    </p>
                    <p className="mt-0.5 text-[#d8d4e2]">42 lots queued</p>
                  </div>
                  <div>
                    <p className="text-[#d8d4e2]">Best Seller Ask</p>
                    <p className="mt-1 text-base font-semibold text-[#f7f7f8]">
                      RM {bestAsk.toFixed(2)}
                    </p>
                    <p className="mt-0.5 text-[#d8d4e2]">35 lots available</p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <span className="block text-xs font-medium text-[#f7f7f8]">Order Type</span>
                    <div className="tradora-glass-subtle mt-1.5 grid grid-cols-2 gap-1 rounded-lg p-1">
                      <button
                        type="button"
                        onClick={() => setOrderType('LIMIT')}
                        className={`min-h-10 rounded-md text-xs font-semibold transition-colors ${
                          orderType === 'LIMIT'
                            ? 'tradora-btn-primary'
                            : 'text-[#d8d4e2] hover:text-[#f7f7f8]'
                        }`}
                      >
                        Limit Order
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderType('MARKET')}
                        className={`min-h-10 rounded-md text-xs font-semibold transition-colors ${
                          orderType === 'MARKET'
                            ? 'tradora-btn-primary'
                            : 'text-[#d8d4e2] hover:text-[#f7f7f8]'
                        }`}
                      >
                        Market Order
                      </button>
                    </div>
                  </div>

                  {orderType === 'LIMIT' && (
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor="learn-limit-price" className="text-[#f7f7f8]">
                          Your Limit Buy Price
                        </label>
                        <span className="font-mono font-semibold text-[#c485ff] tabular-nums">
                          RM {limitPrice.toFixed(2)}
                        </span>
                      </div>
                      <input
                        id="learn-limit-price"
                        type="range"
                        min={1.68}
                        max={1.74}
                        step={0.01}
                        value={limitPrice}
                        onChange={(e) => setLimitPrice(Number(e.target.value))}
                        className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#9312ff]/25 accent-[#9312ff]"
                      />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="learn-lots" className="text-[#f7f7f8]">
                        Board Lots (1 lot = 100 units)
                      </label>
                      <span className="font-mono font-semibold text-[#f7f7f8] tabular-nums">
                        {lots} {lots === 1 ? 'lot' : 'lots'} ({units} units)
                      </span>
                    </div>
                    <input
                      id="learn-lots"
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={lots}
                      onChange={(e) => setLots(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#9312ff]/25 accent-[#9312ff]"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center gap-2 text-xs text-[#f7f7f8]">
                    <input
                      type="checkbox"
                      checked={includeSst}
                      onChange={(e) => setIncludeSst(e.target.checked)}
                      className="h-4 w-4 rounded accent-[#9312ff]"
                    />
                    <span>Include 8% SST on brokerage (where applicable)</span>
                  </label>

                  <div className="tradora-glass-subtle space-y-1.5 rounded-lg p-3.5 text-xs">
                    <div className="flex justify-between text-[#d8d4e2]">
                      <span>Estimated Share Value</span>
                      <span className="font-mono text-[#f7f7f8] tabular-nums">
                        {formatRM(previewGross)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#d8d4e2]">
                      <span>Brokerage (max RM 8.00, 0.08%)</span>
                      <span className="font-mono text-[#f7f7f8] tabular-nums">
                        {formatRM(previewFees.brokerage)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#d8d4e2]">
                      <span>Clearing (0.03%) + Stamp Duty</span>
                      <span className="font-mono text-[#f7f7f8] tabular-nums">
                        {formatRM(previewFees.clearing + previewFees.stampDuty)}
                      </span>
                    </div>
                    {includeSst && (
                      <div className="flex justify-between text-[#d8d4e2]">
                        <span>SST (8% on brokerage)</span>
                        <span className="font-mono text-[#f7f7f8] tabular-nums">
                          {formatRM(previewFees.sst)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-[#9312ff]/20 pt-1.5 font-semibold text-[#c485ff]">
                      <span>Total Estimated Fees</span>
                      <span className="font-mono tabular-nums">{formatRM(previewFees.total)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSimulateOrder}
                    className="tradora-btn-primary flex min-h-11 w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold"
                  >
                    Test Order Execution
                  </button>

                  {orderFeedback && (
                    <div
                      role="status"
                      className="rounded-lg border border-[#9312ff]/40 bg-[#9312ff]/12 p-3.5 text-xs leading-relaxed text-[#f7f7f8]"
                    >
                      {orderFeedback}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </div>
  );
}
