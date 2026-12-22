import { ExternalLink, Lock, PhoneCall, Scale, ShieldAlert, TrendingDown } from 'lucide-react';
import { Reveal } from './Reveal';

const RISK_PILLARS = [
  {
    title: 'Investment & Market Risk',
    subtitle: 'Price Volatility · Capital Loss · No Guaranteed Returns',
    description:
      'Stock and ETF prices fluctuate daily based on company earnings, interest rate decisions, and global sentiment. Capital is never guaranteed—invested funds can drop below your purchase price, which is why emergency savings must stay separate from market investing.',
    practice:
      'In TRADORA, every instrument carries an explicit Low, Moderate, or Higher Risk rating plus sector-specific risk notes.',
    icon: TrendingDown,
  },
  {
    title: 'Cybersecurity & Data Protection',
    subtitle: 'HTTPS/TLS Encryption · 2FA · PDPA Principles',
    description:
      'Digital financial platforms must protect user identities with encrypted HTTPS connections, Two-Factor Authentication (2FA), session timeouts, and strict adherence to Malaysia’s Personal Data Protection Act 2010 (PDPA) on consent and data minimization.',
    practice:
      'TRADORA stores only local browser simulation state and never collects real MyKad scans, passwords, or bank details.',
    icon: Lock,
  },
  {
    title: 'Fraud & Scam Awareness',
    subtitle: 'Impersonation · Unrealistic Guarantees · SC Verification',
    description:
      'Watch out for Telegram/WhatsApp groups promising guaranteed 15%–30% monthly returns, fake clone trading apps, or individuals impersonating licensed bank officers. No legitimate investment platform can guarantee risk-free returns.',
    practice:
      'Always verify entities via the SC Investor Alert List and report suspected financial scams immediately to Malaysia’s National Scam Response Centre (NSRC) on 997.',
    icon: ShieldAlert,
  },
  {
    title: 'Margin & Leverage Risk',
    subtitle: 'Borrowed Capital · Amplified Losses · Margin Calls',
    description:
      'Margin trading and leveraged derivatives allow buying beyond your cash balance using borrowed funds. If prices fall, losses multiply rapidly and can exceed your initial capital—triggering forced liquidation (margin calls) and debt.',
    practice:
      'TRADORA strictly enforces 100% cash-basis virtual trading with zero leverage or margin loans for beginner safety.',
    icon: Scale,
  },
];

export function RiskProtectionSection() {
  return (
    <section id="risk-protection" className="py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="tradora-hero-in max-w-3xl">
            <p className="tradora-kicker text-xs sm:text-sm">
              Risk Management &amp; Investor Protection
            </p>
            <h1 className="tradora-h1 mt-2 text-balance text-3xl sm:text-4xl">
              Four risk dimensions every beginner investor must understand.
            </h1>
            <p className="tradora-body mt-3 text-[15px] sm:text-base">
              Protecting your capital and personal identity is more important than chasing short-term
              gains. Review how TRADORA frames market, cyber, scam, and leverage risks.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {RISK_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delayMs={idx * 75}>
                <div className="tradora-card tradora-glass flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#9312ff]/20 text-[#c485ff]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="tradora-h3 text-[17px]">{pillar.title}</h2>
                        <p className="tradora-kicker text-xs">{pillar.subtitle}</p>
                      </div>
                    </div>
                    <p className="tradora-body mt-4 text-sm">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="tradora-body mt-4 border-t border-[#9312ff]/20 pt-3 text-xs">
                    {pillar.practice}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Malaysia Scam Response Hotline (997) & SC Investor Alert List */}
        <Reveal delayMs={140}>
          <div className="tradora-glass mt-8 grid gap-6 rounded-2xl border-amber-400/35 p-6 md:grid-cols-2">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-amber-300">
                  Emergency Fraud Response (Malaysia)
                </p>
                <h2 className="mt-1 text-base font-bold text-[#f7f7f8]">
                  National Scam Response Centre (NSRC) Hotline:{' '}
                  <span className="font-mono text-amber-300">997</span>
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#d8d4e2]">
                  If you suspect unauthorized transfers or an investment scam in Malaysia, call{' '}
                  <strong className="text-[#f7f7f8]">997</strong> immediately (8:00 AM – 8:00 PM daily)
                  and notify your bank’s fraud hotline to help freeze outgoing funds.
                </p>
              </div>
            </div>

            <div className="tradora-glass-subtle flex flex-col justify-between rounded-xl p-4">
              <div>
                <p className="text-xs font-semibold text-[#c485ff]">Official Entity Verification</p>
                <h3 className="mt-1 text-sm font-bold text-[#f7f7f8]">
                  Securities Commission Malaysia (SC) Investor Alert List
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#d8d4e2]">
                  Always verify whether an investment company, mobile app, or social media channel
                  is unlicensed or flagged for impersonation before depositing any money.
                </p>
              </div>
              <a
                href="https://www.sc.com.my/regulation/enforcement/investor-alert-list"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#c485ff] transition-colors hover:text-[#f7f7f8]"
              >
                <span>Open SC Investor Alert List</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
