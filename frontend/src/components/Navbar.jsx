import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  LiquidGlass,
  LiquidGlassButton,
} from '@/components/ui/apple-tahoe-liquid-glass-button';
import {
  ArrowUpRightIcon,
  CloseIcon,
  FolderGit2Icon,
  GithubIcon,
  GraduationCapIcon,
  HouseIcon,
  MailIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
  TrophyIcon,
  UserIcon,
} from './Icons';

const SECTION_IDS = [
  'beranda',
  'tentang',
  'perjalanan',
  'kegiatan',
  'proyek',
  'kontak',
];

function SpiderToggleIcon({ enabled, className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Badan & kepala laba-laba */}
      <circle cx="12" cy="8.5" r="2.2" />
      <ellipse cx="12" cy="14.5" rx="3.2" ry="3.8" />
      {/* 8 kaki laba-laba */}
      <path d="M9.8 8.5 6 6.5 4.5 9" />
      <path d="M14.2 8.5 18 6.5 19.5 9" />
      <path d="M9 12.2 5 11.5 3.5 14" />
      <path d="M15 12.2 19 11.5 20.5 14" />
      <path d="M9.1 15 5.5 16.5 4.5 19.5" />
      <path d="M14.9 15 18.5 16.5 19.5 19.5" />
      {!enabled && <line x1="3.5" y1="3.5" x2="20.5" y2="20.5" strokeWidth="2.2" />}
    </svg>
  );
}

