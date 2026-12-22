export type PageId =
  | 'home'
  | 'about'
  | 'markets'
  | 'open-account'
  | 'fees'
  | 'features'
  | 'risk'
  | 'learn'
  | 'benchmarking'
  | 'portfolio'
  | 'references'
  | 'ai-declaration';

export const SIMULATED_AS_AT = '26 Nov 2026';
export const CURRENT_SST_RATE = 0.08; // 8% Malaysian Service Tax (MySST)

export type InstrumentCategory = 'Bursa Stock' | 'ETF' | 'REIT';
export type RiskLevel = 'Low' | 'Moderate' | 'Higher';

export interface MarketInstrument {
  symbol: string;
  bursaCode: string;
  name: string;
  category: InstrumentCategory;
  sector: string;
  price: number;
  previousClose: number;
  dividendYield: number;
  risk: RiskLevel;
  shariahStatus: 'Shariah-Compliant' | 'Conventional';
  summary: string;
  studentTakeaway: string;
  riskNote: string;
  history: number[];
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LearningModule {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  readTime: string;
  level: string;
  overview: string;
  keyPoints: {
    heading: string;
    detail: string;
    example: string;
  }[];
  quiz: QuizQuestion[];
}

export interface PortfolioHolding {
  symbol: string;
  units: number;
  avgCost: number;
}

export interface TradeRecord {
  id: string;
  timestamp: string;
  side: 'BUY' | 'SELL';
  symbol: string;
  units: number;
  price: number;
  fees: number;
  total: number;
}

export const INITIAL_VIRTUAL_CASH = 10000;

export const INITIAL_INSTRUMENTS: MarketInstrument[] = [
  {
    symbol: 'MAYBANK',
    bursaCode: '1155',
    name: 'Malayan Banking Berhad',
    category: 'Bursa Stock',
    sector: 'Financial Services',
    price: 10.42,
    previousClose: 10.34,
    dividendYield: 5.75,
    risk: 'Moderate',
    shariahStatus: 'Conventional',
    summary:
      'Malaysia’s largest commercial bank by market capitalization and a core constituent of the FBM KLCI.',
    studentTakeaway:
      'Often studied by beginners as a dividend-paying blue-chip benchmark with wide institutional coverage.',
    riskNote:
      'Banking earnings are sensitive to Bank Negara Malaysia Overnight Policy Rate (OPR) cycles and regional loan demand.',
    history: [9.82, 9.88, 9.95, 9.91, 10.02, 10.08, 10.04, 10.12, 10.18, 10.15, 10.22, 10.29, 10.34, 10.42],
  },
  {
    symbol: 'FBMKLCI-EA',
    bursaCode: '0820EA',
    name: 'FTSE Bursa Malaysia KLCI ETF',
    category: 'ETF',
    sector: 'Broad Market Index',
    price: 1.72,
    previousClose: 1.7,
    dividendYield: 3.4,
    risk: 'Low',
    shariahStatus: 'Conventional',
    summary:
      'An Exchange-Traded Fund that tracks the 30 largest companies listed on Bursa Malaysia in a single trade.',
    studentTakeaway:
      'Demonstrates instant diversification: 1 board lot (100 units) gives exposure to Malaysia’s top 30 companies for under RM 200.',
    riskNote:
      'Because Malaysian banks carry heavy index weightings, sector slowdowns still move the ETF price.',
    history: [1.62, 1.63, 1.64, 1.63, 1.65, 1.66, 1.67, 1.66, 1.68, 1.69, 1.68, 1.71, 1.7, 1.72],
  },
  {
    symbol: 'MYETFID',
    bursaCode: '0824EA',
    name: 'MyETF MSCI Malaysia Islamic Dividend',
    category: 'ETF',
    sector: 'Shariah Dividend Index',
    price: 1.38,
    previousClose: 1.39,
    dividendYield: 4.1,
    risk: 'Low',
    shariahStatus: 'Shariah-Compliant',
    summary:
      'A Shariah-compliant ETF focusing on Malaysian equities with consistent dividend payouts and screening rules.',
    studentTakeaway:
      'Helps students compare Shariah-screened ETF baskets against conventional broad-market index ETFs.',
    riskNote:
      'Dividends are not guaranteed and fluctuate when constituent companies revise payout ratios.',
    history: [1.33, 1.34, 1.35, 1.34, 1.36, 1.37, 1.36, 1.38, 1.37, 1.39, 1.4, 1.38, 1.39, 1.38],
  },
  {
    symbol: 'GOLDETF',
    bursaCode: '0828EA',
    name: 'TradePlus Shariah Gold Tracker',
    category: 'ETF',
    sector: 'Commodities',
    price: 3.64,
    previousClose: 3.59,
    dividendYield: 0,
    risk: 'Moderate',
    shariahStatus: 'Shariah-Compliant',
    summary:
      'A physically backed gold ETF traded in Ringgit on Bursa Malaysia, tracking international gold bullion prices.',
    studentTakeaway:
      'Illustrates how non-equity assets can behave differently from stocks during market uncertainty—note zero dividend income.',
    riskNote:
      'Gold produces no cash flow or dividends, and prices react sharply to US Dollar strength and global interest rates.',
    history: [3.38, 3.41, 3.45, 3.43, 3.48, 3.5, 3.52, 3.49, 3.54, 3.57, 3.55, 3.6, 3.59, 3.64],
  },
  {
    symbol: 'TENAGA',
    bursaCode: '5347',
    name: 'Tenaga Nasional Berhad',
    category: 'Bursa Stock',
    sector: 'Utilities & Energy',
    price: 13.96,
    previousClose: 13.84,
    dividendYield: 3.55,
    risk: 'Moderate',
    shariahStatus: 'Shariah-Compliant',
    summary:
      'Malaysia’s national electricity utility operating power generation, transmission grid, and retail distribution.',
    studentTakeaway:
      'Classic example of a regulated utility transitioning toward renewable energy infrastructure and data center power demand.',
    riskNote:
      'High capital expenditure requirements and fuel cost pass-through regulations can impact quarterly cash flow.',
    history: [12.9, 13.05, 13.18, 13.12, 13.34, 13.42, 13.38, 13.55, 13.68, 13.62, 13.74, 13.8, 13.84, 13.96],
  },
  {
    symbol: 'PBBANK',
    bursaCode: '1295',
    name: 'Public Bank Berhad',
    category: 'Bursa Stock',
    sector: 'Financial Services',
    price: 4.52,
    previousClose: 4.55,
    dividendYield: 4.42,
    risk: 'Low',
    shariahStatus: 'Conventional',
    summary:
      'A major Malaysian retail and SME bank known historically for conservative credit underwriting.',
    studentTakeaway:
      'Shows how lower share unit prices (RM 4.52 vs RM 10.42) affect 1-lot affordability without changing valuation multiples.',
    riskNote:
      'Narrower net interest margins when deposit competition intensifies among local banks.',
    history: [4.36, 4.38, 4.4, 4.42, 4.41, 4.45, 4.47, 4.49, 4.5, 4.52, 4.54, 4.53, 4.55, 4.52],
  },
  {
    symbol: 'IHH',
    bursaCode: '5225',
    name: 'IHH Healthcare Berhad',
    category: 'Bursa Stock',
    sector: 'Healthcare',
    price: 7.18,
    previousClose: 7.12,
    dividendYield: 1.35,
    risk: 'Moderate',
    shariahStatus: 'Shariah-Compliant',
    summary:
      'An international private healthcare group operating Pantai, Gleneagles, and Mount Elizabeth hospitals across Asia.',
    studentTakeaway:
      'Demonstrates defensive healthcare demand combined with multi-currency regional expansion.',
    riskNote:
      'Foreign exchange swings across Turkish, Singaporean, and Malaysian operations affect reported Ringgit earnings.',
    history: [6.75, 6.8, 6.84, 6.88, 6.91, 6.95, 6.92, 6.99, 7.04, 7.02, 7.08, 7.1, 7.12, 7.18],
  },
  {
    symbol: 'IGBREIT',
    bursaCode: '5227',
    name: 'IGB Real Estate Investment Trust',
    category: 'REIT',
    sector: 'Real Estate',
    price: 2.08,
    previousClose: 2.07,
    dividendYield: 5.2,
    risk: 'Low',
    shariahStatus: 'Conventional',
    summary:
      'A Malaysian retail REIT owning Mid Valley Megamall and The Gardens Mall in Kuala Lumpur.',
    studentTakeaway:
      'Teaches how REITs distribute at least 90% of taxable income as regular distributions to unit holders.',
    riskNote:
      'High geographic concentration in two Kuala Lumpur malls and sensitivity to retail occupancy trends.',
    history: [1.94, 1.96, 1.97, 1.98, 2.0, 2.01, 2.02, 2.03, 2.04, 2.05, 2.06, 2.06, 2.07, 2.08],
  },
  {
    symbol: 'INARI',
    bursaCode: '0166',
    name: 'Inari Amertron Berhad',
    category: 'Bursa Stock',
    sector: 'Technology & Semiconductors',
    price: 3.12,
    previousClose: 3.2,
    dividendYield: 2.45,
    risk: 'Higher',
    shariahStatus: 'Shariah-Compliant',
    summary:
      'A Malaysian outsourced semiconductor assembly and test (OSAT) company serving global smartphone and RF chip supply chains.',
    studentTakeaway:
      'Shows why technology stocks experience wider daily price swings compared to banks or utility companies.',
    riskNote:
      'High customer concentration and cyclical global semiconductor inventory downturns can cause 20%+ drawdowns.',
    history: [3.48, 3.42, 3.36, 3.4, 3.31, 3.28, 3.35, 3.29, 3.24, 3.26, 3.21, 3.18, 3.2, 3.12],
  },
  {
    symbol: 'CIMB',
    bursaCode: '1023',
    name: 'CIMB Group Holdings Berhad',
    category: 'Bursa Stock',
    sector: 'Financial Services',
    price: 8.14,
    previousClose: 8.05,
    dividendYield: 4.95,
    risk: 'Moderate',
    shariahStatus: 'Conventional',
    summary:
      'An ASEAN universal banking group with operations across Malaysia, Indonesia, Singapore, and Thailand.',
    studentTakeaway:
      'Illustrates regional ASEAN economic exposure compared with domestic-focused lenders.',
    riskNote:
      'Regional currency fluctuations and credit provisioning cycles in neighbouring markets add volatility.',
    history: [7.62, 7.68, 7.71, 7.75, 7.8, 7.78, 7.85, 7.91, 7.89, 7.96, 8.01, 8.04, 8.05, 8.14],
  },
];

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'stock-basics',
    number: '01',
    title: 'Stock Trading Basics',
    subtitle: 'Shares, 100-unit board lots, order types, and brokerage fees',
    readTime: '6 min read',
    level: 'Beginner Foundation',
    overview:
      'Buying a stock means owning a fractional piece of a real business. Before placing your first trade on any Malaysian brokerage app, you need to understand how shares are packaged into board lots, how prices match between buyers and sellers, and what transaction fees apply.',
    keyPoints: [
      {
        heading: 'Board Lots on Bursa Malaysia (1 Lot = 100 Units)',
        detail:
          'Unlike US markets where you can buy 1 single share, standard trades on Bursa Malaysia occur in multiples of 100 units called 1 board lot. Always multiply the quoted share price by 100 to find the minimum capital required.',
        example:
          'If FBMKLCI-EA trades at RM 1.72, buying 1 lot costs RM 1.72 × 100 = RM 172.00 before fees.',
      },
      {
        heading: 'Market Orders vs. Limit Orders',
        detail:
          'A Market Order executes immediately at the best available seller price, which risks paying slightly more if liquidity is thin. A Limit Order lets you set the maximum price you are willing to pay—it only fills if the market reaches your price.',
        example:
          'If a stock’s ask price is RM 3.15, placing a Limit Buy at RM 3.12 protects you from sudden price spikes.',
      },
      {
        heading: 'Understanding Malaysian Trading Fees',
        detail:
          'Every buy or sell order incurs brokerage fee (the higher of RM 8.00 or 0.08% of trade value), Bursa clearing fee (0.03%, maximum RM 1,000), and stamp duty (RM 1.50 per RM 1,000 or part thereof, maximum RM 1,000), plus applicable SST where charged. Because of the RM 8.00 minimum brokerage, small RM 150 trades can lose about 6% immediately (RM 150 trade: fees are RM 9.55, which is 6.4%) if you overtrade.',
        example:
          'A RM 150 trade pays RM 8.00 brokerage + RM 0.05 clearing + RM 1.50 stamp duty = RM 9.55 (6.4%), whereas buying RM 2,024 of shares costs RM 8.00 brokerage + RM 0.61 clearing + RM 4.50 stamp duty = RM 13.11 (0.65%).',
      },
    ],
    quiz: [
      {
        id: 'sb-1',
        prompt: 'On Bursa Malaysia, how many shares make up 1 standard board lot?',
        options: ['1 share', '10 shares', '100 shares', '1,000 shares'],
        correctIndex: 2,
        explanation:
          'Standard trading on Bursa Malaysia uses 100 units per board lot. Always multiply the share price by 100 to calculate minimum trade cost.',
      },
      {
        id: 'sb-2',
        prompt: 'Which order type lets you specify the exact maximum price you want to pay when buying?',
        options: ['Market Order', 'Limit Order', 'Stop-Sweep Order', 'Dividend Order'],
        correctIndex: 1,
        explanation:
          'A Limit Order executes only at your chosen price or better, protecting beginners from unexpected price jumps.',
      },
      {
        id: 'sb-3',
        prompt: 'Why should students avoid buying and selling tiny RM 150 positions every week?',
        options: [
          'Bursa Malaysia bans weekly trades',
          'Minimum brokerage and clearing fees quickly erode small trade values',
          'Share prices only update once a month',
          'Dividends are cancelled for student accounts',
        ],
        correctIndex: 1,
        explanation:
          'Flat minimum brokerage fees take a disproportionately high percentage out of very small, frequent trades.',
      },
    ],
  },
  {
    id: 'bursa-malaysia',
    number: '02',
    title: 'Explore Bursa Malaysia',
    subtitle: 'Main Market, ACE Market, FBM KLCI, and Shariah screening',
    readTime: '7 min read',
    level: 'Local Market Context',
    overview:
      'Bursa Malaysia is Malaysia’s national stock exchange, regulated by the Securities Commission Malaysia (SC). Understanding its market boards, 4-digit stock codes, and Shariah-compliant classifications gives local students clarity when reading business news.',
    keyPoints: [
      {
        heading: 'Main Market vs. ACE Market vs. LEAP Market',
        detail:
          'The Main Market hosts established, profitable companies like Maybank and Tenaga Nasional. The ACE Market serves growing, smaller companies with higher upside and higher business risk. LEAP is restricted to sophisticated investors.',
        example:
          'First-time university investors typically study Main Market blue chips before examining smaller ACE Market counters.',
      },
      {
        heading: 'The FBM KLCI Benchmark Index',
        detail:
          'The FTSE Bursa Malaysia KLCI tracks the 30 largest eligible Main Market companies by full market capitalization. When headlines say "KLCI rose 1.1%", they refer to the weighted performance of these 30 companies.',
        example:
          'Financials, utilities, telecommunications, and healthcare make up a major portion of the KLCI.',
      },
      {
        heading: 'Shariah-Compliant Screening & Dividends',
        detail:
          'Twice a year (May and November), the Shariah Advisory Council publishes the updated list of Shariah-compliant securities based on business activities and financial ratios. Many Malaysian blue chips also pay semi-annual cash dividends.',
        example:
          'Holding 500 units of a stock paying RM 0.25 annual dividend yields RM 125.00 per year in cash.',
      },
    ],
    quiz: [
      {
        id: 'bm-1',
        prompt: 'How many companies make up the benchmark FBM KLCI index?',
        options: ['10 companies', '30 companies', '100 companies', '500 companies'],
        correctIndex: 1,
        explanation:
          'The FBM KLCI tracks the 30 largest eligible companies listed on Bursa Malaysia’s Main Market.',
      },
      {
        id: 'bm-2',
        prompt: 'Which Bursa Malaysia board hosts established large-cap blue-chip corporations?',
        options: ['Main Market', 'ACE Market', 'LEAP Market', 'OTC Board'],
        correctIndex: 0,
        explanation:
          'Established companies meeting stricter profit and size track records list on the Main Market.',
      },
      {
        id: 'bm-3',
        prompt: 'How often does the Shariah Advisory Council update Bursa’s Shariah-compliant list?',
        options: ['Every week', 'Once every five years', 'Twice a year (May & November)', 'Only on IPO day'],
        correctIndex: 2,
        explanation:
          'The Securities Commission’s Shariah Advisory Council reviews and publishes updated listings every May and November.',
      },
    ],
  },
  {
    id: 'etfs',
    number: '03',
    title: 'Learn About ETFs',
    subtitle: 'Index baskets, diversification, expense ratios, and Bursa ETFs',
    readTime: '5 min read',
    level: 'Core Strategy',
    overview:
      'An Exchange-Traded Fund (ETF) holds a curated basket of assets—such as 30 Malaysian blue-chip stocks or physical gold—and trades on the stock exchange just like an individual share. For busy students, ETFs simplify diversification.',
    keyPoints: [
      {
        heading: 'One Trade, Instant Diversification',
        detail:
          'Instead of researching and paying brokerage fees on 15 separate companies, buying 1 lot of an index ETF spreads your Ringgit across dozens of businesses simultaneously.',
        example:
          '0820EA (FBMKLCI-EA) gives immediate exposure to Malaysia’s top 30 corporations for under RM 180 per lot.',
      },
      {
        heading: 'Expense Ratio vs. Unit Trust Sales Charges',
        detail:
          'ETFs charge a small annual management fee (expense ratio, often 0.4%–0.8% in Malaysia) baked transparently into the fund’s Net Asset Value, avoiding high 3%–5% upfront sales loads common in traditional unit trusts.',
        example:
          'Lower ongoing fees allow more of your compounded returns to stay invested over 5 to 10 years.',
      },
      {
        heading: 'Checking Liquidity & Bid-Ask Spread',
        detail:
          'Some Malaysian ETFs trade with lower daily volume than popular stocks. Always check the spread between the highest buyer bid and lowest seller ask, and use Limit Orders when buying ETFs.',
        example:
          'Using a Limit Order prevents paying an unusually wide gap if market makers are temporarily refreshing quotes.',
      },
    ],
    quiz: [
      {
        id: 'etf-1',
        prompt: 'What is the main advantage of an index ETF for a beginner investor?',
        options: [
          'It guarantees positive returns every month',
          'It provides instant diversification across many companies in one trade',
          'It eliminates all market volatility',
          'It requires RM 50,000 minimum investment',
        ],
        correctIndex: 1,
        explanation:
          'An ETF bundles multiple companies together, reducing the risk of a single company failing.',
      },
      {
        id: 'etf-2',
        prompt: 'Which ticker on Bursa Malaysia tracks the 30-company FBM KLCI index?',
        options: ['1155 (MAYBANK)', '0820EA (FBMKLCI-EA)', '5347 (TENAGA)', '0166 (INARI)'],
        correctIndex: 1,
        explanation:
          '0820EA (FBMKLCI-EA) is the FTSE Bursa Malaysia KLCI Exchange-Traded Fund.',
      },
      {
        id: 'etf-3',
        prompt: 'Why should beginners use a Limit Order when trading lower-volume ETFs?',
        options: [
          'To skip Bursa clearing fees',
          'To avoid paying an unnecessarily wide bid-ask spread',
          'To double dividend payouts',
          'Limit orders execute faster than cash transfers',
        ],
        correctIndex: 1,
        explanation:
          'Lower-volume ETFs can have wider bid-ask spreads; a Limit Order ensures you only fill at a fair price.',
      },
    ],
  },
  {
    id: 'investment-risks',
    number: '04',
    title: 'Understand Investment Risks',
    subtitle: 'Drawdowns, emotional FOMO, emergency funds, and diversification',
    readTime: '6 min read',
    level: 'Risk Discipline',
    overview:
      'Every investment carries risk—even holding cash loses purchasing power to inflation. Successful beginner investors do not try to eliminate risk completely; instead, they size positions responsibly and protect themselves from irreversible losses.',
    keyPoints: [
      {
        heading: 'Emergency Fund Before Stock Investing',
        detail:
          'Never invest tuition fees, rent money, or next month’s living allowance into stocks. Markets can drop 15%–30% temporarily; if you are forced to sell during a dip to pay bills, temporary volatility becomes a permanent loss.',
        example:
          'Keep 3 to 6 months of essential student expenses in liquid savings or cash equivalents before buying equities.',
      },
      {
        heading: 'Volatility vs. Permanent Loss of Capital',
        detail:
          'A healthy company’s stock fluctuating ±10% over a semester is normal market volatility. Permanent loss happens when you overpay for hype, concentrate 100% in one speculative stock, or fall for unregulated schemes.',
        example:
          'Spreading capital across banking, healthcare, utilities, and broad ETFs cushions single-sector shocks.',
      },
      {
        heading: 'Recognizing FOMO & Red Flags',
        detail:
          'Be skeptical of social media groups promising "guaranteed 20% monthly returns" or urgent buy signals. Legitimate Securities Commission-licensed platforms and regulated equities never guarantee risk-free profits.',
        example:
          'Always verify platforms on the Securities Commission Malaysia Investor Alert List before depositing real funds.',
      },
    ],
    quiz: [
      {
        id: 'risk-1',
        prompt: 'What should a university student build BEFORE putting money into the stock market?',
        options: [
          'A margin loan account',
          'An emergency cash buffer for essential expenses',
          'A single-stock all-in position',
          'A social media trading channel',
        ],
        correctIndex: 1,
        explanation:
          'An emergency fund ensures you never have to sell investments at a loss during an unexpected expense.',
      },
      {
        id: 'risk-2',
        prompt: 'What is a major red flag of an investment scam?',
        options: [
          'Transparent fee disclosures',
          'Promises of guaranteed high monthly returns with zero risk',
          'Listing on Bursa Malaysia Main Market',
          'Publishing audited annual financial reports',
        ],
        correctIndex: 1,
        explanation:
          'No regulated equity or ETF can legally promise guaranteed high returns with zero risk.',
      },
      {
        id: 'risk-3',
        prompt: 'Why is diversification useful when building a beginner portfolio?',
        options: [
          'It ensures every stock rises on the same day',
          'It reduces the damage if one company or sector performs poorly',
          'It removes all brokerage fees',
          'It automatically increases dividend yield to 10%',
        ],
        correctIndex: 1,
        explanation:
          'Diversifying across different sectors or ETFs limits how much any single company can hurt your portfolio.',
      },
    ],
  },
];

