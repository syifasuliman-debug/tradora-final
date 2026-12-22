import { Check, ExternalLink } from 'lucide-react';
import { Reveal } from './Reveal';

interface BenchmarkColumn {
  dimension: string;
  tradora: string;
  rakuten: string;
  moomoo: string;
  fsmone: string;
}

const BENCHMARK_ROWS: BenchmarkColumn[] = [
  {
    dimension: 'Products Offered',
    tradora:
      'Simulated Bursa Malaysia stocks, ETFs, and REITs only (international equities excluded for beginner simplicity).',
    rakuten:
      'Bursa Malaysia equities, ETFs, REITs, warrants; plus US (NYSE/NASDAQ) and Hong Kong (HKEX) equities via Cash Upfront / Contra.',
    moomoo:
      'Bursa Malaysia shares, ETFs, REITs, warrants; plus US, HK, Singapore, and China A-Shares (Stock Connect), options & futures.',
    fsmone:
      'Bursa Malaysia stocks & ETFs, global exchanges (US/SGX/HKEX/LSE), Unit Trusts (EPF i-Invest), PRS, OTC bonds & managed portfolios.',
  },
  {
    dimension: 'Brokerage & Platform Fees',
    tradora:
      'Proposed educational formula: max(RM 8.00, 0.08%), 0.03% clearing (max RM 1,000), RM 1.50/RM 1,000 stamp duty, 8% SST where applicable.',
    rakuten:
      'Bursa Cash Upfront tiered brokerage starting from RM 1.00 (<RM 100 trade); US 0.10% (min USD 0.88, max USD 25); 0.03% clearing; 8% SST on specific instruments. Exact higher Bursa brackets: Refer to official website.',
    moomoo:
      'Bursa 0.03% commission + RM 3.00 platform fee/order (promotional RM 0 commission periods); 0.03% clearing (max RM 1,000); 8% SST; ETF stamp duty exempt until 31 Dec 2028; free CDS.',
    fsmone:
      'Bursa stocks & ETFs 0.03% (min RM 3.80), RM 0 platform fee, free CDS opening; ETF Regular Savings Plan (RSP) from RM 100/month at 0% processing fee.',
  },
  {
    dimension: 'Digital Features',
    tradora:
      'RM 10,000 virtual demo portfolio, Bursa order book simulator, fee-drag calculator, 4-module curriculum & quizzes.',
    rakuten:
      'Fully online onboarding, web dashboard & iSPEED.my mobile app, multi-market unified Cash Upfront account.',
    moomoo:
      'Stock screener (fundamental & technical filters), heat maps, earnings calendar, and virtual paper trading.',
    fsmone:
      'Multi-asset web/mobile app, fund/stock selectors, research tools, MYR Auto-Sweep cash management & online IPO subscriptions.',
  },
  {
    dimension: 'Customer Experience',
    tradora:
      'Plain-English student interface tailored for small Ringgit budgets (1-lot costs & zero real-money pressure).',
    rakuten:
      '100% online account opening (reported within an hour on official site). Support SLA metrics: Refer to official website.',
    moomoo:
      'Feature-rich mobile & desktop app suited for active screeners. Support response metrics: Refer to official website.',
    fsmone:
      'DIY multi-asset wealth supermart with local research commentary. Support metrics: Refer to official website.',
  },
  {
    dimension: 'Investor Protection & Regulation',
    tradora:
      'Educational sandbox only (BWBBK2013); zero real funds, cash-only simulation, 997 NSRC & SC Alert List education.',
    rakuten:
      'Joint venture of Kenanga Investment Bank & Rakuten Securities; SC restricted CMSL holder; Multi-Factor Authentication (MFA).',
    moomoo:
      'Moomoo Securities Malaysia Sdn. Bhd., SC CMSL No. eCMSL/A0397/2024; Bursa participating member; segregated client assets; anti-scam notices.',
    fsmone:
      'Operated by iFAST Capital Sdn. Bhd., SC CMSL No. eCMSL/A0229/2008. Additional asset custody details: Refer to official website.',
  },
];

