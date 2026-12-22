import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export interface TourScene {
  id: 'learn' | 'practice' | 'protect';
  label: string;
  captionTitle: string;
  captionLine: string;
}

export const TOUR_SCENES: TourScene[] = [
  {
    id: 'learn',
    label: 'Learn',
    captionTitle: 'Scene 1: Learn the basics',
    captionLine: 'Understand 100-unit board lots, order types, and Bursa Malaysia.',
  },
  {
    id: 'practice',
    label: 'Practice',
    captionTitle: 'Scene 2: Practice risk-free',
    captionLine: 'Build portfolio discipline with RM 10,000 in virtual practice funds.',
  },
  {
    id: 'protect',
    label: 'Protect',
    captionTitle: 'Scene 3: Protect your capital',
    captionLine: 'Learn volatility, cash-only rules, NSRC 997, and SC Alert checks.',
  },
];

const SCENE_DURATION_MS = 5600;

export function useHeroPlatformTour() {
  const [activeScene, setActiveScene] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.hidden : false,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; ignore: boolean } | null>(null);

  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;

    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
      lastFrameRef.current = null;
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const mediaQuery = window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
    const handleMotion = () => {
      setPrefersReducedMotion(Boolean(mediaQuery?.matches));
    };
    if (mediaQuery) {
      handleMotion();
      mediaQuery.addEventListener('change', handleMotion);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      mediaQuery?.removeEventListener('change', handleMotion);
    };
  }, []);

  useEffect(() => {
    if (isPaused || isTabHidden || prefersReducedMotion) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const delta = Math.min(now - lastFrameRef.current, 100);
      lastFrameRef.current = now;
      elapsedRef.current += delta;

      if (elapsedRef.current >= SCENE_DURATION_MS) {
        elapsedRef.current = 0;
        setProgress(0);
        setActiveScene((prev) => (prev + 1) % TOUR_SCENES.length);
      } else {
        setProgress(elapsedRef.current / SCENE_DURATION_MS);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [isPaused, isTabHidden, prefersReducedMotion, activeScene]);

  const selectScene = (index: number) => {
    const normalized = ((index % TOUR_SCENES.length) + TOUR_SCENES.length) % TOUR_SCENES.length;
    elapsedRef.current = 0;
    lastFrameRef.current = null;
    setProgress(0);
    setActiveScene(normalized);
  };

  const togglePause = () => {
    setIsPaused((prev) => !prev);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement | null;
    const ignore = Boolean(target?.closest('input, button, a, select, textarea'));
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, ignore };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.ignore) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) {
        selectScene(activeScene + 1);
      } else {
        selectScene(activeScene - 1);
      }
    }
  };

  return {
    activeScene,
    progress,
    isPaused,
    prefersReducedMotion,
    selectScene,
    togglePause,
    onTouchStart,
    onTouchEnd,
  };
}

const CANDLES = [
  { x: 140, wickTop: 265, bodyTop: 295, bodyH: 48, wickBot: 365, bright: false },
  { x: 210, wickTop: 235, bodyTop: 260, bodyH: 52, wickBot: 332, bright: true },
  { x: 280, wickTop: 248, bodyTop: 270, bodyH: 38, wickBot: 325, bright: false },
  { x: 350, wickTop: 205, bodyTop: 228, bodyH: 58, wickBot: 304, bright: true },
  { x: 420, wickTop: 185, bodyTop: 205, bodyH: 42, wickBot: 272, bright: true },
  { x: 490, wickTop: 200, bodyTop: 222, bodyH: 36, wickBot: 278, bright: false },
  { x: 560, wickTop: 156, bodyTop: 178, bodyH: 56, wickBot: 252, bright: true },
  { x: 630, wickTop: 140, bodyTop: 162, bodyH: 44, wickBot: 224, bright: true },
  { x: 700, wickTop: 118, bodyTop: 138, bodyH: 52, wickBot: 208, bright: true },
  { x: 770, wickTop: 130, bodyTop: 150, bodyH: 34, wickBot: 198, bright: false },
  { x: 840, wickTop: 94, bodyTop: 114, bodyH: 50, wickBot: 184, bright: true },
  { x: 910, wickTop: 76, bodyTop: 96, bodyH: 48, wickBot: 162, bright: true },
];

