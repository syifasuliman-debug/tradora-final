import { useState } from 'react';
import {
  calculateBursaFeeBreakdown,
  CURRENT_SST_RATE,
  formatRM,
} from '../data/tradoraData';
import { Reveal } from './Reveal';

const FEE_ROWS = [
  {
    item: 'Brokerage Fee',
    rate: 'max(RM 8.00, 0.08% of trade value)',
    notes:
      'Charged per executed Buy or Sell order. Trades below RM 10,000 pay the RM 8.00 minimum, causing higher percentage cost on tiny orders.',
  },
  {
    item: 'Bursa Malaysia Clearing Fee',
    rate: '0.03% of trade value (Max. RM 1,000.00)',
    notes:
      'Paid to Bursa Malaysia Clearing Sdn Bhd for trade settlement and clearing operations.',
  },
  {
    item: 'Statutory Stamp Duty',
    rate: 'RM 1.50 per RM 1,000 or part thereof (Max. RM 1,000.00)',
    notes:
      'Rounded up to the next RM 1,000 bracket on contract value (subject to applicable statutory caps or ETF exemptions).',
  },
  {
    item: 'Service Tax (SST) on Brokerage',
    rate: `${(CURRENT_SST_RATE * 100).toFixed(0)}% (MySST standard rate, where applicable — rate to be confirmed on the Royal Malaysian Customs MySST website)`,
    notes:
      'Under the Royal Malaysian Customs Department (MySST), Malaysia’s standard 8% Service Tax applies to taxable brokerage/platform fee components where applicable (rate to be confirmed on the Royal Malaysian Customs MySST website).',
  },
  {
    item: 'Other Potential Charges',
    rate: 'RM 0 on TRADORA · Varies at live brokers',
    notes:
      'May include one-time CDS account setup (~RM 10 at live brokers), nominee dividend/custody handling, interbank settlement fees, or optional live market data subscriptions.',
  },
];

const TRADE_EXAMPLES = [150, 830, 2024];