const POSITIONING_POINTS = [
  {
    title: 'Built for Pre-Brokerage Readiness',
    text: 'Unlike Rakuten Trade, Moomoo Malaysia, and FSMOne—which execute live securities orders under SC licenses—TRADORA fills the pre-account education stage with RM 10,000 virtual practice.',
  },
  {
    title: 'No Multi-Market Overwhelm',
    text: 'Benchmarked platforms offer US, Hong Kong, Singapore, and complex derivatives. TRADORA intentionally focuses on Bursa Malaysia stocks, ETFs, and REITs so beginners master local 100-unit lots first.',
  },
  {
    title: 'Small-Budget Fee Drag Awareness',
    text: 'Comparing Moomoo’s RM 3.00 platform fee, FSMOne’s RM 3.80 minimum, and traditional RM 8.00 minimums, TRADORA teaches students how fixed minimums erode RM 150 trades (~6.4% under the RM 8.00 tier).',
  },
  {
    title: 'Integrated Learning + Risk Guardrails',
    text: 'Rather than separating research articles from order screens, TRADORA pairs quizzes, Shariah notes, NSRC 997 scam education, and cash-only execution inside one guided flow.',
  },
];

export function CompetitivePositioning() {
  return (
    <section id="benchmarking" className="py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="tradora-hero-in max-w-3xl">
            <p className="tradora-kicker text-xs sm:text-sm">
              Industry Benchmarking &amp; Competitive Positioning
            </p>
            <h1 className="tradora-h1 mt-2 text-balance text-3xl sm:text-4xl">
              Comparing TRADORA against 3 licensed Malaysian digital platforms.
            </h1>
            <p className="tradora-body mt-3 text-[15px] sm:text-base">
              Data below is sourced strictly from the official Malaysian websites of Rakuten Trade,
              Moomoo Malaysia, and FSMOne Malaysia. Items not published in official fee/feature
              summaries are marked &ldquo;Refer to official website&rdquo;.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={70}>
          <div className="tradora-glass mt-8 overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[820px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#9312ff]/25 bg-[rgba(10,8,20,0.85)] text-xs font-bold text-[#f7f7f8]">
                  <th className="px-4 py-4">Dimension</th>
                  <th className="bg-[#9312ff]/20 px-4 py-4 text-[#e2c2ff]">
                    TRADORA (Educational)
                  </th>
                  <th className="px-4 py-4">
                    Rakuten Trade
                    <a
                      href="https://www.rakutentrade.my"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 flex items-center gap-1 font-normal text-[#c485ff] hover:underline"
                    >
                      <span>rakutentrade.my</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </th>
                  <th className="px-4 py-4">
                    Moomoo Malaysia
                    <a
                      href="https://www.moomoo.com/my"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 flex items-center gap-1 font-normal text-[#c485ff] hover:underline"
                    >
                      <span>moomoo.com/my</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </th>
                  <th className="px-4 py-4">
                    FSMOne Malaysia
                    <a
                      href="https://www.fsmone.com.my"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 flex items-center gap-1 font-normal text-[#c485ff] hover:underline"
                    >
                      <span>fsmone.com.my</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9312ff]/15">
                {BENCHMARK_ROWS.map((row) => (
                  <tr key={row.dimension} className="align-top transition-colors hover:bg-[#9312ff]/5">
                    <td className="px-4 py-4 font-semibold text-[#f7f7f8]">{row.dimension}</td>
                    <td className="bg-[#9312ff]/10 px-4 py-4 text-[#f7f7f8]">{row.tradora}</td>
                    <td className="px-4 py-4 text-[#f7f7f8]/85">{row.rakuten}</td>
                    <td className="px-4 py-4 text-[#f7f7f8]/85">{row.moomoo}</td>
                    <td className="px-4 py-4 text-[#f7f7f8]/85">{row.fsmone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Competitive Positioning grounded directly in the Benchmarking Table */}
        <div className="tradora-glass mt-12 rounded-2xl p-6 text-[#f7f7f8] sm:p-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="tradora-kicker text-xs">
                Why TRADORA · Evidence-Based Positioning
              </p>
              <h2 className="tradora-h2 mt-1.5 text-2xl">
                Competitive positioning derived from our Malaysian broker benchmark
              </h2>
              <p className="tradora-body mt-2 text-sm">
                Rather than competing with SC-licensed live brokers on execution speed, TRADORA
                serves the underserved student learning phase identified across the benchmark table
                above.
              </p>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {POSITIONING_POINTS.map((pt, idx) => (
              <Reveal key={pt.title} delayMs={idx * 70}>
                <div className="tradora-card tradora-glass-subtle h-full rounded-xl p-5">
                  <div className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c485ff]" aria-hidden="true" />
                    <div>
                      <h3 className="tradora-h3 text-base">{pt.title}</h3>
                      <p className="tradora-body mt-1.5 text-sm">{pt.text}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