export interface FeeBreakdown {
  brokerage: number;
  clearing: number;
  stampDuty: number;
  sst: number;
  total: number;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateBursaFeeBreakdown(
  tradeValue: number,
  includeSst = false,
): FeeBreakdown {
  if (tradeValue <= 0) {
    return { brokerage: 0, clearing: 0, stampDuty: 0, sst: 0, total: 0 };
  }
  const brokerage = round2(Math.max(8.0, tradeValue * 0.0008));
  const clearing = round2(Math.min(1000, tradeValue * 0.0003));
  const stampDuty = round2(Math.min(1000, Math.ceil(tradeValue / 1000) * 1.5));
  const sst = includeSst ? round2(brokerage * CURRENT_SST_RATE) : 0;
  const total = round2(brokerage + clearing + stampDuty + sst);
  return { brokerage, clearing, stampDuty, sst, total };
}

export function estimateBursaFees(tradeValue: number, includeSst = false): number {
  return calculateBursaFeeBreakdown(tradeValue, includeSst).total;
}

export const INITIAL_PORTFOLIO_HOLDINGS: PortfolioHolding[] = [
  { symbol: 'FBMKLCI-EA', units: 500, avgCost: 1.66 },
  { symbol: 'MAYBANK', units: 200, avgCost: 10.12 },
];

function createStarterTrade(
  id: string,
  symbol: string,
  units: number,
  price: number,
): TradeRecord {
  const tradeValue = round2(units * price);
  const fees = calculateBursaFeeBreakdown(tradeValue, false).total;
  const total = round2(tradeValue + fees);
  return {
    id,
    timestamp: 'Starter Position',
    side: 'BUY',
    symbol,
    units,
    price,
    fees,
    total,
  };
}

export const INITIAL_TRADES: TradeRecord[] = [
  createStarterTrade('tr-1', 'FBMKLCI-EA', 500, 1.66),
  createStarterTrade('tr-2', 'MAYBANK', 200, 10.12),
];

export function formatRM(value: number): string {
  const abs = Math.abs(value);
  const formatted = abs.toLocaleString('en-MY', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return value < 0 ? `-RM ${formatted}` : `RM ${formatted}`;
}
