import { ArrowRight, ArrowUpRight, BookOpen, Compass, ShieldAlert, Wallet } from 'lucide-react';
import { useState } from 'react';
import {
  HeroTourBackdrop,
  HeroTourControlsBar,
  useHeroPlatformTour,
} from '../components/HeroPlatformTour';
import { Reveal } from '../components/Reveal';
import {
  formatRM,
  SIMULATED_AS_AT,
  type MarketInstrument,
  type PageId,
} from '../data/tradoraData';

interface HomePageProps {
  instruments: MarketInstrument[];
  portfolioValue: number;
  completedModulesCount: number;
  totalModulesCount: number;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onSelectInstrumentForTrade: (symbol: string) => void;
}

export function HomePage({
  instruments,
  portfolioValue,
  completedModulesCount,
  totalModulesCount,
  onNavigate,
  onSelectInstrumentForTrade,
}: HomePageProps) {
  const [monthlyRM, setMonthlyRM] = useState(200);
  const [years, setYears] = useState(5);
  const [annualRate, setAnnualRate] = useState(6);
  const tour = useHeroPlatformTour();

  const months = years * 12;
  const totalContributed = monthlyRM * months;
  const monthlyRate = annualRate / 100 / 12;
  const projectedValue =
    monthlyRate === 0
      ? totalContributed
      : monthlyRM * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
  const illustrativeGrowth = projectedValue - totalContributed;

  const curvePoints = Array.from({ length: years + 1 }, (_, yr) => {
    const m = yr * 12;
    const cashY = monthlyRM * m;
    const valY =
      m === 0
        ? 0
        : monthlyRate === 0
          ? cashY
          : monthlyRM * ((Math.pow(1 + monthlyRate, m) - 1) / monthlyRate);
    return { yr, cashY, valY };
  });

  const chartW = 360;
  const chartH = 92;
  const pad = 8;
  const maxVal = Math.max(1, projectedValue);
  const mapX = (yr: number) => pad + (yr / Math.max(1, years)) * (chartW - pad * 2);
  const mapY = (v: number) => chartH - pad - (v / maxVal) * (chartH - pad * 2);

  const growthLine = curvePoints
    .map((pt) => `${mapX(pt.yr).toFixed(1)},${mapY(pt.valY).toFixed(1)}`)
    .join(' ');
  const cashLine = curvePoints
    .map((pt) => `${mapX(pt.yr).toFixed(1)},${mapY(pt.cashY).toFixed(1)}`)
    .join(' ');
  const growthArea = [
    `M ${mapX(0).toFixed(1)} ${(chartH - pad).toFixed(1)}`,
    ...curvePoints.map((pt) => `L ${mapX(pt.yr).toFixed(1)} ${mapY(pt.valY).toFixed(1)}`),
    `L ${mapX(years).toFixed(1)} ${(chartH - pad).toFixed(1)}`,
    'Z',
  ].join(' ');

  const featuredSymbols = ['FBMKLCI-EA', 'MAYBANK', 'GOLDETF', 'TENAGA'];
  const featured = instruments.filter((item) => featuredSymbols.includes(item.symbol));

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative overflow-hidden border-b border-[#9312ff]/20"
        onTouchStart={tour.onTouchStart}
        onTouchEnd={tour.onTouchEnd}
      >
        <HeroTourBackdrop
          activeScene={tour.activeScene}
          prefersReducedMotion={tour.prefersReducedMotion}
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
            <div
              className="tradora-hero-in space-y-2"
              style={{ animationDelay: '60ms' }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c485ff] sm:text-[13px]"
                style={{ textShadow: '0 1px 8px rgba(0,0,0,0.85)' }}
              >
                TRADORA
              </p>
              <p
                className="tradora-about-copy max-w-2xl text-xs sm:text-sm"
                style={{ textShadow: '0 1px 8px rgba(0,0,0,0.85)' }}
              >
                A beginner-friendly educational trading platform designed for Malaysian university
                students and first-time investors.
              </p>
            </div>
            <h1
              className="tradora-hero-in tradora-h1 mt-6 text-balance text-3xl font-extrabold text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
              style={{ animationDelay: '140ms' }}
            >
              Learn stock{' '}
              <span className="-mx-0.5 inline-block px-1 font-['Playfair_Display',Georgia,serif] text-[1.1em] font-semibold italic text-[#d58cff] drop-shadow-[0_0_20px_rgba(160,32,255,0.65)]">
                trading
              </span>{' '}
              and Bursa Malaysia before risking real Ringgit.
            </h1>
            <p
              className="tradora-hero-in tradora-body mt-5 max-w-2xl text-[15px] sm:text-base"
              style={{ animationDelay: '240ms' }}
            >
              TRADORA gives first-time investors a clear, structured space to understand shares,
              exchange-traded funds (ETFs), investment risk, and portfolio discipline using RM
              10,000 in virtual practice funds.
            </p>

            <div
              className="tradora-hero-in tradora-glass mt-6 rounded-xl px-4 py-3 text-xs leading-relaxed text-[#f7f7f8]"
              style={{ animationDelay: '290ms' }}
            >
              <span className="font-semibold text-[#c485ff]">Disclaimer: </span>
              This website and digital trading platform are developed for educational purposes only
              as part of BWBBK2013 Bank Management. The platform does not provide actual financial
              services or investment advice.
            </div>

            <div
              className="tradora-hero-in mt-7 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '340ms' }}
            >
              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="tradora-btn-primary group inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Start Learning</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="tradora-glass inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-[#f7f7f8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9312ff] hover:text-[#c485ff] active:translate-y-0"
              >
                <span>Practice Demo Portfolio</span>
              </button>
            </div>

            <div
              className="tradora-hero-in mt-9 grid grid-cols-3 gap-6 border-t border-[#9312ff]/20 pt-6"
              style={{ animationDelay: '440ms' }}
            >
              <div>
                <p className="text-xs text-[#d8d4e2]">Virtual Starting Capital</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#f7f7f8] tabular-nums">
                  RM 10,000.00
                </p>
              </div>
              <div>
                <p className="text-xs text-[#d8d4e2]">Current Demo Value</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#c485ff] tabular-nums">
                  {formatRM(portfolioValue)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#d8d4e2]">Learning Progress</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#f7f7f8] tabular-nums">
                  {completedModulesCount} / {totalModulesCount} Quizzes
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Student Compounding Sandbox */}
          <div
            className="tradora-hero-in tradora-card tradora-glass flex flex-col justify-between rounded-2xl p-6 lg:col-span-5"
            style={{ animationDelay: '300ms' }}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="tradora-h2 text-lg">Student Habit Simulator</h2>
                <span className="tradora-kicker text-xs">Interactive Illustration</span>
              </div>
              <p className="tradora-body mt-1.5 text-sm">
                See how small, consistent monthly investments behave over university and early
                career years compared to idle cash.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <label htmlFor="home-monthly-rm" className="text-[#f7f7f8]">
                      Monthly contribution
                    </label>
                    <span className="font-mono font-semibold text-[#c485ff] tabular-nums">
                      {formatRM(monthlyRM)} / mo
                    </span>
                  </div>
                  <input
                    id="home-monthly-rm"
                    type="range"
                    min={50}
                    max={500}
                    step={25}
                    value={monthlyRM}
                    onChange={(e) => setMonthlyRM(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#9312ff]/25 accent-[#9312ff]"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <label htmlFor="home-years" className="text-[#f7f7f8]">
                      Time horizon
                    </label>
                    <span className="font-mono font-semibold text-[#f7f7f8] tabular-nums">
                      {years} {years === 1 ? 'year' : 'years'}
                    </span>
                  </div>
                  <input
                    id="home-years"
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#9312ff]/25 accent-[#9312ff]"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <label htmlFor="home-rate" className="text-[#f7f7f8]">
                      Illustrative annual return
                    </label>
                    <span className="font-mono font-semibold text-[#f7f7f8] tabular-nums">
                      {annualRate}% p.a.
                    </span>
                  </div>
                  <input
                    id="home-rate"
                    type="range"
                    min={2}
                    max={9}
                    step={1}
                    value={annualRate}
                    onChange={(e) => setAnnualRate(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#9312ff]/25 accent-[#9312ff]"
                  />
                </div>
              </div>

              <div className="tradora-glass-subtle mt-5 rounded-xl p-3">
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="h-20 w-full overflow-visible"
                  role="img"
                  aria-label="Simulated compounding growth chart compared with cash savings"
                >
                  <defs>
                    <linearGradient id="habit-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#9312ff" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#9312ff" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <path
                    key={`area-${monthlyRM}-${years}-${annualRate}`}
                    d={growthArea}
                    fill="url(#habit-grad)"
                    className="tradora-chart-area"
                  />
                  <polyline
                    fill="none"
                    stroke="rgba(247,247,248,0.38)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    points={cashLine}
                  />
                  <polyline
                    key={`line-${monthlyRM}-${years}-${annualRate}`}
                    fill="none"
                    stroke="#a020ff"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    points={growthLine}
                    className="tradora-chart-line"
                  />
                </svg>
                <div className="mt-1 flex items-center justify-between text-[11px] text-[#d8d4e2]">
                  <span>Dashed: Cash Contributed</span>
                  <span className="text-[#c485ff]">Solid Violet: Illustrated Path</span>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-[#9312ff]/20 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#d8d4e2]">Total Cash Contributed</p>
                  <p className="mt-1 font-mono text-base font-semibold text-[#f7f7f8] tabular-nums">
                    {formatRM(totalContributed)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#d8d4e2]">Illustrative Value</p>
                  <p className="mt-1 font-mono text-base font-semibold text-[#c485ff] tabular-nums">
                    {formatRM(projectedValue)}
                  </p>
                </div>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#9312ff]/20">
                <div
                  className="h-full bg-gradient-to-r from-[#a020ff] to-[#7a1cf8] transition-all duration-300 ease-out"
                  style={{
                    width: `${Math.min(100, (totalContributed / Math.max(1, projectedValue)) * 100)}%`,
                  }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-[#d8d4e2]">
                <span>Principal vs. Illustrative Compounding (+{formatRM(illustrativeGrowth)})</span>
              </div>
              <p className="mt-2.5 text-[11px] leading-normal text-[#d8d4e2]">
                Educational math only. Real stock and ETF returns fluctuate and can be negative in
                the short term.
              </p>
            </div>
          </div>
          </div>

          <HeroTourControlsBar
            activeScene={tour.activeScene}
            progress={tour.progress}
            isPaused={tour.isPaused}
            prefersReducedMotion={tour.prefersReducedMotion}
            onSelectScene={tour.selectScene}
            onTogglePause={tour.togglePause}
          />
        </div>
      </section>

      {/* Four Core Pillars (Dark Glass) */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="tradora-kicker text-xs sm:text-sm">What You Master on TRADORA</p>
                <h2 className="tradora-h2 mt-2 text-balance text-2xl sm:text-3xl">
                  Four practical pillars for first-time Malaysian investors.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#c485ff] transition-colors hover:text-[#f7f7f8]"
              >
                <span>View all learning modules</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal delayMs={0}>
              <div className="tradora-card tradora-glass flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <BookOpen className="h-5 w-5 text-[#c485ff]" aria-hidden="true" />
                  <h3 className="tradora-h3 mt-4 text-[17px]">
                    Stock Trading Basics
                  </h3>
                  <p className="tradora-body mt-2 text-sm">
                    Understand 100-unit Bursa board lots, Market vs. Limit orders, and brokerage fee
                    math.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('learn')}
                  className="group mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#c485ff] hover:text-[#f7f7f8]"
                >
                  <span>Read module 01</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="tradora-card tradora-glass flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <Compass className="h-5 w-5 text-[#c485ff]" aria-hidden="true" />
                  <h3 className="tradora-h3 mt-4 text-[17px]">
                    Explore Bursa Malaysia
                  </h3>
                  <p className="tradora-body mt-2 text-sm">
                    Compare Main Market blue chips, the FBM KLCI benchmark, and Shariah-compliant
                    counters.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('markets')}
                  className="group mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#c485ff] hover:text-[#f7f7f8]"
                >
                  <span>Explore market data</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="tradora-card tradora-glass flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <Wallet className="h-5 w-5 text-[#c485ff]" aria-hidden="true" />
                  <h3 className="tradora-h3 mt-4 text-[17px]">
                    ETFs &amp; Demo Portfolio
                  </h3>
                  <p className="tradora-body mt-2 text-sm">
                    Practice diversified buying with virtual RM 10,000 across Malaysian index ETFs
                    and equities.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="group mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#c485ff] hover:text-[#f7f7f8]"
                >
                  <span>Open simulator</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={240}>
              <div className="tradora-card tradora-glass flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <ShieldAlert className="h-5 w-5 text-[#c485ff]" aria-hidden="true" />
                  <h3 className="tradora-h3 mt-4 text-[17px]">
                    Understand Investment Risks
                  </h3>
                  <p className="tradora-body mt-2 text-sm">
                    Learn volatility vs. permanent loss, NSRC 997 scam response, and SC Investor
                    Alert checks.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('risk')}
                  className="group mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#c485ff] hover:text-[#f7f7f8]"
                >
                  <span>Study risk guide</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Market Snapshot Section */}
      <section className="border-t border-[#9312ff]/20 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="tradora-kicker text-xs sm:text-sm">
                  Bursa Malaysia Study Watchlist · Simulated data, as at {SIMULATED_AS_AT}
                </p>
                <h2 className="tradora-h2 mt-2 text-2xl sm:text-3xl">
                  Simulated Ringgit lot costs before you trade.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('markets')}
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#c485ff] transition-colors hover:text-[#f7f7f8]"
              >
                <span>Inspect all 10 instruments</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="tradora-glass mt-8 overflow-x-auto rounded-2xl">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#9312ff]/20 text-xs text-[#d8d4e2]">
                    <th className="px-5 py-3.5 font-medium">Instrument</th>
                    <th className="px-5 py-3.5 font-medium">Category &amp; Sector</th>
                    <th className="px-5 py-3.5 text-right font-medium">Price (RM, Simulated)</th>
                    <th className="px-5 py-3.5 text-right font-medium">1 Lot (100 units)</th>
                    <th className="px-5 py-3.5 font-medium">Risk Profile</th>
                    <th className="px-5 py-3.5 text-right font-medium">Practice</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#9312ff]/15">
                  {featured.map((item) => {
                    const change = item.price - item.previousClose;
                    const changePct = (change / item.previousClose) * 100;
                    const up = change >= 0;
                    return (
                      <tr key={item.symbol} className="transition-colors hover:bg-[#9312ff]/10">
                        <td className="px-5 py-4">
                          <div className="font-mono font-semibold text-[#f7f7f8]">
                            {item.symbol} <span className="text-[#d8d4e2]">· {item.bursaCode}</span>
                          </div>
                          <div className="mt-0.5 text-xs text-[#d8d4e2]">{item.name}</div>
                        </td>
                        <td className="px-5 py-4 text-[#f7f7f8]/85">
                          {item.category} · {item.sector}
                        </td>
                        <td className="px-5 py-4 text-right font-mono tabular-nums">
                          <div className="font-semibold text-[#f7f7f8]">{formatRM(item.price)}</div>
                          <div
                            className={`mt-0.5 text-xs font-medium ${
                              up ? 'text-emerald-400' : 'text-rose-400'
                            }`}
                          >
                            {up ? '+' : ''}
                            {changePct.toFixed(2)}%
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right font-mono font-medium text-[#f7f7f8] tabular-nums">
                          {formatRM(item.price * 100)}
                        </td>
                        <td className="px-5 py-4 text-[#f7f7f8]/85">{item.risk} Risk</td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => onSelectInstrumentForTrade(item.symbol)}
                            className="inline-flex items-center gap-1 rounded-md border border-[#9312ff]/40 bg-[rgba(10,8,20,0.75)] px-3 py-1.5 text-xs font-semibold text-[#c485ff] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9312ff] hover:text-[#f7f7f8]"
                          >
                            <span>Try in Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Complete Platform Directory — All 12 Sections */}
      <section className="border-t border-[#9312ff]/20 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 max-w-2xl">
              <p className="tradora-kicker text-xs sm:text-sm">Complete Platform Guide</p>
              <h2 className="tradora-h2 mt-1.5 text-2xl sm:text-3xl">
                Explore every section of TRADORA.
              </h2>
              <p className="tradora-body mt-2 text-sm">
                Navigate directly to our educational modules, Bursa Malaysia simulator, proposed
                e-KYC onboarding flow, fee schedule, benchmarking, references, and AI declaration.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  id: 'home' as PageId,
                  tag: '01 · Overview',
                  title: 'Home',
                  desc: 'Compounding habit simulator, four learning pillars, and Bursa watchlist preview.',
                },
                {
                  id: 'about' as PageId,
                  tag: '02 · Mission',
                  title: 'About',
                  desc: 'Value proposition, Malaysian university student focus, and educational purpose.',
                },
                {
                  id: 'markets' as PageId,
                  tag: '03 · Bursa Instruments',
                  title: 'Markets & Products',
                  desc: 'Simulated Malaysian stocks, ETFs, REITs, and why international shares are excluded.',
                },
                {
                  id: 'open-account' as PageId,
                  tag: '04 · Proposed Onboarding',
                  title: 'Open Account (e-KYC)',
                  desc: '5-step MyKad verification, liveness check, risk profiling, CDS & bank linking.',
                },
                {
                  id: 'fees' as PageId,
                  tag: '05 · Cost Transparency',
                  title: 'Fees & Charges',
                  desc: 'Brokerage formula, 0.03% clearing, stamp duty, 8% MySST, and fee calculator.',
                },
                {
                  id: 'features' as PageId,
                  tag: '06 · Student Toolkit',
                  title: 'Digital Features',
                  desc: 'Simulated prices, screener, price alerts, tracker, fee calculator, quizzes & AI helper.',
                },
                {
                  id: 'risk' as PageId,
                  tag: '07 · Investor Safeguards',
                  title: 'Risk & Protection',
                  desc: 'Market, cyber, leverage & scam risks, NSRC 997 hotline, and SC Investor Alert List.',
                },
                {
                  id: 'learn' as PageId,
                  tag: '08 · Interactive Study',
                  title: 'Learn',
                  desc: 'Beginner modules, interactive quizzes, and hands-on Order Book & Fee Lab.',
                },
                {
                  id: 'benchmarking' as PageId,
                  tag: '09 · Industry Comparison',
                  title: 'Benchmarking',
                  desc: 'Verified comparison vs. Rakuten Trade, Moomoo Malaysia, and FSMOne Malaysia.',
                },
                {
                  id: 'portfolio' as PageId,
                  tag: '10 · Virtual Trading',
                  title: 'Portfolio Demo',
                  desc: 'Practice buying and selling 100-unit board lots with RM 10,000 virtual funds.',
                },
                {
                  id: 'references' as PageId,
                  tag: '11 · Official Sources',
                  title: 'References',
                  desc: 'Direct links to Bursa Malaysia, SC, BNM, LHDN, JPDP, MySST, and brokers.',
                },
                {
                  id: 'ai-declaration' as PageId,
                  tag: '12 · Academic Integrity',
                  title: 'AI Declaration',
                  desc: 'Disclosure of AI tools used (Google AI Studio, Gemini) and human verification edits.',
                },
              ].map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onNavigate(card.id)}
                  className="tradora-card tradora-glass flex flex-col justify-between rounded-2xl p-5 text-left"
                >
                  <div>
                    <p className="tradora-kicker text-xs">{card.tag}</p>
                    <h3 className="tradora-h3 mt-1.5 text-[17px]">{card.title}</h3>
                    <p className="tradora-body mt-1.5 text-xs">{card.desc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#c485ff]">
                    <span>{card.id === 'home' ? 'Stay on Home' : `Open ${card.title}`}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
