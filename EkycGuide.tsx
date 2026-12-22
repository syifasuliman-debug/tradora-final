import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Landmark,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useState } from 'react';
import { Reveal } from './Reveal';

const EKYC_STEPS = [
  {
    step: '01',
    shortLabel: 'Registration',
    title: 'Account Registration',
    summary:
      'Create a TRADORA learner profile with your full legal name, Malaysian mobile number (OTP), university or personal email, and 2FA security.',
    details: [
      'Register using your name as printed on your MyKad or passport.',
      'Verify mobile number via One-Time Password (OTP) and configure Two-Factor Authentication (2FA).',
      'Confirm Malaysian residency status and source of student funds (allowance, scholarship, or stipend).',
    ],
    icon: UserCheck,
  },
  {
    step: '02',
    shortLabel: 'e-KYC & Liveness',
    title: 'e-KYC with MyKad & Selfie Liveness Check',
    summary:
      'TRADORA’s proposed onboarding verifies identity remotely through MyKad scanning and biometric liveness checks aligned with BNM e-KYC principles.',
    details: [
      'Upload clear front and back photographs of your Malaysian MyKad inside an encrypted session.',
      'Perform a real-time selfie liveness check (blink or head-turn prompt) to confirm a live person.',
      'Automated optical matching cross-checks MyKad details against the live facial scan.',
    ],
    icon: FileCheck2,
  },
  {
    step: '03',
    shortLabel: 'Risk Profiling',
    title: 'Investor Suitability & Risk Profiling',
    summary:
      'Answer a short student suitability questionnaire to match your financial goals and tolerance before accessing market tools.',
    details: [
      'Assess emergency fund readiness, holding horizon, and reaction to temporary 15% market declines.',
      'Receive an educational profile (Conservative, Balanced, or Growth) to guide ETF vs. stock study.',
      'Review and acknowledge market risk, fee drag, and cash-only trading disclosures.',
    ],
    icon: ShieldCheck,
  },
  {
    step: '04',
    shortLabel: 'CDS & Trading',
    title: 'CDS & Trading Account Creation',
    summary:
      'Under TRADORA’s proposed live-partner flow, a Bursa Malaysia Central Depository System (CDS) account and trading account are opened concurrently.',
    details: [
      'A CDS account records legal ownership of Bursa Malaysia shares under your own name.',
      'Your trading account connects order entry (100-unit board lots) to your CDS custody record.',
      'Approval completes digitally without visiting a physical brokerage branch.',
    ],
    icon: Landmark,
  },
  {
    step: '05',
    shortLabel: 'Bank Linking',
    title: 'Malaysian Bank Account Linking',
    summary:
      'Link a Malaysian bank account registered under your own name for safe FPX or DuitNow Ringgit transfers.',
    details: [
      'Only third-party-free, same-name bank accounts are permitted to prevent money-laundering risks.',
      'Deposits and withdrawals are routed via FPX or DuitNow with clear settlement timelines.',
      'Important: In this educational prototype, no real MyKad or bank linkage is collected—you start with RM 10,000 virtual cash.',
    ],
    icon: Building2,
  },
];

export function EkycGuide() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = EKYC_STEPS[activeIndex];
  const ActiveIcon = current.icon;

  return (
    <section id="ekyc-guide" className="py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="tradora-hero-in max-w-3xl">
            <p className="tradora-kicker text-xs sm:text-sm">
              TRADORA Proposed Onboarding · Open Account (e-KYC)
            </p>
            <h1 className="tradora-h1 mt-2 text-balance text-3xl sm:text-4xl">
              Proposed 5-Step Digital Account Opening &amp; e-KYC Flow
            </h1>
            <p className="tradora-body mt-3 text-[15px] sm:text-base">
              Below is TRADORA’s proposed paperless onboarding journey tailored for Malaysian
              university students. Because this site is an educational simulation for BWBBK2013 Bank
              Management, no real MyKad upload or bank link is required to try the demo portfolio.
            </p>
          </div>
        </Reveal>

        {/* Visual 5-Step Horizontal Step Flow */}
        <Reveal delayMs={60}>
          <div
            className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
            role="tablist"
            aria-label="Proposed e-KYC account opening steps"
          >
            {EKYC_STEPS.map((item, idx) => {
              const active = idx === activeIndex;
              const StepIcon = item.icon;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`tradora-card tradora-glass relative flex flex-col justify-between rounded-xl p-4 text-left ${
                    active
                      ? 'border-[#9312ff] bg-[#9312ff]/20 text-[#f7f7f8] shadow-[0_12px_28px_-14px_rgba(147,18,255,0.65)]'
                      : 'text-[#f7f7f8] hover:border-[#9312ff]/55'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-bold ${
                        active ? 'text-[#c485ff]' : 'text-[#d8d4e2]'
                      }`}
                    >
                      STEP {item.step}
                    </span>
                    <StepIcon
                      className={`h-4 w-4 ${active ? 'text-[#c485ff]' : 'text-[#d8d4e2]'}`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#f7f7f8]">{item.shortLabel}</p>
                  {idx < EKYC_STEPS.length - 1 && (
                    <ArrowRight
                      className="mt-2 hidden h-3.5 w-3.5 text-[#c485ff]/70 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Step Detail Card */}
        <Reveal delayMs={110}>
          <div className="tradora-card tradora-glass mt-6 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#9312ff]/20 text-[#c485ff]">
                  <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#c485ff]">
                    Proposed Onboarding Step {current.step} of 05
                  </p>
                  <h2 className="text-xl font-bold text-[#f7f7f8]">{current.title}</h2>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                  className="min-h-9 rounded-lg border border-[#9312ff]/30 bg-[rgba(10,8,20,0.65)] px-3 text-xs font-medium text-[#f7f7f8] transition-colors hover:border-[#9312ff]/70 disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={activeIndex === EKYC_STEPS.length - 1}
                  onClick={() => setActiveIndex((i) => Math.min(EKYC_STEPS.length - 1, i + 1))}
                  className="tradora-btn-primary min-h-9 rounded-lg px-3.5 text-xs font-semibold disabled:opacity-40"
                >
                  Next Step
                </button>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#f7f7f8]">{current.summary}</p>

            <ul className="mt-5 space-y-3 border-t border-[#9312ff]/20 pt-5">
              {current.details.map((detail, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#f7f7f8]/90">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#c485ff]"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
