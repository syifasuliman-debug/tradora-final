/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AiStudyChatbox } from './components/AiStudyChatbox';
import { CompetitivePositioning } from './components/CompetitivePositioning';
import { EkycGuide } from './components/EkycGuide';
import { FeeScheduleSection } from './components/FeeScheduleSection';
import { Footer } from './components/Footer';
import { GlobalBackdrop } from './components/GlobalBackdrop';
import { Navbar } from './components/Navbar';
import { OrganisationChartSection } from './components/OrganisationChartSection';
import { ReferencesSection } from './components/ReferencesSection';
import { RiskProtectionSection } from './components/RiskProtectionSection';
import {
  calculateBursaFeeBreakdown,
  formatRM,
  INITIAL_INSTRUMENTS,
  INITIAL_PORTFOLIO_HOLDINGS,
  INITIAL_TRADES,
  INITIAL_VIRTUAL_CASH,
  LEARNING_MODULES,
  type MarketInstrument,
  type PageId,
  type PortfolioHolding,
  type TradeRecord,
} from './data/tradoraData';
import { AboutPage } from './pages/AboutPage';
import { AiDeclarationPage } from './pages/AiDeclarationPage';
import { DigitalFeaturesPage } from './pages/DigitalFeaturesPage';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { MarketPage } from './pages/MarketPage';
import { PortfolioPage } from './pages/PortfolioPage';

const STORAGE_KEY = 'tradora_demo_state_v3';
const PREV_STORAGE_KEYS = ['tradora_demo_state_v2', 'tradora_demo_state_v1'];

interface SavedState {
  cash: number;
  holdings: PortfolioHolding[];
  trades: TradeRecord[];
  completedQuizzes: Record<string, number>;
}

function getDefaultCash(): number {
  const spent = INITIAL_TRADES.reduce((sum, tr) => sum + tr.total, 0);
  return Number((INITIAL_VIRTUAL_CASH - spent).toFixed(2));
}

