import { ExternalLink } from 'lucide-react';
import { Reveal } from './Reveal';

const SOURCES = [
  {
    entity: 'Bursa Malaysia Berhad',
    topic: 'Equities Trading Rules, Board Lots, Clearing Fees & ETF Directory',
    detail:
      'Official exchange reference for 100-unit board lot trading conventions, 0.03% clearing fee (capped at RM 1,000), FBM KLCI index, and Bursa-listed ETFs (0820EA, 0824EA, 0828EA).',
    url: 'https://www.bursamalaysia.com',
  },
  {
    entity: 'Securities Commission Malaysia (SC)',
    topic: 'e-KYC Framework, Shariah Advisory Council List & Investor Alert List',
    detail:
      'Official capital market regulator overseeing CMSL license holders, semi-annual Shariah-compliant securities screening, and the public Investor Alert List.',
    url: 'https://www.sc.com.my',
  },
  {
    entity: 'Bank Negara Malaysia (BNM)',
    topic: 'Policy Document on e-KYC, OPR Context & Financial Consumer Alert',
    detail:
      'Central bank reference for electronic Know-Your-Customer identity verification rules, Overnight Policy Rate (OPR), and financial scam warnings.',
    url: 'https://www.bnm.gov.my',
  },
  {
    entity: 'Inland Revenue Board of Malaysia (LHDN)',
    topic: 'Contract Note Stamp Duty Schedule',
    detail:
      'Tax authority reference for statutory stamp duty rates (RM 1.50 per RM 1,000 or part thereof, subject to applicable statutory caps).',
    url: 'https://www.hasil.gov.my',
  },
  {
    entity: 'Department of Personal Data Protection (JPDP)',
    topic: 'Personal Data Protection Act 2010 (PDPA)',
    detail:
      'Official regulator for data minimization, consent, and personal data safeguards on Malaysian digital platforms.',
    url: 'https://www.pdp.gov.my',
  },
  {
    entity: 'Royal Malaysian Customs Department — MySST',
    topic: 'Service Tax (SST) 8% Standard Rate & Financial Services Guides',
    detail:
      'Official MySST portal confirming the current 8% Service Tax rate applicable to taxable brokerage, platform, and clearing service fees.',
    url: 'https://mysst.customs.gov.my',
  },
  {
    entity: 'Rakuten Trade Malaysia',
    topic: 'Benchmarked Platform — Cash Upfront Fees, iSPEED.my & SC License',
    detail:
      'Official digital equities broker portal (joint venture of Kenanga Investment Bank Berhad and Rakuten Securities, Inc.) referenced in Benchmarking.',
    url: 'https://www.rakutentrade.my',
  },
  {
    entity: 'Moomoo Malaysia',
    topic: 'Benchmarked Platform — Bursa Fee Schedule, Screener & SC CMSL',
    detail:
      'Official website of Moomoo Securities Malaysia Sdn. Bhd. (SC CMSL No. eCMSL/A0397/2024) referenced for fees, paper trading, and investor protection.',
    url: 'https://www.moomoo.com/my',
  },
  {
    entity: 'FSMOne Malaysia',
    topic: 'Benchmarked Platform — Multi-Asset Fees, ETF RSP & SC CMSL',
    detail:
      'Official website of iFAST Capital Sdn. Bhd. (SC CMSL No. eCMSL/A0229/2008) referenced for Bursa stocks/ETFs fees and RSP offerings.',
    url: 'https://www.fsmone.com.my',
  },
];

export function ReferencesSection() {
  return (
    <section id="sources-references" className="py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="tradora-hero-in max-w-3xl">
            <p className="tradora-kicker text-xs sm:text-sm">Sources &amp; References</p>
            <h1 className="tradora-h1 mt-2 text-3xl sm:text-4xl">
              Official regulatory, tax, and benchmarked platform sources.
            </h1>
            <p className="tradora-body mt-3 text-[15px] sm:text-base">
              All regulatory guidelines, tax rates, and platform comparisons on TRADORA cite the
              official portals below. Market prices, yields, and portfolio trades on TRADORA are
              simulated for educational use only.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SOURCES.map((source, idx) => (
            <Reveal key={source.entity} delayMs={idx * 45}>
              <div className="tradora-card tradora-glass flex h-full flex-col justify-between rounded-xl p-5">
                <div>
                  <p className="tradora-kicker text-xs">{source.topic}</p>
                  <h2 className="tradora-h3 mt-1.5 text-base">{source.entity}</h2>
                  <p className="tradora-body mt-2 text-xs">{source.detail}</p>
                </div>
                <div className="mt-4 border-t border-[#9312ff]/20 pt-3">
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#c485ff] transition-colors hover:text-[#f7f7f8]"
                  >
                    <span>{source.url.replace('https://', '')}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