export function FeeScheduleSection() {
  const [calcValue, setCalcValue] = useState(150);
  const [includeSst, setIncludeSst] = useState(false);

  const breakdown = calculateBursaFeeBreakdown(calcValue, includeSst);
  const feePct = calcValue > 0 ? (breakdown.total / calcValue) * 100 : 0;

  return (
    <section id="fees-schedule" className="py-14 text-[#f7f7f8]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="tradora-hero-in max-w-3xl">
            <p className="tradora-kicker text-xs sm:text-sm">
              Fees &amp; Charges · Proposed Schedule
            </p>
            <h1 className="tradora-h1 mt-2 text-balance text-3xl sm:text-4xl">
              Transparent Bursa Malaysia fee formula &amp; small-trade impact.
            </h1>
            <p className="tradora-body mt-3 text-[15px] sm:text-base">
              Every example, order simulator, and portfolio trade on TRADORA applies the exact
              proposed schedule below so students see how minimum brokerage and statutory fees affect
              small Ringgit investments.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="tradora-glass mt-8 overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#9312ff]/25 bg-[rgba(10,8,20,0.8)] text-xs font-bold text-[#f7f7f8]">
                  <th className="px-5 py-3.5">Fee / Charge Component</th>
                  <th className="px-5 py-3.5">Proposed Formula / Rate</th>
                  <th className="px-5 py-3.5">Retail-Friendly Explanation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9312ff]/15">
                {FEE_ROWS.map((row) => (
                  <tr key={row.item} className="transition-colors hover:bg-[#9312ff]/10">
                    <td className="px-5 py-4 font-semibold text-[#f7f7f8]">{row.item}</td>
                    <td className="px-5 py-4 font-mono text-xs font-bold text-[#c485ff] tabular-nums">
                      {row.rate}
                    </td>
                    <td className="px-5 py-4 text-[#f7f7f8]/85">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 px-1 text-sm text-[#d8d4e2]">
            <span className="font-semibold text-[#c485ff]">Example: </span>
            buying RM2,024 of shares costs RM8.00 brokerage + RM0.61 clearing + RM4.50 stamp duty =
            RM13.11 total fees.
          </p>
        </Reveal>

        {/* Interactive Fee Calculator */}
        <Reveal delayMs={100}>
          <div className="tradora-glass mt-8 grid gap-6 rounded-2xl p-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold text-[#c485ff]">Interactive Fee Calculator</p>
              <h2 className="mt-1 text-xl font-bold text-[#f7f7f8]">
                Test how trade size changes fee percentage
              </h2>
              <p className="mt-2 text-sm text-[#d8d4e2]">
                Try RM 150 vs. RM 830 (500 units @ RM 1.66) vs. RM 2,024 (200 units @ RM 10.12).
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="fee-calc-input" className="font-semibold text-[#f7f7f8]">
                      Trade Value (RM)
                    </label>
                    <span className="font-mono font-bold text-[#c485ff] tabular-nums">
                      {formatRM(calcValue)}
                    </span>
                  </div>
                  <input
                    id="fee-calc-input"
                    type="range"
                    min={100}
                    max={5000}
                    step={10}
                    value={calcValue}
                    onChange={(e) => setCalcValue(Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#9312ff]/25 accent-[#9312ff]"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {TRADE_EXAMPLES.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setCalcValue(amt)}
                        className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                          calcValue === amt
                            ? 'tradora-btn-primary border-transparent'
                            : 'border-[#9312ff]/30 bg-[rgba(10,8,20,0.75)] text-[#f7f7f8] hover:border-[#9312ff]'
                        }`}
                      >
                        {formatRM(amt)}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#f7f7f8]">
                  <input
                    type="checkbox"
                    checked={includeSst}
                    onChange={(e) => setIncludeSst(e.target.checked)}
                    className="h-4 w-4 rounded border-[#9312ff]/40 accent-[#9312ff]"
                  />
                  <span>Include 8% SST on brokerage (where applicable per MySST)</span>
                </label>
              </div>
            </div>

            <div className="tradora-glass-subtle rounded-xl p-5 lg:col-span-6">
              <h3 className="text-sm font-bold text-[#f7f7f8]">Exact Charge Breakdown</h3>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#d8d4e2]">Brokerage (max RM 8.00, 0.08%)</dt>
                  <dd className="font-mono font-semibold text-[#f7f7f8] tabular-nums">
                    {formatRM(breakdown.brokerage)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#d8d4e2]">Bursa Clearing Fee (0.03%)</dt>
                  <dd className="font-mono font-semibold text-[#f7f7f8] tabular-nums">
                    {formatRM(breakdown.clearing)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#d8d4e2]">Stamp Duty (RM 1.50 / RM 1,000)</dt>
                  <dd className="font-mono font-semibold text-[#f7f7f8] tabular-nums">
                    {formatRM(breakdown.stampDuty)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#d8d4e2]">SST (8% on brokerage, where applicable)</dt>
                  <dd className="font-mono font-semibold text-[#f7f7f8] tabular-nums">
                    {formatRM(breakdown.sst)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#9312ff]/20 pt-3 text-base font-bold text-[#f7f7f8]">
                  <dt>Total Estimated Fees</dt>
                  <dd className="font-mono text-[#c485ff] tabular-nums">
                    {formatRM(breakdown.total)} ({feePct.toFixed(2)}%)
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>

        {/* Reference Scenarios */}
        <Reveal delayMs={140}>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {TRADE_EXAMPLES.map((amount) => {
              const base = calculateBursaFeeBreakdown(amount, false);
              const withSst = calculateBursaFeeBreakdown(amount, true);
              const pct = (base.total / amount) * 100;
              return (
                <div key={amount} className="tradora-card tradora-glass rounded-xl p-5">
                  <p className="text-xs font-semibold text-[#d8d4e2]">Example Trade Value</p>
                  <p className="mt-1 font-mono text-xl font-bold text-[#f7f7f8] tabular-nums">
                    {formatRM(amount)}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-[#9312ff]/20 pt-3 text-xs">
                    <span className="font-medium text-[#d8d4e2]">Base Charges</span>
                    <span className="font-mono font-bold text-[#c485ff] tabular-nums">
                      {formatRM(base.total)} ({pct.toFixed(1)}%)
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] font-medium text-[#d8d4e2] tabular-nums">
                    With 8% SST on brokerage: {formatRM(withSst.total)}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#f7f7f8]/85">
                    {amount === 150
                      ? 'RM 150 trades lose about 6.4% immediately in base charges (RM 9.55), showing why batching savings matters.'
                      : amount === 830
                        ? 'Matches starter trade: 500 units @ RM 1.66 (RM 830.00) incurs RM 9.75 base fees.'
                        : 'Matches starter trade: 200 units @ RM 10.12 (RM 2,024.00) incurs RM 13.11 base fees.'}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