export function HeroTourBackdrop({
  activeScene,
  prefersReducedMotion,
}: {
  activeScene: number;
  prefersReducedMotion: boolean;
}) {
  const effectiveScene = activeScene;

  return (
    <div
      aria-hidden="true"
      style={{ pointerEvents: 'none' }}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Scene 1: LEARN — Glowing purple candlestick chart lines drawing themselves */}
      <div
        className={`absolute inset-0 transition-all duration-[1100ms] ease-out ${
          effectiveScene === 0
            ? 'scale-100 opacity-95 blur-0'
            : 'scale-110 opacity-0 blur-[8px]'
        }`}
      >
        <div
          key={`learn-${effectiveScene === 0 ? 'active' : 'idle'}`}
          className={`h-full w-full ${
            effectiveScene === 0 && !prefersReducedMotion ? 'tradora-tour-kenburns' : ''
          }`}
        >
          <svg
            viewBox="0 0 1100 480"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-65"
          >
            <defs>
              <radialGradient id="tour-learn-glow" cx="56%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#9312ff" stopOpacity="0.34" />
                <stop offset="60%" stopColor="#5b0fb8" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#080612" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="tour-learn-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c485ff" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#9312ff" stopOpacity="0" />
              </linearGradient>
            </defs>

            <rect width="1100" height="480" fill="url(#tour-learn-glow)" />

            {/* Subtle technical grid */}
            <g stroke="#9312ff" strokeOpacity="0.14" strokeWidth="1">
              {[90, 170, 250, 330, 410].map((y) => (
                <line key={y} x1="60" y1={y} x2="1040" y2={y} />
              ))}
              {[140, 280, 420, 560, 700, 840, 980].map((x) => (
                <line key={x} x1={x} y1="45" x2={x} y2="435" />
              ))}
            </g>

            {/* Area fill under primary trend */}
            <path
              d="M 100 340 L 210 290 L 350 250 L 490 238 L 630 182 L 770 162 L 950 100 L 950 410 L 100 410 Z"
              fill="url(#tour-learn-area)"
            />

            {/* Candlesticks */}
            {CANDLES.map((c, idx) => (
              <g
                key={c.x}
                className={effectiveScene === 0 && !prefersReducedMotion ? 'tradora-tour-candle' : ''}
                style={{ animationDelay: `${idx * 70}ms` }}
              >
                <line
                  x1={c.x}
                  y1={c.wickTop}
                  x2={c.x}
                  y2={c.wickBot}
                  stroke={c.bright ? '#dfb8ff' : '#8b46d9'}
                  strokeWidth="2"
                  strokeOpacity="0.75"
                />
                <rect
                  x={c.x - 10}
                  y={c.bodyTop}
                  width="20"
                  height={c.bodyH}
                  rx="3"
                  fill={c.bright ? '#a020ff' : '#4a1b80'}
                  fillOpacity={c.bright ? 0.78 : 0.6}
                  stroke={c.bright ? '#e2c2ff' : '#a020ff'}
                  strokeWidth="1.5"
                />
              </g>
            ))}

            {/* Self-drawing glowing trendlines */}
            <path
              key={`line1-${effectiveScene}`}
              d="M 90 346 C 210 302, 290 288, 390 245 C 495 200, 560 218, 675 162 C 780 112, 855 128, 975 78"
              fill="none"
              stroke="#dfb8ff"
              strokeWidth="3"
              strokeLinecap="round"
              pathLength={1}
              className={effectiveScene === 0 ? 'tradora-tour-draw' : ''}
              style={{ filter: 'drop-shadow(0 0 10px rgba(196, 133, 255, 0.9))' }}
            />
            <path
              key={`line2-${effectiveScene}`}
              d="M 90 382 C 230 356, 360 320, 480 296 C 610 270, 760 220, 975 152"
              fill="none"
              stroke="#9312ff"
              strokeWidth="2"
              strokeDasharray="6 6"
              strokeLinecap="round"
              pathLength={1}
              className={effectiveScene === 0 ? 'tradora-tour-draw-delayed' : ''}
            />
          </svg>
        </div>
      </div>

      {/* Scene 2: PRACTICE — Floating portfolio cards and a rising line chart */}
      <div
        className={`absolute inset-0 transition-all duration-[1100ms] ease-out ${
          effectiveScene === 1
            ? 'scale-100 opacity-95 blur-0'
            : 'scale-110 opacity-0 blur-[8px]'
        }`}
      >
        <div
          key={`practice-${effectiveScene === 1 ? 'active' : 'idle'}`}
          className={`h-full w-full ${
            effectiveScene === 1 && !prefersReducedMotion ? 'tradora-tour-kenburns' : ''
          }`}
        >
          <svg
            viewBox="0 0 1100 480"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-70"
          >
            <defs>
              <radialGradient id="tour-practice-glow" cx="50%" cy="52%" r="58%">
                <stop offset="0%" stopColor="#a020ff" stopOpacity="0.32" />
                <stop offset="65%" stopColor="#4c1d95" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#080612" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="tour-practice-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a020ff" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#7a1cf8" stopOpacity="0" />
              </linearGradient>
            </defs>

            <rect width="1100" height="480" fill="url(#tour-practice-glow)" />

            {/* Rising portfolio curve */}
            <path
              d="M 70 398 C 190 385, 290 345, 410 318 C 530 292, 620 226, 750 185 C 860 150, 955 112, 1030 78 L 1030 435 L 70 435 Z"
              fill="url(#tour-practice-area)"
            />
            <path
              key={`practice-line-${effectiveScene}`}
              d="M 70 398 C 190 385, 290 345, 410 318 C 530 292, 620 226, 750 185 C 860 150, 955 112, 1030 78"
              fill="none"
              stroke="#dfb8ff"
              strokeWidth="3.2"
              strokeLinecap="round"
              pathLength={1}
              className={effectiveScene === 1 ? 'tradora-tour-draw' : ''}
              style={{ filter: 'drop-shadow(0 0 12px rgba(160, 32, 255, 0.85))' }}
            />

            {/* Floating Portfolio Card 1 (Upper Center-Left) */}
            <g className={effectiveScene === 1 && !prefersReducedMotion ? 'tradora-tour-float-a' : ''}>
              <rect
                x="150"
                y="95"
                width="240"
                height="118"
                rx="16"
                fill="rgba(16, 12, 34, 0.75)"
                stroke="rgba(196, 133, 255, 0.45)"
                strokeWidth="1.5"
              />
              <rect x="174" y="120" width="94" height="10" rx="5" fill="#c485ff" fillOpacity="0.65" />
              <rect x="174" y="142" width="142" height="16" rx="6" fill="#f7f7f8" fillOpacity="0.72" />
              <rect x="174" y="172" width="188" height="10" rx="5" fill="#9312ff" fillOpacity="0.45" />
              <rect x="174" y="172" width="118" height="10" rx="5" fill="#34d399" fillOpacity="0.72" />
            </g>

            {/* Floating Portfolio Card 2 (Center-Right) */}
            <g className={effectiveScene === 1 && !prefersReducedMotion ? 'tradora-tour-float-b' : ''}>
              <rect
                x="475"
                y="148"
                width="255"
                height="132"
                rx="16"
                fill="rgba(16, 12, 34, 0.78)"
                stroke="rgba(160, 32, 255, 0.52)"
                strokeWidth="1.5"
              />
              <circle cx="515" cy="186" r="16" fill="#9312ff" fillOpacity="0.35" stroke="#dfb8ff" strokeWidth="1.5" />
              <rect x="544" y="176" width="110" height="9" rx="4.5" fill="#f7f7f8" fillOpacity="0.75" />
              <rect x="544" y="193" width="76" height="8" rx="4" fill="#c485ff" fillOpacity="0.6" />
              {/* Mini allocation bars */}
              <rect x="499" y="224" width="206" height="10" rx="5" fill="rgba(255,255,255,0.12)" />
              <rect x="499" y="224" width="96" height="10" rx="5" fill="#a020ff" />
              <rect x="595" y="224" width="58" height="10" rx="0" fill="#dfb8ff" />
              <rect x="499" y="247" width="148" height="8" rx="4" fill="#d5d0e2" fillOpacity="0.42" />
            </g>

            {/* Floating Portfolio Card 3 (Right) */}
            <g className={effectiveScene === 1 && !prefersReducedMotion ? 'tradora-tour-float-a' : ''}>
              <rect
                x="785"
                y="84"
                width="215"
                height="108"
                rx="16"
                fill="rgba(16, 12, 34, 0.75)"
                stroke="rgba(196, 133, 255, 0.42)"
                strokeWidth="1.5"
              />
              <rect x="808" y="108" width="84" height="9" rx="4.5" fill="#34d399" fillOpacity="0.78" />
              <rect x="808" y="128" width="154" height="14" rx="5" fill="#f7f7f8" fillOpacity="0.7" />
              <path
                d="M 808 168 L 845 162 L 882 165 L 920 152 L 966 144"
                fill="none"
                stroke="#34d399"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Scene 3: PROTECT — Shield shape with soft pulsing risk indicators */}
      <div
        className={`absolute inset-0 transition-all duration-[1100ms] ease-out ${
          effectiveScene === 2
            ? 'scale-100 opacity-95 blur-0'
            : 'scale-110 opacity-0 blur-[8px]'
        }`}
      >
        <div
          key={`protect-${effectiveScene === 2 ? 'active' : 'idle'}`}
          className={`h-full w-full ${
            effectiveScene === 2 && !prefersReducedMotion ? 'tradora-tour-kenburns' : ''
          }`}
        >
          <svg
            viewBox="0 0 1100 480"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-72"
          >
            <defs>
              <radialGradient id="tour-protect-glow" cx="52%" cy="46%" r="50%">
                <stop offset="0%" stopColor="#9312ff" stopOpacity="0.38" />
                <stop offset="55%" stopColor="#6d28d9" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#080612" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="tour-shield-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a020ff" stopOpacity="0.36" />
                <stop offset="100%" stopColor="#3b0764" stopOpacity="0.18" />
              </linearGradient>
            </defs>

            <rect width="1100" height="480" fill="url(#tour-protect-glow)" />

            {/* Concentric protection rings */}
            <circle
              cx="550"
              cy="228"
              r="142"
              fill="none"
              stroke="#c485ff"
              strokeOpacity="0.32"
              strokeWidth="1.5"
              className={effectiveScene === 2 && !prefersReducedMotion ? 'tradora-tour-shield-ring' : ''}
            />
            <circle
              cx="550"
              cy="228"
              r="196"
              fill="none"
              stroke="#9312ff"
              strokeOpacity="0.26"
              strokeWidth="1.5"
              style={{ animationDelay: '1.1s' }}
              className={effectiveScene === 2 && !prefersReducedMotion ? 'tradora-tour-shield-ring' : ''}
            />

            {/* Shield silhouette */}
            <path
              d="M 550 86 L 672 134 V 222 C 672 300 619 354 550 382 C 481 354 428 300 428 222 V 134 Z"
              fill="url(#tour-shield-fill)"
              stroke="#dfb8ff"
              strokeWidth="2.4"
              style={{ filter: 'drop-shadow(0 0 18px rgba(160, 32, 255, 0.55))' }}
            />
            <path
              d="M 550 116 L 642 152 V 220 C 642 280 601 322 550 344 C 499 322 458 280 458 220 V 152 Z"
              fill="none"
              stroke="#c485ff"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />

            {/* Inner shield verification check */}
            <path
              key={`protect-check-${effectiveScene}`}
              d="M 512 226 L 540 254 L 594 196"
              fill="none"
              stroke="#e9d5ff"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              className={effectiveScene === 2 ? 'tradora-tour-draw' : ''}
            />

            {/* Soft pulsing risk indicator nodes around the shield */}
            {[
              { cx: 335, cy: 160, color: '#fbbf24' },
              { cx: 765, cy: 158, color: '#c485ff' },
              { cx: 365, cy: 315, color: '#34d399' },
              { cx: 740, cy: 312, color: '#fbbf24' },
            ].map((node, i) => (
              <g key={`${node.cx}-${node.cy}`}>
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="24"
                  fill="none"
                  stroke={node.color}
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  style={{ animationDelay: `${i * 0.55}s` }}
                  className={
                    effectiveScene === 2 && !prefersReducedMotion ? 'tradora-tour-shield-ring' : ''
                  }
                />
                <circle cx={node.cx} cy={node.cy} r="7" fill={node.color} fillOpacity="0.88" />
                <line
                  x1={node.cx}
                  y1={node.cy}
                  x2={550}
                  y2={228}
                  stroke={node.color}
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                />
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Soft dark readability scrim so hero text & controls stay crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(8, 6, 18, 0.45) 0%, rgba(5, 4, 14, 0.78) 72%, rgba(4, 3, 10, 0.9) 100%)',
        }}
      />
    </div>
  );
}

