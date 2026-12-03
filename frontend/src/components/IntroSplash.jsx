import { useEffect, useState } from 'react';

export default function IntroSplash({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // 'loading' | 'lifting' | 'done'

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('done');
      onComplete?.();
      return undefined;
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;
    let liftTimer = 0;
    let doneTimer = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth easeOutExpo curve for crisp studio counter
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        liftTimer = window.setTimeout(() => {
          setPhase('lifting');
          onComplete?.();
          doneTimer = window.setTimeout(() => {
            setPhase('done');
          }, 720);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(liftTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  const isLifting = phase === 'lifting';

  return (
    <div
      role="presentation"
      onClick={() => {
        if (phase === 'loading') {
          setProgress(100);
          setPhase('lifting');
          onComplete?.();
          window.setTimeout(() => setPhase('done'), 700);
        }
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isLifting
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #1d50e0 0%, #0f32a6 52%, #07195c 100%)',
      }}
    >
      {/* Subtle Blueprint Grid Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(191,219,254,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(191,219,254,0.25) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
        aria-hidden="true"
      />

      {/* Rotating Drafting Compass Ring */}
      <div
        className="pointer-events-none absolute w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full border border-dashed border-sky-200/30 animate-[spin_22s_linear_infinite]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute w-[240px] h-[240px] sm:w-[330px] sm:h-[330px] rounded-full border border-pink-300/25 animate-[spin_16s_linear_infinite_reverse]"
        aria-hidden="true"
      />

      {/* Corner Registration Marks */}
      <span
        className="pointer-events-none absolute top-6 left-6 text-xs font-mono text-blue-200/70 tracking-widest"
        aria-hidden="true"
      >
        + PORT_2026
      </span>
      <span
        className="pointer-events-none absolute top-6 right-6 text-xs font-mono text-pink-200/80 tracking-widest"
        aria-hidden="true"
      >
        BDL // POLINELA
      </span>

      {/* Center Animated Brand Reveal */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="mb-3 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/25 backdrop-blur-md text-[10px] sm:text-xs font-mono text-blue-100 tracking-[0.22em] uppercase animate-intro-fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>FRONTEND DEV &amp; GRAPHIC DESIGN</span>
        </div>

        <img
          src="/portfolio-2026-logo.png"
          alt="Portfolio 2026 — Rifki Rangga Saputra"
          className="w-64 sm:w-80 md:w-96 h-auto object-contain drop-shadow-[0_0_35px_rgba(147,197,253,0.65)] animate-intro-logo"
        />

        <p className="mt-2 font-display font-bold text-sm sm:text-base tracking-wide text-white/95 animate-intro-fade-up">
          Rifki Rangga Saputra
        </p>

        {/* Progress Bar & Live Counter */}
        <div className="mt-6 w-56 sm:w-64">
          <div className="flex items-center justify-between text-[11px] font-mono text-blue-100/85 mb-1.5">
            <span>MEMUAT PORTOFOLIO</span>
            <span className="font-bold text-pink-200">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden border border-white/20">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-300 via-white to-pink-400 transition-[width] duration-75 ease-out shadow-[0_0_12px_rgba(244,114,182,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Hint */}
      <span className="pointer-events-none absolute bottom-6 text-[10px] font-mono tracking-[0.25em] text-blue-200/60 uppercase">
        KLIK UNTUK LEWATI
      </span>
    </div>
  );
}
