import { ArrowDownRight, ArrowUpRight, Bell, Info, Search } from 'lucide-react';
import { useState } from 'react';
import { PriceChart } from '../components/PriceChart';
import { Reveal } from '../components/Reveal';
import {
  formatRM,
  SIMULATED_AS_AT,
  type InstrumentCategory,
  type MarketInstrument,
  type RiskLevel,
} from '../data/tradoraData';

interface MarketPageProps {
  instruments: MarketInstrument[];
  onTradeSymbol: (symbol: string) => void;
}

type CategoryFilter = 'All' | InstrumentCategory;
type RiskFilter = 'All' | RiskLevel;

export function MarketPage({ instruments, onTradeSymbol }: MarketPageProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [riskFilter, setRiskFilter] = useState<RiskFilter>('All');
  const [selectedSymbol, setSelectedSymbol] = useState<string>(instruments[0]?.symbol ?? 'MAYBANK');
  const [alerts, setAlerts] = useState<Record<string, boolean>>({});

  const filtered = instruments.filter((item) => {
    const matchesSearch =
      item.symbol.toLowerCase().includes(search.trim().toLowerCase()) ||
      item.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      item.bursaCode.toLowerCase().includes(search.trim().toLowerCase()) ||
      item.sector.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
    const matchesRisk = riskFilter === 'All' || item.risk === riskFilter;
    return matchesSearch && matchesCat && matchesRisk;
  });

  const selected =
    instruments.find((i) => i.symbol === selectedSymbol) ?? filtered[0] ?? instruments[0];
  const selectedChange = selected.price - selected.previousClose;
  const selectedPct = (selectedChange / selected.previousClose) * 100;
  const selectedPositive = selectedChange >= 0;

  const toggleAlert = (symbol: string) => {
    setAlerts((prev) => ({ ...prev, [symbol]: !prev[symbol] }));
  };

  return (
    <div className="py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="tradora-hero-in flex flex-col justify-between gap-4 border-b border-[#9312ff]/20 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tradora-kicker text-xs sm:text-sm">
              Markets &amp; Products · Bursa Malaysia Explorer
            </p>
            <h1 className="tradora-h1 mt-2 text-balance text-3xl sm:text-4xl">
              Explore Malaysian stocks, ETFs, and REITs in plain English.
            </h1>
            <p className="tradora-body mt-3 text-[15px] sm:text-base">
              Compare 1-lot minimum costs (100 units), simulated dividend yields, Shariah
              classifications, and key risks before practicing in your virtual portfolio.
            </p>
          </div>
          <p className="font-mono text-xs font-medium text-[#c485ff]">
            Simulated data, as at {SIMULATED_AS_AT} · Quoted in MYR (RM)
          </p>
        </div>

        {/* Scope Note: Why International Equities Are Excluded */}
        <Reveal>
          <div className="tradora-glass mt-6 flex items-start gap-3 rounded-xl p-4 text-xs leading-relaxed text-[#f7f7f8]/90 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#c485ff]" aria-hidden="true" />
            <p>
              <strong className="text-[#f7f7f8]">Product Scope Note: </strong>
              TRADORA focuses strictly on <strong className="text-[#c485ff]">Bursa Malaysia stocks,
              ETFs, and REITs</strong>. International equities (such as US or Hong Kong stocks) are
              intentionally excluded for now to keep learning simple for beginners and avoid foreign
              exchange (FX) currency conversion risk and cross-border fee complexity.
            </p>
          </div>
        </Reveal>

        {/* Search & Filter Toolbar */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#d8d4e2]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ticker, code, or sector..."
              aria-label="Search Bursa Malaysia instruments"
              className="tradora-glass-subtle min-h-11 w-full rounded-lg pr-4 pl-10 text-sm text-[#f7f7f8] placeholder:text-[#d8d4e2] focus:border-[#9312ff] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="tradora-glass-subtle flex items-center gap-1 rounded-lg p-1"
              role="group"
              aria-label="Filter by instrument category"
            >
              {(['All', 'Bursa Stock', 'ETF', 'REIT'] as CategoryFilter[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-9 shrink-0 whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                    categoryFilter === cat
                      ? 'tradora-btn-primary'
                      : 'text-[#d8d4e2] hover:text-[#f7f7f8]'
                  }`}
                >
                  {cat === 'All' ? 'All Assets' : cat}
                </button>
              ))}
            </div>

            <div
              className="tradora-glass-subtle flex items-center gap-1 rounded-lg p-1"
              role="group"
              aria-label="Filter by risk level"
            >
              {(['All', 'Low', 'Moderate', 'Higher'] as RiskFilter[]).map((risk) => (
                <button
                  key={risk}
                  type="button"
                  onClick={() => setRiskFilter(risk)}
                  className={`min-h-9 shrink-0 whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                    riskFilter === risk
                      ? 'tradora-btn-primary'
                      : 'text-[#d8d4e2] hover:text-[#f7f7f8]'
                  }`}
                >
                  {risk === 'All' ? 'All Risk' : `${risk} Risk`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Two-Zone Market Explorer */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="tradora-glass overflow-x-auto rounded-2xl">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#9312ff]/20 text-xs text-[#d8d4e2]">
                    <th className="px-4 py-3.5 font-medium">Counter</th>
                    <th className="px-4 py-3.5 font-medium">Type &amp; Risk</th>
                    <th className="px-4 py-3.5 text-right font-medium">Price (Sim.)</th>
                    <th className="px-4 py-3.5 text-right font-medium">1 Lot (100u)</th>
                    <th className="px-4 py-3.5 text-right font-medium">Yield (Sim.)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#9312ff]/15">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-sm text-[#d8d4e2]">
                        No instruments match your current filter. Clear search or choose All
                        Assets.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((item) => {
                      const diff = item.price - item.previousClose;
                      const pct = (diff / item.previousClose) * 100;
                      const pos = diff >= 0;
                      const active = selected.symbol === item.symbol;
                      return (
                        <tr
                          key={item.symbol}
                          onClick={() => setSelectedSymbol(item.symbol)}
                          className={`cursor-pointer transition-colors ${
                            active ? 'bg-[#9312ff]/20' : 'hover:bg-[#9312ff]/10'
                          }`}
                        >
                          <td className="px-4 py-3.5">
                            <div className="font-mono font-semibold text-[#f7f7f8]">
                              {item.symbol}{' '}
                              <span className="text-xs font-normal text-[#d8d4e2]">
                                {item.bursaCode}
                              </span>
                            </div>
                            <div className="mt-0.5 text-xs text-[#d8d4e2]">{item.name}</div>
                          </td>
                          <td className="px-4 py-3.5 text-xs text-[#f7f7f8]/85">
                            <div>{item.category}</div>
                            <div className="mt-0.5 text-[#d8d4e2]">{item.risk} Risk</div>
                          </td>
                          <td className="px-4 py-3.5 text-right font-mono tabular-nums">
                            <div className="font-semibold text-[#f7f7f8]">
                              {formatRM(item.price)}
                            </div>
                            <div
                              className={`mt-0.5 inline-flex items-center justify-end gap-0.5 text-xs ${
                                pos ? 'text-emerald-400' : 'text-rose-400'
                              }`}
                            >
                              {pos ? (
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              ) : (
                                <ArrowDownRight className="h-3 w-3" aria-hidden="true" />
                              )}
                              <span>
                                {pos ? '+' : ''}
                                {pct.toFixed(2)}%
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-right font-mono text-[#f7f7f8] tabular-nums">
                            {formatRM(item.price * 100)}
                          </td>
                          <td className="px-4 py-3.5 text-right font-mono text-[#d8d4e2] tabular-nums">
                            {item.dividendYield.toFixed(2)}%
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 text-xs text-[#d8d4e2]">
              All displayed prices, changes, and dividend yields represent simulated educational data,
              as at {SIMULATED_AS_AT}.
            </p>
          </Reveal>

          {/* Educational Inspector */}
          <aside className="lg:col-span-5">
            <Reveal delayMs={100}>
              <div className="tradora-card tradora-glass rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="tradora-kicker font-mono text-xs">
                      Bursa Code {selected.bursaCode} · {selected.category} · {selected.shariahStatus}
                    </p>
                    <h2 className="tradora-h2 mt-1 text-xl">{selected.name}</h2>
                    <p className="tradora-body text-xs">
                      Sector: {selected.sector} · Simulated data, as at {SIMULATED_AS_AT}
                    </p>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div className="text-xl font-bold text-[#f7f7f8]">
                      {formatRM(selected.price)}
                    </div>
                    <div
                      className={`mt-0.5 inline-flex items-center gap-1 text-xs font-semibold ${
                        selectedPositive ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {selectedPositive ? (
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {selectedPositive ? '+' : ''}
                        {selectedPct.toFixed(2)}% ({selectedPositive ? 'Up' : 'Down'})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <PriceChart
                    data={selected.history}
                    symbol={selected.symbol}
                    positive={selectedPositive}
                  />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 border-y border-[#9312ff]/20 py-4 font-mono text-xs tabular-nums">
                  <div>
                    <p className="font-sans text-[#d8d4e2]">1 Lot Cost</p>
                    <p className="mt-1 font-semibold text-[#f7f7f8]">
                      {formatRM(selected.price * 100)}
                    </p>
                  </div>
                  <div>
                    <p className="font-sans text-[#d8d4e2]">Sim. Div. Yield</p>
                    <p className="mt-1 font-semibold text-[#c485ff]">
                      {selected.dividendYield.toFixed(2)}%
                    </p>
                  </div>
                  <div>
                    <p className="font-sans text-[#d8d4e2]">Risk Level</p>
                    <p className="mt-1 font-sans font-semibold text-[#f7f7f8]">{selected.risk}</p>
                  </div>
                </div>

                <div className="mt-5 space-y-4 text-sm leading-relaxed">
                  <div>
                    <h3 className="tradora-h3">What This Instrument Is</h3>
                    <p className="tradora-body mt-1">{selected.summary}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#c485ff]">Why Beginners Study It</h3>
                    <p className="tradora-body mt-1">{selected.studentTakeaway}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-amber-300">Key Risk to Watch</h3>
                    <p className="tradora-body mt-1">{selected.riskNote}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onTradeSymbol(selected.symbol)}
                    className="tradora-btn-primary flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span>Practice {selected.symbol} in Demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleAlert(selected.symbol)}
                    aria-pressed={Boolean(alerts[selected.symbol])}
                    className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors ${
                      alerts[selected.symbol]
                        ? 'border-[#9312ff] bg-[#9312ff]/25 text-[#f7f7f8]'
                        : 'border-[#9312ff]/30 bg-[rgba(10,8,20,0.75)] text-[#d8d4e2] hover:border-[#9312ff]/70 hover:text-[#f7f7f8]'
                    }`}
                  >
                    <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{alerts[selected.symbol] ? 'Alert Set' : 'Price Alert'}</span>
                  </button>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </div>
  );
}
