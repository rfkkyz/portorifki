import { useEffect, useRef, useState } from 'react';

const ZONE_ACCENTS = {
  beranda: {
    glow: 'rgba(240, 171, 252, 0.28)',
    ring: 'rgba(103, 232, 249, 0.65)',
    label: 'ZONE 01 // LANDING STAGE',
  },
  tentang: {
    glow: 'rgba(125, 211, 252, 0.32)',
    ring: 'rgba(255, 255, 255, 0.75)',
    label: 'ZONE 02 // DESIGNER DESK 1:1',
  },
  proyek: {
    glow: 'rgba(167, 139, 250, 0.32)',
    ring: 'rgba(196, 181, 253, 0.7)',
    label: 'ZONE 03 // WORKS & STACK',
  },
  kontak: {
    glow: 'rgba(52, 211, 153, 0.26)',
    ring: 'rgba(110, 231, 183, 0.7)',
    label: 'ZONE 04 // COLLABORATION',
  },
};

export default function AmbientBackground() {
  const canvasRef = useRef(null);
  const gridRef = useRef(null);
  const glowRef = useRef(null);
  const [activeZone, setActiveZone] = useState('beranda');

  useEffect(() => {
    const canvas = canvasRef.current;
    const gridEl = gridRef.current;
    const glowEl = glowRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const reduced = Boolean(media?.matches);
    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Smooth pointer interpolation for the touch-reveal grid spotlight
    const ptr = {
      x: -999,
      y: -999,
      tx: -999,
      ty: -999,
      active: false,
      alpha: 0,
      lastTouchTime: 0,
    };

    // Expanding touch/click ripples on the grid
    const ripples = [];

    // Ambient floating particles (morph behavior based on scroll zone)
    const count = Math.min(Math.floor((width * height) / 11000), 90);
    let stars = [];
    const palette = [
      'rgba(255, 255, 255, ',
      'rgba(191, 219, 254, ',
      'rgba(240, 171, 252, ',
      'rgba(103, 232, 249, ',
    ];

    function initStars() {
      stars = [];
      for (let i = 0; i < count; i += 1) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          radius: Math.random() * 1.4 + 0.4,
          alpha: Math.random() * 0.5 + 0.15,
          twinkleSpeed: Math.random() * 0.01 + 0.003,
          twinkleDir: Math.random() > 0.5 ? 1 : -1,
          colorIdx: i % 4,
          shape: i % 5 === 0 ? 'cross' : i % 7 === 0 ? 'ring' : 'dot',
        });
      }
    }

    initStars();

    const detectZone = (clientY) => {
      const checkY = clientY ?? height * 0.45;
      const ids = ['kontak', 'proyek', 'tentang', 'beranda'];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (checkY >= rect.top - 120 && checkY <= rect.bottom + 120) {
            return id;
          }
        }
      }
      return 'beranda';
    };

    let currentZone = 'beranda';
    const updatePointer = (x, y, spawnRipple = false) => {
      ptr.tx = x;
      ptr.ty = y;
      ptr.active = true;
      ptr.lastTouchTime = performance.now();
      if (ptr.x < -500) {
        ptr.x = x;
        ptr.y = y;
      }
      const z = detectZone(y);
      if (z !== currentZone) {
        currentZone = z;
        setActiveZone(z);
      }
      if (spawnRipple) {
        ripples.push({ x, y, r: 8, maxR: 220, alpha: 0.75 });
      }
    };

    const onPointerMove = (e) => updatePointer(e.clientX, e.clientY, false);
    const onPointerDown = (e) => updatePointer(e.clientX, e.clientY, true);
    const onTouchStart = (e) => {
      const t = e.touches[0];
      if (t) updatePointer(t.clientX, t.clientY, true);
    };
    const onTouchMove = (e) => {
      const t = e.touches[0];
      if (t) updatePointer(t.clientX, t.clientY, false);
    };
    const onPointerLeave = () => {
      ptr.active = false;
    };
    const onScroll = () => {
      const z = detectZone(ptr.active ? ptr.ty : height * 0.45);
      if (z !== currentZone) {
        currentZone = z;
        setActiveZone(z);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    const draw = (animate) => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly ease pointer position & spotlight alpha
      const now = performance.now();
      const idleMs = now - ptr.lastTouchTime;
      const shouldShow = ptr.active && idleMs < 3500;
      const targetAlpha = shouldShow ? 1 : 0;
      ptr.alpha += (targetAlpha - ptr.alpha) * 0.08;

      if (ptr.tx > -500) {
        ptr.x += (ptr.tx - ptr.x) * 0.18;
        ptr.y += (ptr.ty - ptr.y) * 0.18;
      }

      if (gridEl) {
        gridEl.style.setProperty('--ptr-x', `${ptr.x.toFixed(1)}px`);
        gridEl.style.setProperty('--ptr-y', `${ptr.y.toFixed(1)}px`);
        gridEl.style.opacity = ptr.alpha.toFixed(3);
      }
      if (glowEl) {
        glowEl.style.transform = `translate3d(${(ptr.x - 210).toFixed(1)}px, ${(ptr.y - 210).toFixed(1)}px, 0)`;
        glowEl.style.opacity = (ptr.alpha * 0.9).toFixed(3);
      }

      // 1. Draw glowing grid intersection nodes (+) around the touched/hovered area
      if (ptr.alpha > 0.02 && ptr.x > -200) {
        const step = 36;
        const radius = 250;
        const startX = Math.floor((ptr.x - radius) / step) * step;
        const endX = Math.ceil((ptr.x + radius) / step) * step;
        const startY = Math.floor((ptr.y - radius) / step) * step;
        const endY = Math.ceil((ptr.y + radius) / step) * step;

        ctx.strokeStyle = ZONE_ACCENTS[currentZone]?.ring || 'rgba(165,243,252,0.75)';
        ctx.lineWidth = 1.2;

        for (let gx = startX; gx <= endX; gx += step) {
          for (let gy = startY; gy <= endY; gy += step) {
            const dist = Math.hypot(gx - ptr.x, gy - ptr.y);
            if (dist < radius) {
              const falloff = Math.pow(1 - dist / radius, 1.8) * ptr.alpha;
              const isMajor = gx % 180 === 0 || gy % 180 === 0;
              if (isMajor || dist < 130) {
                const arm = isMajor ? 4.5 : 2.5;
                ctx.globalAlpha = falloff * (isMajor ? 0.85 : 0.45);
                ctx.beginPath();
                ctx.moveTo(gx - arm, gy);
                ctx.lineTo(gx + arm, gy);
                ctx.moveTo(gx, gy - arm);
                ctx.lineTo(gx, gy + arm);
                ctx.stroke();
              }
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      // 2. Draw expanding touch/click grid ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.r += 4.2;
        rp.alpha *= 0.94;
        if (rp.alpha <= 0.02 || rp.r >= rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = ZONE_ACCENTS[currentZone]?.ring || 'rgba(165,243,252,0.7)';
        ctx.globalAlpha = rp.alpha;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 3. Draw ambient floating stars & blueprint micro-symbols
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (animate) {
          s.x = (s.x + s.vx + width) % width;
          s.y = (s.y + s.vy + height) % height;
          s.alpha += s.twinkleSpeed * s.twinkleDir;
          if (s.alpha > 0.85) {
            s.alpha = 0.85;
            s.twinkleDir = -1;
          } else if (s.alpha < 0.15) {
            s.alpha = 0.15;
            s.twinkleDir = 1;
          }
        }

        const color = `${palette[s.colorIdx]}${(s.alpha * 0.65).toFixed(3)})`;
        if (s.shape === 'cross') {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(s.x - 3, s.y);
          ctx.lineTo(s.x + 3, s.y);
          ctx.moveTo(s.x, s.y - 3);
          ctx.lineTo(s.x, s.y + 3);
          ctx.stroke();
        } else if (s.shape === 'ring') {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 1.8, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }
    };

    const loop = () => {
      draw(!reduced);
      if (!reduced) rafId = requestAnimationFrame(loop);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
      if (reduced) draw(false);
    };

    window.addEventListener('resize', handleResize);
    loop();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const accent = ZONE_ACCENTS[activeZone] || ZONE_ACCENTS.beranda;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* 1. Touch / Pointer-Reveal Blueprint Grid Layer (Hanya muncul saat disentuh / kursor bergerak) */}
      <div
        ref={gridRef}
        className="touch-reveal-grid absolute inset-0 opacity-0 transition-opacity duration-300"
      />

      {/* 2. Dynamic Zone-Colored Spotlight Aura following touch/cursor */}
      <div
        ref={glowRef}
        className="w-[420px] h-[420px] rounded-full blur-[90px] opacity-0 transition-colors duration-700 will-change-transform"
        style={{ background: accent.glow }}
      />

      {/* 3. Interactive Canvas for Grid Crosshair Intersections (+), Touch Ripples & Floating Particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{ background: 'transparent' }}
      />

      {/* 4. Per-Zone Ambient Background Animations (Menyatu di satu kanvas, tapi tiap bagian punya karakter animasi berbeda) */}
      {/* Zone 1 (Beranda): Prismatic Y2K Aurora Drift */}
      <div
        className={`absolute top-[12%] left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full blur-[135px] bg-gradient-to-r from-cyan-400/25 via-blue-500/25 to-pink-400/25 animate-aurora-drift transition-opacity duration-1000 ${
          activeZone === 'beranda' ? 'opacity-95' : 'opacity-30'
        }`}
      />
      <div
        className={`prism-flare absolute top-[38%] -left-10 w-36 h-10 rotate-[24deg] transition-opacity duration-700 ${
          activeZone === 'beranda' ? 'opacity-75' : 'opacity-20'
        }`}
      />

      {/* Zone 2 (Tentang / Designer Desk): Rotating Blueprint CAD Drafting Compass Rings */}
      <div
        className={`absolute top-1/2 left-1/2 w-[760px] h-[760px] animate-radar-spin transition-opacity duration-1000 ${
          activeZone === 'tentang' ? 'opacity-35' : 'opacity-0'
        }`}
      >
        <svg viewBox="0 0 600 600" fill="none" className="w-full h-full">
          <circle
            cx="300"
            cy="300"
            r="270"
            stroke="rgba(186,230,253,0.45)"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle
            cx="300"
            cy="300"
            r="210"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
          />
          <circle
            cx="300"
            cy="300"
            r="145"
            stroke="rgba(125,211,252,0.35)"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
          <line
            x1="30"
            y1="300"
            x2="570"
            y2="300"
            stroke="rgba(186,230,253,0.22)"
            strokeWidth="1"
          />
          <line
            x1="300"
            y1="30"
            x2="300"
            y2="570"
            stroke="rgba(186,230,253,0.22)"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Zone 3 (Proyek & Desain): Orbiting Isometric Liquid Glass Wireframe Rings */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] transition-opacity duration-1000 ${
          activeZone === 'proyek' ? 'opacity-45' : 'opacity-0'
        }`}
      >
        <div className="w-full h-full rounded-full border border-violet-300/30 animate-float-slow shadow-[0_0_90px_rgba(167,139,250,0.2)]" />
        <div className="absolute inset-12 rounded-full border border-dashed border-sky-300/30 animate-spin-slow" />
      </div>

      {/* Zone 4 (Kontak & Footer): Concentric Collaboration Sonar Signal Pulses */}
      <div
        className={`absolute top-[55%] left-1/2 w-[540px] h-[540px] transition-opacity duration-1000 ${
          activeZone === 'kontak' ? 'opacity-50' : 'opacity-0'
        }`}
      >
        <div className="absolute inset-0 rounded-full border border-cyan-300/45 animate-sonar-pulse" />
        <div
          className="absolute inset-0 rounded-full border border-sky-200/35 animate-sonar-pulse"
          style={{ animationDelay: '1.8s' }}
        />
        <div
          className="absolute inset-0 rounded-full border border-pink-300/30 animate-sonar-pulse"
          style={{ animationDelay: '3.6s' }}
        />
      </div>
    </div>
  );
}