export default function Navbar({
  theme,
  onToggleTheme,
  spiderEnabled = true,
  onToggleSpider,
  introDone = true,
}) {
  const [activeId, setActiveId] = useState('beranda');
  const [hoveredId, setHoveredId] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navTrackRef = useRef(null);
  const itemRefs = useRef({});
  const iconSpanRef = useRef(null);
  const [pillRect, setPillRect] = useState({ left: 0, width: 0, ready: false });
  const [hoverRect, setHoverRect] = useState({ left: 0, width: 0, visible: false });

  const isDark = theme === 'dark';

  const navItems = useMemo(
    () => [
      {
        id: 'beranda',
        code: '01',
        label: 'Beranda',
        href: '#beranda',
        Icon: HouseIcon,
      },
      {
        id: 'tentang',
        code: '02',
        label: 'Tentang',
        href: '#tentang',
        Icon: UserIcon,
      },
      {
        id: 'perjalanan',
        code: '03',
        label: 'Pengalaman',
        href: '#perjalanan',
        Icon: GraduationCapIcon,
      },
      {
        id: 'kegiatan',
        code: '04',
        label: 'Kegiatan',
        href: '#kegiatan',
        Icon: TrophyIcon,
      },
      {
        id: 'proyek',
        code: '05',
        label: 'Proyek',
        href: '#proyek',
        Icon: FolderGit2Icon,
      },
      {
        id: 'kontak',
        code: '06',
        label: 'Kontak',
        href: '#kontak',
        Icon: MailIcon,
      },
    ],
    []
  );

  const updatePillGeometry = useCallback(() => {
    const track = navTrackRef.current;
    const activeEl = itemRefs.current[activeId];
    if (track && activeEl) {
      const trackBox = track.getBoundingClientRect();
      const itemBox = activeEl.getBoundingClientRect();
      setPillRect({
        left: itemBox.left - trackBox.left,
        width: itemBox.width,
        ready: true,
      });
    }
    if (track && hoveredId && itemRefs.current[hoveredId]) {
      const trackBox = track.getBoundingClientRect();
      const hBox = itemRefs.current[hoveredId].getBoundingClientRect();
      setHoverRect({
        left: hBox.left - trackBox.left,
        width: hBox.width,
        visible: true,
      });
    } else {
      setHoverRect((prev) => ({ ...prev, visible: false }));
    }
  }, [activeId, hoveredId]);

  useLayoutEffect(() => {
    updatePillGeometry();
  }, [updatePillGeometry]);

  useEffect(() => {
    window.addEventListener('resize', updatePillGeometry);
    return () => window.removeEventListener('resize', updatePillGeometry);
  }, [updatePillGeometry]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const probe = y + window.innerHeight * 0.34;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (probe >= top) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveId(id);
    }
  };

  const handleThemeClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const hasCoords = e.clientX !== 0 || e.clientY !== 0;
    onToggleTheme({
      x: hasCoords ? e.clientX : rect.left + rect.width / 2,
      y: hasCoords ? e.clientY : rect.top + rect.height / 2,
      iconElement: iconSpanRef.current,
    });
  };

  return (
    <header
      className={`fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 pointer-events-none ${
        introDone ? 'landing-nav-enter' : 'landing-hidden'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* ================= MAIN APPLE TAHOE LIQUID GLASS NAVBAR ================= */}
        <LiquidGlass
          material="clear"
          appearance="dark"
          refraction={scrolled ? 24 : 20}
          bezel={24}
          blur={2}
          saturation={1.35}
          brightness={1.06}
          dispersion={0.14}
          fallbackBlur={14}
          className={`pointer-events-auto relative rounded-full px-3 py-1.5 sm:px-5 sm:py-2 flex items-center justify-between gap-2 sm:gap-3 transition-shadow duration-300 ${scrolled
              ? 'shadow-[0_22px_55px_-12px_rgba(2,10,42,0.75)]'
              : 'shadow-[0_14px_38px_-10px_rgba(3,14,55,0.5)]'
            }`}
        >
          {/* 1. LEFT: Brand Logo + Live Status */}
          <div className="shrink-0 flex items-center gap-2.5 sm:gap-3">
            <a
              href="#beranda"
              onClick={(e) => handleNavClick(e, '#beranda')}
              className="group relative flex items-center gap-2.5 pr-1 cursor-pointer"
            >
              <img
                src="/portfolio-2026-logo.png"
                alt="Portfolio 2026 — Rifki Rangga Saputra"
                className="h-7 sm:h-10 w-auto object-contain drop-shadow-[0_0_12px_rgba(147,197,253,0.5)] transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            <div className="hidden xl:inline-flex items-center gap-1.5 pl-2.5 pr-3 py-1 rounded-full bg-white/[0.08] border border-white/20 text-[10px] font-mono text-blue-100/95">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-semibold tracking-wider text-emerald-200">
                OPEN
              </span>
              <span className="text-white/35">·</span>
              <span className="text-blue-100/85">FE &amp; GRAPHIC</span>
            </div>
          </div>

          {/* 2. CENTER: Nested Clear Glass Navigation Dock */}
          <nav
            ref={navTrackRef}
            aria-label="Navigasi Utama"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden lg:flex relative items-center p-1 rounded-full bg-black/20 border border-white/20"
          >
            {/* Soft Hover Glass Spotlight */}
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${hoverRect.left}px)`,
                width: `${hoverRect.width}px`,
                opacity: hoverRect.visible && hoveredId !== activeId ? 1 : 0,
              }}
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-white/15 transition-all duration-200 ease-out"
            />

            {/* Active Tinted Liquid Glass Pill */}
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${pillRect.left}px)`,
                width: `${pillRect.width}px`,
                opacity: pillRect.ready ? 1 : 0,
              }}
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-gradient-to-r from-blue-500/80 via-sky-400/75 to-pink-500/80 border border-white/60 shadow-[0_6px_20px_rgba(59,130,246,0.5),inset_0_1px_2px_rgba(255,255,255,0.75)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />

            {navItems.map((item) => {
              const isCurrent = activeId === item.id;
              const Icon = item.Icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  ref={(el) => {
                    itemRefs.current[item.id] = el;
                  }}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`relative z-10 px-3 xl:px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 flex items-center gap-1.5 cursor-pointer select-none whitespace-nowrap ${isCurrent
                      ? 'text-white font-semibold drop-shadow-[0_1px_6px_rgba(255,255,255,0.45)]'
                      : 'text-white/80 hover:text-white'
                    }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isCurrent ? 'text-white scale-110' : 'text-blue-100/80'
                      }`}
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* 3. RIGHT: Clear & Tinted Apple Tahoe Liquid Glass Buttons */}
          <div className="shrink-0 flex items-center gap-2">
            {/* Kolaborasi CTA — Tinted Pink Liquid Glass */}
            <LiquidGlassButton
              asChild
              interactive
              material="clear"
              appearance="dark"
              tint="#ec4899"
              refraction={12}
              size="sm"
              className="hidden md:inline-flex px-4 py-1.5 text-xs font-display font-bold text-white"
            >
              <a
                href="#kontak"
                onClick={(e) => handleNavClick(e, '#kontak')}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span>Kolaborasi</span>
              </a>
            </LiquidGlassButton>

            {/* Spider ON/OFF Toggle — Clear/Tinted Icon Liquid Glass */}
            {onToggleSpider && (
              <LiquidGlassButton
                type="button"
                interactive
                material="clear"
                appearance="dark"
                tint={spiderEnabled ? '#2563eb' : undefined}
                refraction={10}
                size="icon"
                onClick={onToggleSpider}
                aria-label={
                  spiderEnabled
                    ? 'Matikan animasi laba-laba'
                    : 'Nyalakan animasi laba-laba'
                }
                aria-pressed={spiderEnabled}
                title={
                  spiderEnabled
                    ? 'Laba-laba: ON (klik untuk mematikan)'
                    : 'Laba-laba: OFF (klik untuk menyalakan)'
                }
                className={`relative w-9 h-9 shrink-0 transition-opacity ${
                  spiderEnabled ? 'text-white' : 'text-white/55'
                }`}
              >
                <SpiderToggleIcon enabled={spiderEnabled} className="w-4 h-4" />
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full ${
                    spiderEnabled ? 'bg-emerald-400 shadow-[0_0_6px_#34d399]' : 'bg-rose-400/80'
                  }`}
                />
              </LiquidGlassButton>
            )}

            {/* Theme Toggle — Clear Icon Liquid Glass */}
            <LiquidGlassButton
              type="button"
              interactive
              material="clear"
              appearance="dark"
              refraction={10}
              size="icon"
              onClick={handleThemeClick}
              aria-label={
                isDark ? 'Aktifkan mode Biru Cobalt' : 'Aktifkan mode Gelap Hitam-Biru'
              }
              aria-pressed={isDark}
              title={isDark ? 'Ganti ke Mode Biru Cobalt' : 'Ganti ke Dark Mode (Hitam-Biru)'}
              className="w-9 h-9 text-white shrink-0"
            >
              <span
                ref={iconSpanRef}
                className="relative inline-flex items-center justify-center w-4 h-4 shrink-0"
              >
                {isDark ? (
                  <SunIcon className="w-4 h-4 text-amber-300" />
                ) : (
                  <MoonIcon className="w-4 h-4 text-sky-200" />
                )}
              </span>
            </LiquidGlassButton>

            {/* Mobile Hamburger — Clear Icon Liquid Glass */}
            <LiquidGlassButton
              type="button"
              interactive
              material="clear"
              appearance="dark"
              refraction={10}
              size="icon"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
              }
              aria-expanded={mobileOpen}
              className="lg:hidden w-9 h-9 text-white shrink-0"
            >
              {mobileOpen ? (
                <CloseIcon className="w-4 h-4" />
              ) : (
                <MenuIcon className="w-4 h-4" />
              )}
            </LiquidGlassButton>
          </div>

          {/* Bottom Scroll Progress Laser Line */}
          <div
            className="pointer-events-none absolute bottom-0 left-7 right-7 h-[2px] bg-white/10 overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <div
              className="h-full bg-gradient-to-r from-sky-300 via-pink-400 to-amber-300 transition-[width] duration-150 ease-out"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </LiquidGlass>

        {/* ================= MOBILE LIQUID GLASS DRAWER ================= */}
        {mobileOpen && (
          <LiquidGlass
            material="regular"
            appearance="dark"
            refraction={16}
            bezel={24}
            fallbackBlur={18}
            className="pointer-events-auto lg:hidden mt-3 p-4 rounded-3xl flex flex-col gap-2 animate-slide-up shadow-[0_24px_60px_rgba(2,8,34,0.75)]"
          >
            <nav id="mobile-nav-menu" aria-label="Navigasi Mobile" className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-2 pb-2.5 mb-1 border-b border-white/15">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono text-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>AVAILABLE FOR PROJECT</span>
                </div>
                <span className="text-[11px] font-mono text-blue-100/80">
                  {Math.round(scrollProgress)}% DIBACA
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {navItems.map((item) => {
                  const isCurrent = activeId === item.id;
                  const Icon = item.Icon;
                  return (
                    <LiquidGlassButton
                      key={item.id}
                      asChild
                      interactive
                      material="clear"
                      appearance="dark"
                      tint={isCurrent ? '#2563eb' : undefined}
                      refraction={10}
                      size="sm"
                      className="w-full justify-between px-4 min-h-[44px] rounded-2xl text-sm font-semibold text-white"
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        aria-current={isCurrent ? 'page' : undefined}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{item.label}</span>
                        </span>
                        <span className="text-[10px] font-mono opacity-70">
                          {item.code}
                        </span>
                      </a>
                    </LiquidGlassButton>
                  );
                })}
              </div>

              <div className="mt-2 pt-2.5 border-t border-white/15 flex items-center justify-between gap-2">
                <LiquidGlassButton
                  asChild
                  interactive
                  material="clear"
                  appearance="dark"
                  tint="#ec4899"
                  refraction={10}
                  size="sm"
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-display font-bold text-white"
                >
                  <a
                    href="#kontak"
                    onClick={(e) => handleNavClick(e, '#kontak')}
                  >
                    <MailIcon className="w-3.5 h-3.5" />
                    <span>Ayo Kolaborasi</span>
                  </a>
                </LiquidGlassButton>
              </div>
            </nav>
          </LiquidGlass>
        )}
      </div>
    </header>
  );
}
