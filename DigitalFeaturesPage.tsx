import {
  ArrowRight,
  Bell,
  Calculator,
  Filter,
  GraduationCap,
  LineChart,
  PieChart,
  Sparkles,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import type { PageId } from '../data/tradoraData';

interface DigitalFeaturesPageProps {
  onNavigate: (page: PageId) => void;
}

const FEATURES = [
  {
    title: 'Real-Time (Simulated) Prices',
    suitability:
      'Lets students watch how Bursa stocks and ETFs move across trading sessions without risking real tuition savings.',
    actionLabel: 'Explore Market Prices',
    targetPage: 'markets' as PageId,
    icon: LineChart,
  },
  {
    title: 'Stock Screener',
    suitability:
      'Helps beginners filter Bursa Malaysia stocks, ETFs, and REITs by category and risk level in plain English.',
    actionLabel: 'Open Stock Screener',
    targetPage: 'markets' as PageId,
    icon: Filter,
  },
  {
    title: 'Price Alerts',
    suitability:
      'Teaches disciplined Limit Order planning so busy university students do not feel forced to watch charts during lectures.',
    actionLabel: 'Try Order & Alert Lab',
    targetPage: 'learn' as PageId,
    icon: Bell,
  },
  {
    title: 'Portfolio Tracker',
    suitability:
      'Visualizes cash buffer vs. equities, ETFs, and REITs alongside unrealized Ringgit P&L on a RM 10,000 virtual balance.',
    actionLabel: 'Open Portfolio Demo',
    targetPage: 'portfolio' as PageId,
    icon: PieChart,
  },
  {
    title: 'Fee Calculator',
    suitability:
      'Shows the exact RM 8.00 minimum brokerage, clearing, stamp duty, and 8% SST drag so students avoid costly RM 150 micro-trades.',
    actionLabel: 'Calculate Bursa Fees',
    targetPage: 'fees' as PageId,
    icon: Calculator,
  },
  {
    title: 'Interactive Quizzes',
    suitability:
      'Reinforces key concepts on board lots, FBM KLCI, ETFs, and scam avoidance with instant explanations after each module.',
    actionLabel: 'Take Learning Quizzes',
    targetPage: 'learn' as PageId,
    icon: GraduationCap,
  },
  {
    title: 'Proposed AI Study Assistant',
    suitability:
      'Designed as a guided glossary helper (proposed feature) that explains Malaysian financial terms in plain language without giving buy/sell signals.',
    actionLabel: 'View AI Declaration',
    targetPage: 'ai-declaration' as PageId,
    icon: Sparkles,
  },
];

export function DigitalFeaturesPage({ onNavigate }: DigitalFeaturesPageProps) {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="tradora-hero-in max-w-3xl">
            <p className="tradora-kicker text-xs sm:text-sm">Digital Features</p>
            <h1 className="tradora-h1 mt-2 text-balance text-3xl sm:text-4xl">
              Student-focused digital tools built for clarity, not hype.
            </h1>
            <p className="tradora-body mt-3 text-[15px] sm:text-base">
              Every digital capability in TRADORA is designed around small Ringgit budgets, campus
              schedules, and beginner risk awareness.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Reveal key={feat.title} delayMs={idx * 60}>
                <div className="tradora-card tradora-glass flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#9312ff]/20 text-[#c485ff]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="tradora-h3 mt-4 text-[17px]">{feat.title}</h2>
                    <p className="tradora-body mt-2 text-sm">
                      {feat.suitability}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(feat.targetPage)}
                    className="group mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#c485ff] transition-colors hover:text-[#f7f7f8]"
                  >
                    <span>{feat.actionLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