function loadSavedState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedState>;
      if (
        typeof parsed.cash === 'number' &&
        Array.isArray(parsed.holdings) &&
        Array.isArray(parsed.trades)
      ) {
        return {
          cash: parsed.cash,
          holdings: parsed.holdings,
          trades: parsed.trades,
          completedQuizzes: parsed.completedQuizzes ?? {},
        };
      }
    }
    for (const prevKey of PREV_STORAGE_KEYS) {
      const legacy = localStorage.getItem(prevKey);
      if (legacy) {
        const parsedLegacy = JSON.parse(legacy) as Partial<SavedState>;
        return {
          cash: getDefaultCash(),
          holdings: INITIAL_PORTFOLIO_HOLDINGS,
          trades: INITIAL_TRADES,
          completedQuizzes: parsedLegacy.completedQuizzes ?? {},
        };
      }
    }
  } catch {
    // Fallback to clean starter portfolio
  }
  return {
    cash: getDefaultCash(),
    holdings: INITIAL_PORTFOLIO_HOLDINGS,
    trades: INITIAL_TRADES,
    completedQuizzes: {},
  };
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [instruments, setInstruments] = useState<MarketInstrument[]>(INITIAL_INSTRUMENTS);
  const [savedState, setSavedState] = useState<SavedState>(() => loadSavedState());
  const [tradeSymbol, setTradeSymbol] = useState<string>('FBMKLCI-EA');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedState]);

  const navigateTo = (page: PageId, sectionId?: string) => {
    setActivePage(page);
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectInstrumentForTrade = (symbol: string) => {
    setTradeSymbol(symbol);
    navigateTo('portfolio');
  };

  const handleCompleteQuiz = (moduleId: string, score: number) => {
    setSavedState((prev) => ({
      ...prev,
      completedQuizzes: {
        ...prev.completedQuizzes,
        [moduleId]: score,
      },
    }));
  };

  const handleExecuteTrade = ({
    side,
    symbol,
    lots,
    includeSst,
  }: {
    side: 'BUY' | 'SELL';
    symbol: string;
    lots: number;
    includeSst: boolean;
  }): { ok: boolean; message: string } => {
    const inst = instruments.find((i) => i.symbol === symbol);
    if (!inst) {
      return { ok: false, message: 'Selected instrument was not found.' };
    }

    const units = lots * 100;
    const gross = Number((inst.price * units).toFixed(2));
    const fees = calculateBursaFeeBreakdown(gross, includeSst).total;
    const nowLabel = new Date().toLocaleTimeString('en-MY', {
      hour: '2-digit',
      minute: '2-digit',
    });

    if (side === 'BUY') {
      const totalCost = Number((gross + fees).toFixed(2));
      if (savedState.cash < totalCost) {
        return {
          ok: false,
          message: `Insufficient virtual cash. Needed ${formatRM(totalCost)}, available ${formatRM(savedState.cash)}.`,
        };
      }

      setSavedState((prev) => {
        const existing = prev.holdings.find((h) => h.symbol === symbol);
        let updatedHoldings: PortfolioHolding[];
        if (existing) {
          const newUnits = existing.units + units;
          const newAvg = (existing.units * existing.avgCost + gross) / newUnits;
          updatedHoldings = prev.holdings.map((h) =>
            h.symbol === symbol
              ? { ...h, units: newUnits, avgCost: Number(newAvg.toFixed(4)) }
              : h,
          );
        } else {
          updatedHoldings = [...prev.holdings, { symbol, units, avgCost: inst.price }];
        }

        const newTrade: TradeRecord = {
          id: `tr-${Date.now()}`,
          timestamp: `Today ${nowLabel}`,
          side: 'BUY',
          symbol,
          units,
          price: inst.price,
          fees,
          total: totalCost,
        };

        return {
          ...prev,
          cash: Number((prev.cash - totalCost).toFixed(2)),
          holdings: updatedHoldings,
          trades: [newTrade, ...prev.trades],
        };
      });

      return {
        ok: true,
        message: `Virtual Buy filled: ${units} units (${lots} ${lots === 1 ? 'lot' : 'lots'}) of ${symbol} at ${formatRM(inst.price)} + ${formatRM(fees)} fees.`,
      };
    }

    const existing = savedState.holdings.find((h) => h.symbol === symbol);
    if (!existing || existing.units < units) {
      return {
        ok: false,
        message: `You hold ${existing?.units ?? 0} units of ${symbol}, which is fewer than ${units} units.`,
      };
    }

    const netProceeds = Number(Math.max(0, gross - fees).toFixed(2));
    setSavedState((prev) => {
      const updatedHoldings = prev.holdings
        .map((h) => (h.symbol === symbol ? { ...h, units: h.units - units } : h))
        .filter((h) => h.units > 0);

      const newTrade: TradeRecord = {
        id: `tr-${Date.now()}`,
        timestamp: `Today ${nowLabel}`,
        side: 'SELL',
        symbol,
        units,
        price: inst.price,
        fees,
        total: netProceeds,
      };

      return {
        ...prev,
        cash: Number((prev.cash + netProceeds).toFixed(2)),
        holdings: updatedHoldings,
        trades: [newTrade, ...prev.trades],
      };
    });

    return {
      ok: true,
      message: `Virtual Sell filled: ${units} units of ${symbol} at ${formatRM(inst.price)}. Net proceeds ${formatRM(netProceeds)} added to virtual cash.`,
    };
  };

  const handleSimulateMarketDay = () => {
    setInstruments((prev) =>
      prev.map((inst) => {
        const maxSwing =
          inst.risk === 'Low' ? 0.012 : inst.risk === 'Moderate' ? 0.022 : 0.038;
        const deltaPct = (Math.random() * 2 - 0.96) * maxSwing;
        const nextPrice = Math.max(0.2, Number((inst.price * (1 + deltaPct)).toFixed(2)));
        return {
          ...inst,
          previousClose: inst.price,
          price: nextPrice,
          history: [...inst.history.slice(1), nextPrice],
        };
      }),
    );
  };

  const handleResetPortfolio = () => {
    setInstruments(INITIAL_INSTRUMENTS);
    setSavedState((prev) => ({
      ...prev,
      cash: getDefaultCash(),
      holdings: INITIAL_PORTFOLIO_HOLDINGS,
      trades: INITIAL_TRADES,
    }));
  };

  const investedTotal = savedState.holdings.reduce((sum, h) => {
    const inst = instruments.find((i) => i.symbol === h.symbol);
    return sum + h.units * (inst?.price ?? h.avgCost);
  }, 0);
  const totalPortfolioValue = Number((savedState.cash + investedTotal).toFixed(2));

  return (
    <>
      <GlobalBackdrop />
      <div className="relative z-0 flex min-h-screen flex-col text-[#f7f7f8]">
        <Navbar activePage={activePage} onNavigate={navigateTo} />

        <main className="relative flex-1">
        <div key={activePage} className="tradora-page-enter">
          {activePage === 'home' && (
            <HomePage
              instruments={instruments}
              portfolioValue={totalPortfolioValue}
              completedModulesCount={Object.keys(savedState.completedQuizzes).length}
              totalModulesCount={LEARNING_MODULES.length}
              onNavigate={navigateTo}
              onSelectInstrumentForTrade={handleSelectInstrumentForTrade}
            />
          )}
          {activePage === 'about' && <AboutPage onNavigate={navigateTo} />}
          {activePage === 'markets' && (
            <MarketPage
              instruments={instruments}
              onTradeSymbol={handleSelectInstrumentForTrade}
            />
          )}
          {activePage === 'open-account' && <EkycGuide />}
          {activePage === 'fees' && <FeeScheduleSection />}
          {activePage === 'features' && <DigitalFeaturesPage onNavigate={navigateTo} />}
          {activePage === 'risk' && <RiskProtectionSection />}
          {activePage === 'learn' && (
            <LearnPage
              completedQuizzes={savedState.completedQuizzes}
              onCompleteQuiz={handleCompleteQuiz}
              onNavigate={navigateTo}
            />
          )}
          {activePage === 'benchmarking' && <CompetitivePositioning />}
          {activePage === 'portfolio' && (
            <PortfolioPage
              instruments={instruments}
              cash={savedState.cash}
              holdings={savedState.holdings}
              trades={savedState.trades}
              initialTradeSymbol={tradeSymbol}
              onNavigate={navigateTo}
              onExecuteTrade={handleExecuteTrade}
              onSimulateMarketDay={handleSimulateMarketDay}
              onResetPortfolio={handleResetPortfolio}
            />
          )}
          {activePage === 'references' && <ReferencesSection />}
          {activePage === 'ai-declaration' && <AiDeclarationPage />}
        </div>
      </main>

        <AiStudyChatbox />
        <OrganisationChartSection />
        <Footer onNavigate={navigateTo} />
      </div>
    </>
  );
}