export function HeroTourControlsBar({
  activeScene,
  progress,
  isPaused,
  prefersReducedMotion,
  onSelectScene,
  onTogglePause,
}: {
  activeScene: number;
  progress: number;
  isPaused: boolean;
  prefersReducedMotion: boolean;
  onSelectScene: (index: number) => void;
  onTogglePause: () => void;
}) {
  const effectiveScene = prefersReducedMotion ? activeScene : activeScene;
  const scene = TOUR_SCENES[effectiveScene];

  return (
    <div className="relative z-10 mt-10 flex flex-col justify-between gap-4 border-t border-[#9312ff]/20 pt-5 sm:flex-row sm:items-end">
      {/* Lower-left fading/sliding caption card */}
      <div
        key={scene.id}
        className="tradora-tour-caption-in tradora-glass max-w-md rounded-xl px-4 py-3"
      >
        <p className="text-xs font-semibold tracking-wide text-[#c485ff]">{scene.captionTitle}</p>
        <p className="mt-1 text-xs font-normal leading-relaxed text-[#e7e3f0] sm:text-sm">
          {scene.captionLine}
        </p>
      </div>

      {/* Progress bars/dots + Pause/Play control */}
      <div className="flex flex-wrap items-center gap-3 self-start sm:self-end">
        <div
          role="tablist"
          aria-label="Platform tour scenes"
          className="tradora-glass-subtle flex items-center gap-2 rounded-xl p-1.5"
        >
          {TOUR_SCENES.map((item, idx) => {
            const isActive = idx === activeScene;
            const barWidth = prefersReducedMotion
              ? isActive
                ? 100
                : 0
              : isActive
                ? Math.round(progress * 100)
                : idx < activeScene
                  ? 100
                  : 0;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectScene(idx)}
                className={`group flex min-h-9 flex-col justify-center rounded-lg px-2.5 py-1 text-left transition-colors ${
                  isActive
                    ? 'bg-[#9312ff]/25 text-white'
                    : 'text-[#d5d0e2] hover:bg-[#9312ff]/12 hover:text-white'
                }`}
              >
                <span className="text-[11px] font-semibold tracking-wide">{item.label}</span>
                <span className="mt-1 block h-1 w-14 overflow-hidden rounded-full bg-[#9312ff]/25">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-[#dfb8ff] to-[#9312ff]"
                    style={{ width: `${barWidth}%` }}
                  />
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onTogglePause}
          aria-label={isPaused ? 'Play platform tour animation' : 'Pause platform tour animation'}
          className="tradora-glass inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#e7e3f0] transition-colors hover:border-[#c485ff] hover:text-white"
        >
          {isPaused ? (
            <>
              <Play className="h-3.5 w-3.5 text-[#c485ff]" aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-[#c485ff]" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
