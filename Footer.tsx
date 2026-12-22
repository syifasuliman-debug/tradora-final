import { ArrowUpRight } from 'lucide-react';
import type { PageId } from '../data/tradoraData';

interface FooterProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    handle: '@tradora.my',
    href: 'https://www.instagram.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Twitter / X',
    handle: '@tradora_my',
    href: 'https://x.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    handle: '@tradora.edu',
    href: 'https://www.tiktok.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.7a8.18 8.18 0 0 0 4.78 1.52V6.78a4.85 4.85 0 0 1-1.01-.09Z" />
      </svg>
    ),
  },
];

export function Footer({ onNavigate }: FooterProps) {
  const links: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'markets', label: 'Markets & Products' },
    { id: 'open-account', label: 'Open Account (e-KYC)' },
    { id: 'fees', label: 'Fees & Charges' },
    { id: 'features', label: 'Digital Features' },
    { id: 'risk', label: 'Risk & Protection' },
    { id: 'learn', label: 'Learn' },
    { id: 'benchmarking', label: 'Benchmarking' },
    { id: 'portfolio', label: 'Portfolio Demo' },
    { id: 'references', label: 'References' },
    { id: 'ai-declaration', label: 'AI Declaration' },
  ];

  return (
    <footer className="relative z-10 border-t border-[#9312ff]/25 bg-[rgba(10,8,20,0.78)] text-[#f7f7f8] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        {/* Contact Us / Follow Us Section */}
        <section
          aria-label="Contact Us and Follow Us"
          className="tradora-glass rounded-2xl p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="max-w-md space-y-1.5">
              <p className="text-xs font-semibold tracking-wider text-[#c485ff]">
                Community &amp; Updates
              </p>
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Contact Us / Follow Us
              </h2>
              <p className="text-xs font-normal leading-relaxed tracking-[0.01em] text-[#d5d0e2] sm:text-sm">
                Connect with TRADORA across social channels for Malaysian student market guides and
                platform updates.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:min-w-[460px]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow TRADORA on ${social.name} (opens in a new tab)`}
                  className="tradora-glass-subtle group flex min-h-12 items-center justify-between gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c485ff]/75 hover:bg-[#9312ff]/20 hover:shadow-[0_10px_24px_-10px_rgba(147,18,255,0.6)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#9312ff]/45 bg-[#9312ff]/20 text-[#dfb8ff] transition-colors group-hover:bg-[#9312ff] group-hover:text-white">
                      {social.icon}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{social.name}</p>
                      <p className="text-[11px] font-normal text-[#d5d0e2]">{social.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#c485ff] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        <div className="flex flex-col justify-between gap-6 border-t border-[#9312ff]/20 pt-8 lg:flex-row lg:items-start">
          <div className="max-w-sm space-y-2">
            <p className="tradora-brand-title text-2xl font-extrabold tracking-tight sm:text-3xl">
              TRADORA
            </p>
            <p className="tradora-about-copy text-xs font-normal leading-relaxed tracking-[0.01em] text-[#d5d0e2]">
              A beginner-friendly educational trading platform designed for Malaysian university
              students and first-time investors.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:grid-cols-3 lg:grid-cols-4">
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className="text-left font-medium text-[#d8d4e2] transition-colors hover:text-[#c485ff]"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#9312ff]/30 bg-[rgba(10,8,20,0.75)] px-4 py-3.5 text-xs leading-relaxed text-[#f7f7f8] backdrop-blur-md">
          <span className="font-semibold text-[#c485ff]">Disclaimer: </span>
          This website and digital trading platform are developed for educational purposes only as
          part of BWBBK2013 Bank Management. The platform does not provide actual financial services
          or investment advice.
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-[#9312ff]/20 pt-5 text-xs font-normal text-[#d8d4e2] sm:flex-row sm:items-center">
          <p>
            Simulated Bursa Malaysia educational dataset · No real financial accounts or transactions
          </p>
          <p className="shrink-0 whitespace-nowrap">© 2026 TRADORA · BWBBK2013 Bank Management</p>
        </div>
      </div>
    </footer>
  );
}
