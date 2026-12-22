import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { PageId } from '../data/tradoraData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

const PRIMARY_NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'markets', label: 'Markets & Products' },
  { id: 'open-account', label: 'Open Account (e-KYC)' },
  { id: 'fees', label: 'Fees & Charges' },
  { id: 'risk', label: 'Risk & Protection' },
  { id: 'learn', label: 'Learn' },
  { id: 'portfolio', label: 'Portfolio Demo' },
];

const MORE_NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'benchmarking', label: 'Benchmarking' },
  { id: 'references', label: 'References' },
  { id: 'ai-declaration', label: 'AI Declaration' },
  { id: 'features', label: 'Digital Features' },
];

export const NAV_ITEMS: { id: PageId; label: string }[] = [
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

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState<'Sign In' | 'Sign Up' | null>(null);
  const moreRef = useRef<HTMLDivElement | null>(null);

  const isMoreActive = MORE_NAV_ITEMS.some((item) => item.id === activePage);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false);
        setAuthNotice(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    setMoreOpen(false);
    setAuthNotice(null);
  };

  const handleScrollToSection = (sectionId: string) => {
    onNavigate(activePage, sectionId);
    setMobileOpen(false);
    setMoreOpen(false);
    setAuthNotice(null);
  };

  const handleAuthPlaceholder = (mode: 'Sign In' | 'Sign Up') => {
    setAuthNotice((prev) => (prev === mode ? null : mode));
    setMobileOpen(false);
    setMoreOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#9312ff]/25 bg-[rgba(10,8,20,0.78)] backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[96rem] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Zone 1: Brand icon + wordmark link to Home */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            color: '#f7f7f8',
          }}
          className="tradora-logo-enter shrink-0 whitespace-nowrap text-left text-[24px] leading-none font-bold tracking-tight text-[#f7f7f8] md:text-[28px]"
        >
          <img
            src="/assets/aistudio/tradora-icon.png"
            alt=""
            aria-hidden="true"
            className="shrink-0 border-0 bg-transparent p-0"
            style={{
              height: '1.3em',
              width: 'auto',
              objectFit: 'contain',
              background: 'transparent',
              filter: 'drop-shadow(0 0 6px rgba(90,150,255,0.7))',
            }}
          />
          <span className="text-[#f7f7f8]">TRADORA</span>
        </a>

        {/* Zone 2: Single-row desktop navigation (>= 1400px) with More dropdown + Sign In / Sign Up */}
        <nav
          className="hidden flex-nowrap items-center justify-end gap-[12px] min-[1400px]:flex"
          aria-label="Primary"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap rounded-full py-1.5 text-[14px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'tradora-btn-primary px-3 shadow-[0_0_16px_-4px_rgba(147,18,255,0.75)]'
                    : 'tradora-nav-link px-1 text-[#f7f7f8] hover:text-[#d8b4fe]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {/* More dropdown: Benchmarking, References, AI Declaration, Digital Features */}
          <div ref={moreRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full py-1.5 text-[14px] font-medium transition-all duration-200 ${
                isMoreActive
                  ? 'tradora-btn-primary px-3 shadow-[0_0_16px_-4px_rgba(147,18,255,0.75)]'
                  : 'tradora-nav-link px-1.5 text-[#f7f7f8] hover:text-[#d8b4fe]'
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                aria-label="More pages"
                className="tradora-glass absolute top-full right-0 mt-2 w-52 rounded-xl border border-[#9312ff]/35 bg-[rgba(10,8,20,0.95)] p-1.5 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md"
              >
                {MORE_NAV_ITEMS.map((item) => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelect(item.id)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[14px] font-medium transition-colors ${
                        isActive
                          ? 'tradora-btn-primary text-[#f7f7f8]'
                          : 'text-[#f7f7f8] hover:bg-[#9312ff]/20 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleScrollToSection('organisation-chart')}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[14px] font-medium text-[#f7f7f8] transition-colors hover:bg-[#9312ff]/20 hover:text-white"
                >
                  <span>Our Team</span>
                </button>
              </div>
            )}
          </div>

          {/* Sign In & Sign Up visual placeholder buttons */}
          <div className="ml-1 flex shrink-0 items-center gap-2 border-l border-[#9312ff]/30 pl-3">
            <button
              type="button"
              onClick={() => handleAuthPlaceholder('Sign In')}
              className="shrink-0 whitespace-nowrap rounded-lg border border-[#9312ff]/55 px-3 py-1.5 text-[13px] font-semibold text-[#e2c2ff] transition-colors hover:border-[#c485ff] hover:bg-[#9312ff]/15 hover:text-white"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => handleAuthPlaceholder('Sign Up')}
              className="tradora-btn-primary shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-[13px] font-semibold shadow-[0_0_18px_-6px_rgba(147,18,255,0.7)]"
            >
              Sign Up
            </button>
          </div>
        </nav>

        {/* Zone 3: Tablet / Mobile actions + Hamburger menu below 1400px */}
        <div className="flex shrink-0 items-center gap-2 min-[1400px]:hidden">
          <button
            type="button"
            onClick={() => handleAuthPlaceholder('Sign In')}
            className="hidden shrink-0 whitespace-nowrap rounded-lg border border-[#9312ff]/55 px-3 py-2 text-xs font-semibold text-[#e2c2ff] transition-colors hover:border-[#c485ff] hover:bg-[#9312ff]/15 hover:text-white sm:inline-flex"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => handleAuthPlaceholder('Sign Up')}
            className="tradora-btn-primary hidden shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold sm:inline-flex"
          >
            Sign Up
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="tradora-mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#9312ff]/35 bg-[rgba(10,8,20,0.82)] text-[#f7f7f8] transition-colors hover:border-[#9312ff] hover:text-[#d8b4fe]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {authNotice && (
        <div
          role="status"
          className="border-t border-[#9312ff]/25 bg-[rgba(18,11,36,0.94)] px-4 py-2.5 text-xs text-[#e7e3f0] sm:px-6"
        >
          <div className="mx-auto flex max-w-[96rem] flex-wrap items-center justify-between gap-2">
            <p>
              <span className="font-semibold text-[#c485ff]">{authNotice} preview: </span>
              Account login is a visual placeholder for this BWBBK2013 educational platform. Explore{' '}
              <button
                type="button"
                onClick={() => handleSelect('open-account')}
                className="font-semibold text-[#c485ff] underline hover:text-white"
              >
                Open Account (e-KYC)
              </button>{' '}
              for the proposed onboarding flow.
            </p>
            <button
              type="button"
              onClick={() => setAuthNotice(null)}
              className="rounded border border-[#9312ff]/40 px-2 py-0.5 text-[11px] font-medium text-[#d8d4e2] hover:border-[#c485ff] hover:text-white"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {mobileOpen && (
        <nav
          id="tradora-mobile-menu"
          aria-label="Mobile"
          className="max-h-[80vh] overflow-y-auto border-t border-[#9312ff]/25 bg-[rgba(10,8,20,0.95)] px-4 py-4 backdrop-blur-md min-[1400px]:hidden"
        >
          <div className="mx-auto grid max-w-4xl gap-1.5 sm:grid-cols-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-11 w-full items-center justify-between rounded-lg px-3.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'tradora-btn-primary'
                      : 'text-[#f7f7f8] hover:bg-[#9312ff]/20 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#f7f7f8]">Active</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleScrollToSection('organisation-chart')}
              className="flex min-h-11 w-full items-center justify-between rounded-lg px-3.5 text-left text-sm font-medium text-[#f7f7f8] transition-colors hover:bg-[#9312ff]/20 hover:text-white"
            >
              <span>Our Team</span>
            </button>
          </div>

          <div className="mx-auto mt-3 grid max-w-4xl grid-cols-2 gap-2.5 border-t border-[#9312ff]/20 pt-3 sm:hidden">
            <button
              type="button"
              onClick={() => handleAuthPlaceholder('Sign In')}
              className="flex min-h-11 items-center justify-center rounded-lg border border-[#9312ff]/55 text-sm font-semibold text-[#e2c2ff] transition-colors hover:border-[#c485ff] hover:bg-[#9312ff]/15 hover:text-white"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => handleAuthPlaceholder('Sign Up')}
              className="tradora-btn-primary flex min-h-11 items-center justify-center rounded-lg text-sm font-semibold"
            >
              Sign Up
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
