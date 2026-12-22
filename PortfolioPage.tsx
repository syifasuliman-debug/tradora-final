import { ArrowDownRight, ArrowUpRight, RefreshCw, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Reveal } from '../components/Reveal';
import {
  calculateBursaFeeBreakdown,
  formatRM,
  SIMULATED_AS_AT,
  type MarketInstrument,
  type PageId,
  type PortfolioHolding,
  type TradeRecord,
} from '../data/tradoraData';

interface PortfolioPageProps {
  instruments: MarketInstrument[];
  cash: number;
  holdings: PortfolioHolding[];
  trades: TradeRecord[];
  initialTradeSymbol: string;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onExecuteTrade: (params: {
    side: 'BUY' | 'SELL';
    symbol: string;
    lots: number;
    includeSst: boolean;
  }) => { ok: boolean; message: string };
  onSimulateMarketDay: () => void;
  onResetPortfolio: () => void;
}

export function PortfolioPage({
  instruments,
  cash,
  holdings,
  trades,
  initialTradeSymbol,
  onNavigate,
  onExecuteTrade,
  onSimulateMarketDay,
  onResetPortfolio,
}: PortfolioPageProps) {
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY');
  const [selectedSymbol, setSelectedSymbol] = useState(initialTradeSymbol);
  const [lots, setLots] = useState(1);
  const [includeSst, setIncludeSst] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [barTick, setBarTick] = useState(0);

  useEffect(() => {
    setSelectedSymbol(initialTradeSymbol);
  }, [initialTradeSymbol]);

  const selectedInstrument =
    instruments.find((i) => i.symbol === selectedSymbol) ?? instruments[0];
  const existingHolding = holdings.find((h) => h.symbol === selectedInstrument.symbol);
  const units = Math.max(1, lots) * 100;
  const grossAmount = Number((selectedInstrument.price * units).toFixed(2));
  const feeBreakdown = calculateBursaFeeBreakdown(grossAmount, includeSst);
  const totalImpact =
    side === 'BUY'
      ? Number((grossAmount + feeBreakdown.total).toFixed(2))
      : Number(Math.max(0, grossAmount - feeBreakdown.total).toFixed(2));

  const canAffordBuy = side === 'BUY' && cash >= totalImpact;
  const canSell = side === 'SELL' && (existingHolding?.units ?? 0) >= units;
  const orderValid = side === 'BUY' ? canAffordBuy : canSell;

  let investedValue = 0;
  let totalCostBasis = 0;
  let stockValue = 0;
  let etfValue = 0;
  let reitValue = 0;

  const enrichedHoldings = holdings.map((holding) => {
    const inst = instruments.find((i) => i.symbol === holding.symbol) ?? instruments[0];
    const marketValue = holding.units * inst.price;
    const costBasis = holding.units * holding.avgCost;
    const pnl = marketValue - costBasis;
    const pnlPct = costBasis > 0 ? (pnl / costBasis) * 100 : 0;

    investedValue += marketValue;
    totalCostBasis += costBasis;
    if (inst.category === 'Bursa Stock') stockValue += marketValue;
    if (inst.category === 'ETF') etfValue += marketValue;
    if (inst.category === 'REIT') reitValue += marketValue;

    return {
      ...holding,
      instrument: inst,
      marketValue,
      costBasis,
      pnl,
      pnlPct,
    };
  });

  const totalPortfolioValue = cash + investedValue;
  const unrealizedPnl = investedValue - totalCostBasis;
  const unrealizedPct = totalCostBasis > 0 ? (unrealizedPnl / totalCostBasis) * 100 : 0;
  const pnlPositive = unrealizedPnl >= 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onExecuteTrade({
      side,
      symbol: selectedInstrument.symbol,
      lots: Math.max(1, lots),
      includeSst,
    });
    setStatusMessage({ ok: res.ok, text: res.message });
  };

  const cashPct = totalPortfolioValue > 0 ? (cash / totalPortfolioValue) * 100 : 100;
  const stockPct = totalPortfolioValue > 0 ? (stockValue / totalPortfolioValue) * 100 : 0;
  const etfPct = totalPortfolioValue > 0 ? (etfValue / totalPortfolioValue) * 100 : 0;
  const reitPct = totalPortfolioValue > 0 ? (reitValue / totalPortfolioValue) * 100 : 0;

  return (
    <div className="py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="tradora-hero-in flex flex-col justify-between gap-4 border-b border-[#9312ff]/20 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="tradora-kicker text-xs sm:text-sm">
              Virtual Practice Account · Simulated data, as at {SIMULATED_AS_AT}
            </p>
            <h1 className="tradora-h1 mt-2 text-balance text-3xl sm:text-4xl">
              Portfolio Demo Simulator
            </h1>
            <p className="tradora-body mt-3 text-[15px] sm:text-base">
              Practice buying and selling Bursa Malaysia stocks, ETFs, and REITs in 100-unit board
              lots using RM 10,000 in virtual money—zero real financial risk.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onSimulateMarketDay();
                setBarTick((t) => t + 1);
              }}
              className="tradora-glass inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-[#c485ff] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9312ff] hover:text-[#f7f7f8]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Simulate +1 Market Day</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onResetPortfolio();
                setStatusMessage({
                  ok: true,
                  text: 'Demo portfolio reset to RM 10,000.00 starter state.',
                });
              }}
              className="tradora-glass-subtle inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium text-[#d8d4e2] transition-colors hover:border-[#9312ff]/55 hover:text-[#f7f7f8]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Demo</span>
            </button>
          </div>
        </div>

        {/* 4-Metric Portfolio KPI Strip */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal delayMs={0}>
            <div className="tradora-card tradora-glass h-full rounded-xl p-5">
              <p className="text-xs text-[#d8d4e2]">Total Portfolio Value</p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#f7f7f8] tabular-nums">
                {formatRM(totalPortfolioValue)}
              </p>
              <p className="mt-1 text-xs text-[#d8d4e2]">Cash + Current Market Value</p>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="tradora-card tradora-glass h-full rounded-xl p-5">
              <p className="text-xs text-[#d8d4e2]">Available Virtual Cash</p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#c485ff] tabular-nums">
                {formatRM(cash)}
              </p>
              <p className="mt-1 text-xs text-[#d8d4e2]">{cashPct.toFixed(1)}% of portfolio</p>
            </div>
          </Reveal>

          <Reveal delayMs={140}>
            <div className="tradora-card tradora-glass h-full rounded-xl p-5">
              <p className="text-xs text-[#d8d4e2]">Invested Holdings</p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#f7f7f8] tabular-nums">
                {formatRM(investedValue)}
              </p>
              <p className="mt-1 text-xs text-[#d8d4e2]">
                {enrichedHoldings.length}{' '}
                {enrichedHoldings.length === 1 ? 'active position' : 'active positions'}
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={210}>
            <div className="tradora-card tradora-glass h-full rounded-xl p-5">
              <p className="text-xs text-[#d8d4e2]">Unrealized Gain / Loss</p>
              <div
                className={`mt-2 flex items-center gap-1.5 font-mono text-2xl font-bold tabular-nums ${
                  pnlPositive ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {pnlPositive ? (
                  <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                ) : (
                  <ArrowDownRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                )}
                <span>{formatRM(unrealizedPnl)}</span>
              </div>
              <p className="mt-1 font-mono text-xs text-[#f7f7f8]/85 tabular-nums">
                {pnlPositive ? '+' : ''}
                {unrealizedPct.toFixed(2)}% ({pnlPositive ? 'Gain' : 'Loss'})
              </p>
            </div>
          </Reveal>
        </div>

        {/* Main Workspace */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <Reveal>
              <section className="tradora-card tradora-glass rounded-xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="tradora-h2 text-base">
                    Portfolio Diversification Mix
                  </h2>
                  <span className="tradora-body text-xs">
                    Compare cash buffer vs. equities &amp; ETFs
                  </span>
                </div>
                <div
                  key={barTick}
                  className={`tradora-glass-subtle mt-3 flex h-3 w-full overflow-hidden rounded-full ${
                    barTick > 0 ? 'tradora-bar-updated' : ''
                  }`}
                >
                  <div
                    className="bg-[#8b8988] transition-all duration-500 ease-out"
                    style={{ width: `${cashPct}%` }}
                  />
                  <div
                    className="bg-[#9312ff] transition-all duration-500 ease-out"
                    style={{ width: `${etfPct}%` }}
                  />
                  <div
                    className="bg-[#f7f7f8] transition-all duration-500 ease-out"
                    style={{ width: `${stockPct}%` }}
                  />
                  <div
                    className="bg-[#c485ff] transition-all duration-500 ease-out"
                    style={{ width: `${reitPct}%` }}
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[#d8d4e2] tabular-nums">
                  <span>Cash {cashPct.toFixed(1)}%</span>
                  <span className="text-[#c485ff]">ETFs {etfPct.toFixed(1)}%</span>
                  <span className="text-[#f7f7f8]">Bursa Stocks {stockPct.toFixed(1)}%</span>
                  <span className="text-[#e2c2ff]">REITs {reitPct.toFixed(1)}%</span>
                </div>
              </section>
            </Reveal>

            {/* Current Holdings Table */}
            <Reveal delayMs={60}>
              <section className="tradora-card tradora-glass overflow-hidden rounded-xl">
                <div className="border-b border-[#9312ff]/20 px-5 py-4">
                  <h2 className="text-base font-semibold text-[#f7f7f8]">Current Holdings</h2>
                </div>

                {enrichedHoldings.length === 0 ? (
                  <div className="px-6 py-10 text-center">
                    <p className="text-sm font-medium text-[#f7f7f8]">No active holdings yet.</p>
                    <p className="mt-1 text-sm text-[#d8d4e2]">
                      Use the Order Ticket to practice buying your first Bursa stock or ETF lot.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#9312ff]/18 text-xs text-[#d8d4e2]">
                          <th className="px-5 py-3 font-medium">Asset</th>
                          <th className="px-5 py-3 text-right font-medium">Units</th>
                          <th className="px-5 py-3 text-right font-medium">Avg Cost</th>
                          <th className="px-5 py-3 text-right font-medium">Current (Sim.)</th>
                          <th className="px-5 py-3 text-right font-medium">Market Value</th>
                          <th className="px-5 py-3 text-right font-medium">Gain / Loss</th>
                          <th className="px-5 py-3 text-right font-medium">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#9312ff]/15">
                        {enrichedHoldings.map((row) => {
                          const pos = row.pnl >= 0;
                          return (
                            <tr key={row.symbol} className="hover:bg-[#9312ff]/10">
                              <td className="px-5 py-3.5">
                                <div className="font-mono font-semibold text-[#f7f7f8]">
                                  {row.symbol}
                                </div>
                                <div className="text-xs text-[#d8d4e2]">
                                  {row.instrument.category} · {row.instrument.risk} Risk
                                </div>
                              </td>
                              <td className="px-5 py-3.5 text-right font-mono text-[#f7f7f8] tabular-nums">
                                {row.units}
                              </td>
                              <td className="px-5 py-3.5 text-right font-mono text-[#d8d4e2] tabular-nums">
                                {formatRM(row.avgCost)}
                              </td>
                              <td className="px-5 py-3.5 text-right font-mono text-[#f7f7f8] tabular-nums">
                                {formatRM(row.instrument.price)}
                              </td>
                              <td className="px-5 py-3.5 text-right font-mono font-semibold text-[#f7f7f8] tabular-nums">
                                {formatRM(row.marketValue)}
                              </td>
                              <td
                                className={`px-5 py-3.5 text-right font-mono text-xs font-semibold tabular-nums ${
                                  pos ? 'text-emerald-400' : 'text-rose-400'
                                }`}
                              >
                                <div>
                                  {pos ? '+' : ''}
                                  {formatRM(row.pnl)}
                                </div>
                                <div>
                                  {pos ? '+' : ''}
                                  {row.pnlPct.toFixed(2)}%
                                </div>
                              </td>
                              <td className="px-5 py-3.5 text-right">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedSymbol(row.symbol);
                                    setSide('SELL');
                                    setLots(1);
                                  }}
                                  className="rounded-md border border-[#9312ff]/40 bg-[rgba(10,8,20,0.75)] px-2.5 py-1 text-xs font-medium text-[#c485ff] transition-colors hover:bg-[#9312ff] hover:text-[#f7f7f8]"
                                >
                                  Trade
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </Reveal>

            {/* Trade Ledger */}
            <Reveal delayMs={100}>
              <section className="tradora-card tradora-glass overflow-hidden rounded-xl">
                <div className="border-b border-[#9312ff]/20 px-5 py-4">
                  <h2 className="text-base font-semibold text-[#f7f7f8]">Practice Trade History</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#9312ff]/18 text-xs text-[#d8d4e2]">
                        <th className="px-5 py-3 font-medium">When</th>
                        <th className="px-5 py-3 font-medium">Side</th>
                        <th className="px-5 py-3 font-medium">Symbol</th>
                        <th className="px-5 py-3 text-right font-medium">Units</th>
                        <th className="px-5 py-3 text-right font-medium">Price</th>
                        <th className="px-5 py-3 text-right font-medium">Fees</th>
                        <th className="px-5 py-3 text-right font-medium">Net Cash Impact</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#9312ff]/15">
                      {trades.map((tr) => (
                        <tr key={tr.id}>
                          <td className="px-5 py-3 text-xs text-[#d8d4e2]">{tr.timestamp}</td>
                          <td
                            className={`px-5 py-3 font-mono text-xs font-semibold ${
                              tr.side === 'BUY' ? 'text-emerald-400' : 'text-rose-400'
                            }`}
                          >
                            {tr.side}
                          </td>
                          <td className="px-5 py-3 font-mono font-medium text-[#f7f7f8]">
                            {tr.symbol}
                          </td>
                          <td className="px-5 py-3 text-right font-mono text-[#f7f7f8] tabular-nums">
                            {tr.units}
                          </td>
                          <td className="px-5 py-3 text-right font-mono text-[#d8d4e2] tabular-nums">
                            {formatRM(tr.price)}
                          </td>
                          <td className="px-5 py-3 text-right font-mono text-[#c485ff] tabular-nums">
                            {formatRM(tr.fees)}
                          </td>
                          <td className="px-5 py-3 text-right font-mono font-medium text-[#f7f7f8] tabular-nums">
                            {tr.side === 'BUY' ? '-' : '+'}
                            {formatRM(tr.total)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </Reveal>
          </div>

          {/* Right Column: Practice Order Ticket */}
          <aside className="lg:col-span-4">
            <Reveal delayMs={120}>
              <form
                onSubmit={handleSubmit}
                className="tradora-card tradora-glass sticky top-24 rounded-2xl p-6"
              >
                <h2 className="tradora-h2 text-lg">Place Virtual Order</h2>
                <p className="tradora-body mt-1 text-xs">
                  1 Board Lot = 100 units · Simulated data, as at {SIMULATED_AS_AT}
                </p>

                <div className="tradora-glass-subtle mt-5 grid grid-cols-2 gap-1 rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSide('BUY');
                      setStatusMessage(null);
                    }}
                    className={`min-h-10 rounded-md text-xs font-semibold transition-colors ${
                      side === 'BUY'
                        ? 'tradora-btn-primary'
                        : 'text-[#d8d4e2] hover:text-[#f7f7f8]'
                    }`}
                  >
                    Buy Lots
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSide('SELL');
                      setStatusMessage(null);
                    }}
                    className={`min-h-10 rounded-md text-xs font-semibold transition-colors ${
                      side === 'SELL'
                        ? 'tradora-btn-primary'
                        : 'text-[#d8d4e2] hover:text-[#f7f7f8]'
                    }`}
                  >
                    Sell Lots
                  </button>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="order-symbol"
                      className="block text-xs font-medium text-[#f7f7f8]"
                    >
                      Select Instrument
                    </label>
                    <select
                      id="order-symbol"
                      value={selectedInstrument.symbol}
                      onChange={(e) => {
                        setSelectedSymbol(e.target.value);
                        setStatusMessage(null);
                      }}
                      className="mt-1.5 min-h-11 w-full rounded-lg border border-[#9312ff]/30 bg-[#0a0814] px-3 text-sm text-[#f7f7f8] focus:border-[#9312ff] focus:outline-none"
                    >
                      {instruments.map((inst) => (
                        <option key={inst.symbol} value={inst.symbol}>
                          {inst.symbol} ({inst.bursaCode}) — {formatRM(inst.price)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="order-lots" className="font-medium text-[#f7f7f8]">
                        Board Lots
                      </label>
                      <span className="font-mono text-[#c485ff] tabular-nums">{units} units</span>
                    </div>
                    <input
                      id="order-lots"
                      type="number"
                      min={1}
                      max={100}
                      value={lots}
                      onChange={(e) => setLots(Math.max(1, Number(e.target.value) || 1))}
                      className="mt-1.5 min-h-11 w-full rounded-lg border border-[#9312ff]/30 bg-[#0a0814] px-3 font-mono text-sm text-[#f7f7f8] tabular-nums focus:border-[#9312ff] focus:outline-none"
                    />
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                      {[1, 2, 5, 10].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setLots(preset)}
                          className={`min-h-8 rounded border font-mono text-xs transition-colors ${
                            lots === preset
                              ? 'border-[#9312ff] bg-[#9312ff]/25 text-[#f7f7f8]'
                              : 'border-[#9312ff]/25 bg-[rgba(10,8,20,0.75)] text-[#d8d4e2] hover:border-[#9312ff] hover:text-[#f7f7f8]'
                          }`}
                        >
                          {preset} {preset === 1 ? 'lot' : 'lots'}
                        </button>
                      ))}
                    </div>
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

                  <div className="tradora-glass-subtle space-y-2 rounded-xl p-4 text-xs">
                    <div className="flex justify-between text-[#d8d4e2]">
                      <span>Simulated Reference Price</span>
                      <span className="font-mono text-[#f7f7f8] tabular-nums">
                        {formatRM(selectedInstrument.price)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#d8d4e2]">
                      <span>Gross Trade Value</span>
                      <span className="font-mono text-[#f7f7f8] tabular-nums">
                        {formatRM(grossAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#d8d4e2]">
                      <span>Brokerage (max RM 8.00, 0.08%)</span>
                      <span className="font-mono text-[#f7f7f8] tabular-nums">
                        {formatRM(feeBreakdown.brokerage)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#d8d4e2]">
                      <span>Clearing (0.03%) + Stamp Duty</span>
                      <span className="font-mono text-[#f7f7f8] tabular-nums">
                        {formatRM(feeBreakdown.clearing + feeBreakdown.stampDuty)}
                      </span>
                    </div>
                    {includeSst && (
                      <div className="flex justify-between text-[#d8d4e2]">
                        <span>SST (8% on brokerage)</span>
                        <span className="font-mono text-[#f7f7f8] tabular-nums">
                          {formatRM(feeBreakdown.sst)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-[#9312ff]/20 pt-2 font-semibold text-[#f7f7f8]">
                      <span>{side === 'BUY' ? 'Total Cost' : 'Estimated Proceeds'}</span>
                      <span className="font-mono text-[#c485ff] tabular-nums">
                        {formatRM(totalImpact)}
                      </span>
                    </div>
                  </div>

                  <div className="tradora-glass-subtle rounded-lg p-3 text-xs leading-relaxed text-[#d8d4e2]">
                    <span className="font-semibold text-[#c485ff]">
                      Risk Check ({selectedInstrument.risk} Risk):{' '}
                    </span>
                    {selectedInstrument.riskNote}
                  </div>

                  {!orderValid && (
                    <p className="text-xs text-rose-400">
                      {side === 'BUY'
                        ? `Insufficient virtual cash (${formatRM(cash)} available). Reduce lots or sell an existing holding.`
                        : `You currently hold ${existingHolding?.units ?? 0} units of ${selectedInstrument.symbol}.`}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={!orderValid}
                    className="tradora-btn-primary flex min-h-11 w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Confirm Virtual {side === 'BUY' ? 'Buy' : 'Sell'}
                  </button>

                  {statusMessage && (
                    <div
                      role="status"
                      className={`rounded-lg border p-3 text-xs leading-relaxed ${
                        statusMessage.ok
                          ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100'
                          : 'border-rose-400/40 bg-rose-500/15 text-rose-100'
                      }`}
                    >
                      {statusMessage.text}
                    </div>
                  )}

                  <div className="border-t border-[#9312ff]/20 pt-3 text-[11px] leading-relaxed text-[#d8d4e2]">
                    <p>
                      <span className="font-semibold text-[#f7f7f8]">Cash-Only Rule (No Margin): </span>
                      TRADORA disables margin borrowing and leverage so simulated losses cannot
                      exceed your virtual capital.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('fees')}
                      className="mt-1.5 font-semibold text-[#c485ff] transition-colors hover:text-[#f7f7f8]"
                    >
                      View Proposed Fees &amp; Charges Schedule →
                    </button>
                  </div>
                </div>
              </form>
            </Reveal>
          </aside>
        </div>
      </div>
    </div>
  );
}
