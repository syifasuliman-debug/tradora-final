import { useEffect, useRef, useState } from 'react';

const PLANET_VIDEO_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e859f229-8ebd-43fb-a5a0-58006ba75327.mp4';

// Deterministic pseudo-random generator so star positions never shift or animate
function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function GlobalBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const loggedLoadRef = useRef(false);

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 600 : false,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Track viewport width (600px threshold) and reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 600);
    };
    window.addEventListener('resize', handleResize);

    const mediaQuery = window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

    const handleMotionChange = () => {
      setPrefersReducedMotion(Boolean(mediaQuery?.matches));
    };

    if (mediaQuery) {
      handleMotionChange();
      mediaQuery.addEventListener('change', handleMotionChange);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      mediaQuery?.removeEventListener('change', handleMotionChange);
    };
  }, []);

  // Procedural static white starfield on pure black (#000) canvas — fixed positions, no movement
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawStaticStars = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const rand = createSeededRandom(20261126);
      const starCount = Math.min(340, Math.max(140, Math.floor((width * height) / 5200)));

      for (let i = 0; i < starCount; i++) {
        const x = rand() * width;
        const y = rand() * height;
        const radius = 0.45 + rand() * 1.05;
        const alpha = 0.25 + rand() * 0.7;

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    drawStaticStars();
    window.addEventListener('resize', drawStaticStars);
    return () => window.removeEventListener('resize', drawStaticStars);
  }, []);

  const shouldRenderVideo = isDesktop && !prefersReducedMotion && !videoFailed;

  const markVideoReady = () => {
    if (!loggedLoadRef.current) {
      loggedLoadRef.current = true;
      console.log('[TRADORA] Background video loaded and playing.');
    }
    setVideoReady(true);
  };

  // Explicitly ensure muted + playsInline and invoke video.play() after mount
  useEffect(() => {
    if (!shouldRenderVideo) {
      setVideoReady(false);
      loggedLoadRef.current = false;
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    if (video.readyState >= 2) {
      markVideoReady();
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          markVideoReady();
        })
        .catch((err) => {
          console.log('[TRADORA] Background video play() did not start:', err);
        });
    }
  }, [shouldRenderVideo]);

  const showFallbackGlow = !shouldRenderVideo || !videoReady;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        isolation: 'isolate',
      }}
      className="overflow-hidden bg-[#000000]"
      aria-hidden="true"
    >
      {/* Layer 1 (Bottom): Procedural static white starfield */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 block h-full w-full" />

      {/* Layer 2 (Fallback when video unavailable/loading/error): pulsing violet arc & shifting glow */}
      {showFallbackGlow && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[75vh] min-h-[400px] overflow-hidden">
          <div
            className={`absolute inset-0 ${videoFailed || !shouldRenderVideo ? 'tradora-fallback-arc' : ''}`}
            style={{
              background:
                'radial-gradient(125% 65% at 50% -18%, rgba(160, 32, 255, 0.55) 0%, rgba(147, 18, 255, 0.28) 38%, rgba(122, 28, 248, 0.1) 60%, rgba(0, 0, 0, 0) 80%)',
            }}
          />
          <div
            className={`absolute inset-0 ${videoFailed || !shouldRenderVideo ? 'tradora-fallback-glow' : ''}`}
            style={{
              background:
                'radial-gradient(85% 45% at 50% -8%, rgba(216, 180, 254, 0.24) 0%, rgba(147, 18, 255, 0.12) 45%, rgba(0, 0, 0, 0) 75%)',
            }}
          />
        </div>
      )}

      {/* Layer 2 (Above stars canvas): Desktop (>= 600px) planet rim video with mix-blend-mode: screen */}
      {shouldRenderVideo && (
        <video
          ref={videoRef}
          src={PLANET_VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={markVideoReady}
          onCanPlay={markVideoReady}
          onPlaying={markVideoReady}
          onError={(e) => {
            console.log('[TRADORA] Background video failed to load:', e.type);
            setVideoFailed(true);
            setVideoReady(false);
          }}
          style={{
            mixBlendMode: 'screen',
          }}
          className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[75vh] w-full object-cover object-top transition-opacity duration-[800ms] ease-out ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
