import { ArrowRight, BookOpen, GraduationCap, ShieldCheck, TrendingUp } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import type { PageId } from '../data/tradoraData';

interface AboutPageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <section className="border-b border-[#9312ff]/20 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="tradora-hero-in max-w-3xl">
            <div className="space-y-1">
              <p className="tradora-about-copy text-xs font-normal tracking-[0.08em] text-[#d5d0e2] sm:text-sm">
                About
              </p>
              <p className="tradora-brand-title text-3xl sm:text-4xl">TRADORA</p>
            </div>
            <h1 className="tradora-h1 mt-4 text-balance text-2xl sm:text-4xl lg:text-[2.65rem]">
              An educational Bursa Malaysia trading sandbox built so Malaysian students learn
              safely before investing real money.
            </h1>
            <p className="tradora-body mt-5 text-[15px] sm:text-base">
              <strong className="font-semibold text-[#c485ff]">Value Proposition:</strong> TRADORA
              combines plain-English Malaysian market lessons, transparent fee-drag calculation, and
              an RM 10,000 cash-only virtual portfolio in one risk-free platform.
            </p>

            <div className="tradora-glass mt-6 grid gap-5 rounded-2xl p-5 sm:grid-cols-2">
              <div>
                <h2 className="tradora-kicker text-xs sm:text-sm">Target Customers</h2>
                <p className="tradora-body mt-1.5 text-sm">
                  Malaysian university students and first-time retail investors managing modest
                  Ringgit allowances or early career savings.
                </p>
              </div>
              <div>
                <h2 className="tradora-kicker text-xs sm:text-sm">Platform Purpose</h2>
                <p className="tradora-body mt-1.5 text-sm">
                  To close the financial literacy gap before young adults open live brokerage
                  accounts—teaching board lots, ETFs, fee impact, and scam protection without
                  financial loss.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="tradora-h2 text-2xl sm:text-3xl">
              Who we serve &amp; what we stand for
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Reveal delayMs={0}>
              <div className="tradora-card tradora-glass h-full rounded-2xl p-6">
                <GraduationCap className="h-5 w-5 text-[#c485ff]" aria-hidden="true" />
                <h3 className="tradora-h3 mt-4 text-lg">
                  Malaysian University Students
                </h3>
                <p className="tradora-body mt-2 text-sm">
                  Whether you manage PTPTN allowances, internship stipends, or part-time income,
                  TRADORA uses realistic Ringgit examples—like RM 170–RM 300 1-lot ETF trades—rather
                  than unattainable RM 50,000 portfolios.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={85}>
              <div className="tradora-card tradora-glass h-full rounded-2xl p-6">
                <BookOpen className="h-5 w-5 text-[#c485ff]" aria-hidden="true" />
                <h3 className="tradora-h3 mt-4 text-lg">First-Time Investors</h3>
                <p className="tradora-body mt-2 text-sm">
                  Understand the mechanics of Bursa Malaysia’s Main and ACE Markets,
                  Shariah-compliant screenings, dividend yields, and fee drag before opening a live
                  CDS and brokerage account.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={170}>
              <div className="tradora-card tradora-glass h-full rounded-2xl p-6">
                <ShieldCheck className="h-5 w-5 text-[#c485ff]" aria-hidden="true" />
                <h3 className="tradora-h3 mt-4 text-lg">
                  Risk Education Before Execution
                </h3>
                <p className="tradora-body mt-2 text-sm">
                  Every market counter and order ticket highlights real business and volatility
                  risks, reinforcing emergency-fund discipline, NSRC 997 scam reporting, and SC
                  Investor Alert verification.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={255}>
              <div className="tradora-card tradora-glass h-full rounded-2xl p-6">
                <TrendingUp className="h-5 w-5 text-[#c485ff]" aria-hidden="true" />
                <h3 className="tradora-h3 mt-4 text-lg">
                  Practice Without Financial Loss
                </h3>
                <p className="tradora-body mt-2 text-sm">
                  Our RM 10,000 virtual portfolio lets young adults experience diversification,
                  transaction fees, and market fluctuations firsthand with zero real-money stakes.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-[#9312ff]/20 py-14">
        <Reveal>
          <div className="tradora-glass mx-auto flex max-w-6xl flex-col justify-between gap-6 rounded-2xl p-6 sm:px-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="tradora-kicker text-xs">Mandatory Academic Disclaimer</p>
              <h2 className="tradora-h2 mt-1 text-xl">
                Educational Notice &amp; Transparency
              </h2>
              <p className="tradora-glass-subtle tradora-body mt-3 rounded-xl p-4 text-sm text-[#f7f7f8]">
                This website and digital trading platform are developed for educational purposes only
                as part of BWBBK2013 Bank Management. The platform does not provide actual
                financial services or investment advice.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="tradora-btn-primary group inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold hover:-translate-y-0.5"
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
                className="tradora-glass inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-[#f7f7f8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9312ff]"
              >
                <span>Try Demo Portfolio</span>
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
