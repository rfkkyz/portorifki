import React, { useState, useRef, useEffect } from 'react';
import Timeline from './Timeline';

const DESK_BASE_WIDTH = 960;

export default function About({ profile, timeline, activities }) {
  const [pressedKey, setPressedKey] = useState(null);
  const deskWrapperRef = useRef(null);
  const deskInnerRef = useRef(null);
  const [deskScale, setDeskScale] = useState(1);
  const [deskHeight, setDeskHeight] = useState(null);

  useEffect(() => {
    const wrapper = deskWrapperRef.current;
    const inner = deskInnerRef.current;
    if (!wrapper || !inner) return;

    const updateScale = () => {
      const availableWidth = wrapper.clientWidth;
      if (!availableWidth) return;
      const nextScale = Math.min(1, availableWidth / DESK_BASE_WIDTH);
      setDeskScale(nextScale);
      const naturalHeight = inner.offsetHeight;
      if (naturalHeight) {
        setDeskHeight(Math.ceil(naturalHeight * nextScale));
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(wrapper);
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);

  if (!profile) return null;

  const fullName = profile.fullName || profile.name || 'Rifki Rangga Saputra';
  const roleLabel = profile.roleLabel || profile.label || 'Frontend Dev · Graphic Design';
  const headline =
    profile.headline ||
    'Mahasiswa D-III Manajemen Informatika yang berfokus pada pengembangan frontend dan desain grafis.';
  const email = profile.contacts?.email || profile.email || 'rifkiranggasaputraa@gmail.com';
  const githubRaw = profile.contacts?.githubUrl || profile.github || 'github.com/rfkkyz';
  const githubDisplay = githubRaw.replace(/^https?:\/\//, '');
  const githubHref = githubRaw.startsWith('http') ? githubRaw : `https://${githubRaw}`;
  const whatsappDisplay =
    profile.contacts?.whatsappDisplay || profile.whatsappDisplay || '0858-3230-3702';
  const whatsappUrl =
    profile.contacts?.whatsappUrl || profile.whatsappUrl || 'https://wa.me/6285832303702';
  const linkedinUrl = profile.contacts?.linkedinUrl || profile.linkedinUrl || '#kontak';

  const paragraphs = profile.bioParagraphs || [
    'Saya memiliki minat pada Frontend Development, pengembangan aplikasi, dan desain grafis, dengan pengalaman merancang desain visual, mengikuti kompetisi desain poster dan infografis, serta mengembangkan aplikasi web.',
    'Dalam berkarya, saya terampil memakai Canva untuk perancangan visual, serta React.js, Tailwind CSS, Node.js, dan MySQL untuk pengembangan aplikasi web. Saya juga memiliki kemampuan analisis, kreativitas, pemecahan masalah, dan terbiasa bekerja dalam tim.',
  ];

  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="tentang" className="py-12 md:py-20 relative">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* ====================================================================
            100% CODED & ANIMATED BLUEPRINT CUTTING-MAT DESIGNER DESK
            Proportional desktop-identical scaler so mobile preserves exact
            desktop 2D layout & element placement without vertical stacking.
           ==================================================================== */}
        <div
          ref={deskWrapperRef}
          className="w-full max-w-[960px] mx-auto relative overflow-hidden shadow-[0_24px_64px_rgba(2,7,42,0.82)] lg:shadow-[0_35px_95px_rgba(2,7,42,0.85)]"
          style={{
            height: deskHeight ? `${deskHeight}px` : undefined,
            borderRadius: `${Math.round(40 * deskScale)}px`,
          }}
        >
          <div
            ref={deskInnerRef}
            style={{
              width: `${DESK_BASE_WIDTH}px`,
              transform: `scale(${deskScale})`,
              transformOrigin: 'top left',
            }}
          >
            <div className="cutting-mat-surface rounded-[2.5rem] border-2 border-white/40 relative overflow-hidden p-12">
              {/* Top Millimeter Ruler Ticks */}
              <div className="ruler-ticks-top absolute top-0 inset-x-0 h-5 opacity-80 pointer-events-none" />
              {/* Left Millimeter Ruler Ticks */}
              <div className="ruler-ticks-side absolute top-0 bottom-0 left-0 w-4 opacity-75 pointer-events-none" />
              {/* Right Millimeter Ruler Ticks */}
              <div className="ruler-ticks-side absolute top-0 bottom-0 right-0 w-4 opacity-75 pointer-events-none" />
              {/* Inner Blueprint Double Border Line */}
              <div className="absolute inset-5 border border-white/35 pointer-events-none" />

              {/* Top Curved White Earphone Cords (behind folder & bio sheet) */}
              <svg
                className="block absolute -top-2 left-[48%] w-48 h-48 pointer-events-none opacity-85 z-0"
                viewBox="0 0 200 200"
                fill="none"
              >
                <path
                  d="M40 0 C72 48 84 95 82 145"
                  stroke="rgba(241,245,249,0.85)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M88 0 C108 45 106 95 96 145"
                  stroke="rgba(226,232,240,0.75)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>

              {/* ====================================================================
                  TOP & MIDDLE STAGE:
                  LEFT: Swinging Lanyard ID Card (+8.5deg) + Tilted iPhone (-16.5deg)
                  RIGHT: Manila Folder ("PORTOFOLIO.") + Outsticking White Bio Sheet
                         + Vertical "-90deg" RESUME Tag + Overlapping QR Sticky Note
                 ==================================================================== */}
              <div className="relative z-10 grid grid-cols-12 gap-4 items-start pt-2">
                {/* LEFT COLUMN (Cols 1-5): ID Card + Tilted Smartphone */}
                <div className="col-span-5 flex flex-col items-start relative">
                  {/* 1. ANIMATED SWINGING LANYARD ID CARD (Tilted +8.5deg like reference) */}
                  <div className="relative pt-6 ml-4 z-20">
                    <div
                      data-silk-anchor
                      className="desk-id-card animate-lanyard-swing group relative w-[242px] rounded-[7px] bg-gradient-to-b from-[#edf1f7] via-[#e2e7f0] to-[#d5dce6] p-3.5 pt-3 pb-3.5 shadow-[-12px_22px_38px_rgba(4,10,46,0.65)] border border-white/90 hover:scale-[1.03] transition-transform duration-300"
                    >
                  {/* Metallic Silver Lobster Clasp & Strap extending up-right off top edge */}
                  <div className="absolute -top-14 left-[52%] -translate-x-1/2 pointer-events-none z-30">
                    <svg width="84" height="68" viewBox="0 0 84 68" fill="none">
                      {/* Dark Metallic Lanyard Strap going up-right */}
                      <path
                        d="M54 -8 L32 24 L48 31 L74 -4 Z"
                        fill="url(#strapMetal)"
                      />
                      {/* Silver Swivel Clasp Ring */}
                      <rect
                        x="27"
                        y="22"
                        width="19"
                        height="13"
                        rx="3"
                        transform="rotate(28 27 22)"
                        fill="url(#claspSilver)"
                        stroke="#334155"
                        strokeWidth="1.2"
                      />
                      {/* Metal Hook into Card Slot */}
                      <path
                        d="M28 35 L18 52 C16 56 23 59 26 54 L35 38"
                        stroke="url(#claspSilver)"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="strapMetal" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#1e293b" />
                          <stop offset="50%" stopColor="#475569" />
                          <stop offset="100%" stopColor="#0f172a" />
                        </linearGradient>
                        <linearGradient id="claspSilver" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#ffffff" />
                          <stop offset="45%" stopColor="#cbd5e1" />
                          <stop offset="100%" stopColor="#475569" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>

                  {/* Card Slot Punch Hole (Blue Cutting-Mat showing through) */}
                  <div className="desk-id-slot w-14 h-3.5 mx-auto mb-3 rounded-full bg-[#1e499c] shadow-[inset_0_2px_5px_rgba(0,0,0,0.65)] border border-slate-300/80" />

                  {/* Role Title on ID Card */}
                  <p className="text-center font-sans font-extrabold text-[9.5px] tracking-[0.06em] uppercase text-[#2b62b8] mb-2">
                    FRONTEND DEV • GRAPHIC DESIGN
                  </p>

                  {/* Real Portrait Photo Frame on ID Card */}
                  <div className="relative w-full aspect-[4/4.7] bg-white overflow-hidden shadow-inner border border-slate-300">
                    <img
                      src="/images/id-card-rifki.jpg"
                      alt="Rifki Rangga Saputra — ID Card"
                      className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Black & White Smiley Sticker overlapping left edge of photo */}
                  <div className="desk-smiley absolute -left-2 bottom-9 z-30 w-12 h-12 rounded-full bg-[#181a1f] border-[2.5px] border-white shadow-[0_8px_18px_rgba(0,0,0,0.45)] flex items-center justify-center transform -rotate-12 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">
                    <svg viewBox="0 0 36 36" className="w-9 h-9">
                      <circle cx="18" cy="18" r="15.5" fill="none" stroke="white" strokeWidth="1.8" />
                      <ellipse cx="13" cy="13.5" rx="2" ry="3.2" fill="white" />
                      <ellipse cx="23" cy="13.5" rx="2" ry="3.2" fill="white" />
                      <path
                        d="M10 20.5 C12.5 27 23.5 27 26 20.5"
                        fill="none"
                        stroke="white"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  {/* Bottom ID Card Text */}
                  <p className="text-center font-sans font-extrabold text-[10.5px] tracking-[0.08em] uppercase text-[#2b62b8] mt-2.5">
                    RIFKI IS HERE!
                  </p>
                </div>
              </div>

              {/* 2. TILTED SMARTPHONE MOCKUP (-16.5deg, Middle-Left, below ID Card) */}
              <div className="relative mt-8 -ml-6 z-20">
                <div
                  data-silk-anchor
                  className="animate-phone-float group w-[266px] rounded-[2.5rem] p-2.5 bg-gradient-to-b from-[#2a2e37] via-[#12151c] to-[#050608] border-[2.5px] border-[#3f4654] shadow-[-18px_28px_52px_rgba(2,6,32,0.8)] hover:scale-[1.02] transition-transform duration-300"
                >
                  {/* Inner OLED Screen */}
                  <div className="rounded-[2rem] bg-[#0b0d12] text-white p-3.5 pb-2.5 overflow-hidden relative border border-white/10">
                    {/* Top Status Bar (Time + Notch + Signal/Wifi/Battery) */}
                    <div className="flex items-center justify-between text-[8.5px] font-bold text-white/90 mb-2 px-1">
                      <span>02.01</span>
                      <div className="w-16 h-3.5 bg-black rounded-full border border-white/10 flex items-center justify-end px-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-900 border border-blue-400/40" />
                      </div>
                      <div className="flex items-center gap-1">
                        <span>▂▄▆</span>
                        <span className="px-1 py-0.2 rounded bg-rose-600 text-[7px] font-black">
                          80
                        </span>
                      </div>
                    </div>

                    {/* Instagram Handle Header Row */}
                    <div className="flex items-center justify-between mb-2.5 px-0.5">
                      <div className="flex items-center gap-1">
                        <span className="font-sans font-extrabold text-[11px] tracking-tight text-white">
                          77.rfky
                        </span>
                        <span className="text-[9px] text-white/70">⌄</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white font-black text-[8px] leading-none">
                          9+
                        </span>
                        <span className="text-white/80 text-xs leading-none">☰</span>
                      </div>
                    </div>

                    {/* Profile Avatar + 3 Stats Columns */}
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-blue-500 p-[2px] shrink-0">
                        <div className="w-full h-full rounded-full bg-[#111622] flex items-center justify-center font-serif italic font-black text-[11px] text-sky-300">
                          RRS
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-sans font-bold text-[9.5px] text-white flex items-center gap-1 mb-1">
                          {fullName}
                          <span className="inline-flex items-center justify-center w-3 h-3 rounded-full bg-sky-500 text-[7px] text-white">
                            ✓
                          </span>
                        </p>
                        <div className="grid grid-cols-3 gap-1 text-center">
                          <div>
                            <div className="text-[9.5px] font-extrabold text-white leading-none">
                              3,78
                            </div>
                            <div className="text-[7px] text-white/60">IPS sem 4</div>
                          </div>
                          <div>
                            <div className="text-[9.5px] font-extrabold text-white leading-none">
                              7
                            </div>
                            <div className="text-[7px] text-white/60">proker</div>
                          </div>
                          <div>
                            <div className="text-[9.5px] font-extrabold text-white leading-none">
                              7
                            </div>
                            <div className="text-[7px] text-white/60">divisi</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bio Details */}
                    <div className="text-[8px] leading-[1.35] space-y-0.5 mb-2 px-0.5">
                      <p className="text-slate-400 font-medium">{roleLabel}</p>
                      <p className="text-white/90">🎨 Figma, Canva &amp; Social Media Branding</p>
                      <p className="text-white/90">⚡ React.js, Tailwind CSS, Node.js, MySQL</p>
                      <p className="text-white/90">📍 Bandar Lampung · Polinela (D-III MI)</p>
                      <a
                        href={githubHref}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sky-400 font-semibold block truncate hover:underline"
                      >
                        🔗 {githubDisplay}
                      </a>
                    </div>

                    {/* Dasbor Profesional Pill */}
                    <div className="rounded-lg bg-[#1c1f26] px-2.5 py-1.5 mb-1.5 border border-white/5">
                      <div className="text-[8px] font-bold text-white leading-tight">
                        Dasbor profesional
                      </div>
                      <div className="text-[6.8px] text-white/55">
                        4 peran organisasi &amp; kepanitiaan aktif di Polinela.
                      </div>
                    </div>

                    {/* Edit Profil / Bagikan Profil Buttons */}
                    <div className="grid grid-cols-2 gap-1.5 mb-2.5">
                      <button
                        type="button"
                        onClick={() => scrollToSection('#proyek')}
                        className="py-1 rounded-md bg-[#1c1f26] hover:bg-[#272b35] text-white font-bold text-[8px] transition-colors cursor-pointer"
                      >
                        Lihat Proyek
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToSection('#kontak')}
                        className="py-1 rounded-md bg-[#1c1f26] hover:bg-[#272b35] text-white font-bold text-[8px] transition-colors cursor-pointer"
                      >
                        Hubungi Saya
                      </button>
                    </div>

                    {/* 5 Story Highlights Circles */}
                    <div className="grid grid-cols-5 gap-1 mb-2.5 text-center">
                      {[
                        { lbl: 'Baru', icon: '+' },
                        { lbl: 'Grafis', icon: '✦' },
                        { lbl: 'React', icon: '⚛' },
                        { lbl: 'HIMA', icon: '★' },
                        { lbl: 'Desain', icon: '◈' },
                      ].map((h) => (
                        <button
                          key={h.lbl}
                          type="button"
                          onClick={() => scrollToSection('#proyek')}
                          className="flex flex-col items-center gap-0.5 group/hl cursor-pointer"
                        >
                          <span className="w-8 h-8 rounded-full border border-white/25 bg-[#151821] flex items-center justify-center text-[9px] font-bold text-white group-hover/hl:border-sky-400 transition-colors">
                            {h.icon}
                          </span>
                          <span className="text-[6.8px] text-white/75 truncate w-full">
                            {h.lbl}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* 3-Column Feed Thumbnails */}
                    <div className="grid grid-cols-3 gap-1 pt-1.5 border-t border-white/10">
                      {[
                        {
                          title: 'MINI SOCCER',
                          sub: 'Web Reservasi',
                          bg: 'from-blue-600 via-indigo-700 to-slate-900',
                        },
                        {
                          title: 'PORTOFOLIO',
                          sub: 'React + MySQL',
                          bg: 'from-pink-600 via-rose-700 to-indigo-950',
                        },
                        {
                          title: 'HIMA DESIGN',
                          sub: 'Branding Visual',
                          bg: 'from-sky-500 via-blue-700 to-slate-950',
                        },
                      ].map((item) => (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => scrollToSection('#proyek')}
                          className={`aspect-[3/4.2] rounded-sm bg-gradient-to-b ${item.bg} p-1.5 flex flex-col justify-end text-left hover:opacity-90 transition-opacity cursor-pointer relative overflow-hidden`}
                        >
                          <span className="w-5 h-5 rounded-full bg-white/15 mb-auto" />
                          <span className="text-[6.5px] font-black uppercase text-white leading-tight block">
                            {item.title}
                          </span>
                          <span className="text-[5.5px] text-white/75 leading-tight block">
                            {item.sub}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Bottom Instagram Nav Bar Icons */}
                    <div className="flex items-center justify-around text-[9px] text-white/70 pt-2 mt-1 border-t border-white/10">
                      <span>⌂</span>
                      <span>⊞</span>
                      <span>▷</span>
                      <span>⌕</span>
                      <span className="w-3 h-3 rounded-full bg-gradient-to-tr from-blue-500 to-pink-500 inline-block" />
                    </div>
                    <div className="w-16 h-1 bg-white/40 rounded-full mx-auto mt-1.5" />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN (Cols 6-12): MANILA FOLDER ("PORTOFOLIO.") + OUTSTICKING BIO SHEET + VERTICAL RESUME TAG + QR STICKY NOTE */}
            <div className="col-span-7 relative pt-10">
              {/* FOLDER TOP-LEFT TRAPEZOIDAL TAB ("PORTOFOLIO.") */}
              <div className="inline-block relative z-10 ml-10 -mb-3 transform -rotate-3">
                <div className="bg-gradient-to-b from-[#d8b78e] to-[#c29b6c] p-2.5 pb-4 rounded-t-[1.75rem] border-t-2 border-x-2 border-[#e7cba8] shadow-md">
                  <div className="bg-[#5a8b8e] px-7 py-2.5 rounded-2xl border border-white/30 shadow-inner">
                    <span className="block font-sans font-black text-white text-2xl leading-[0.95] tracking-tight">
                      PORTO
                      <br />
                      FOLIO.
                    </span>
                  </div>
                </div>
              </div>

              {/* BROWN MANILA FOLDER BOARD */}
              <div className="desk-folder-board rounded-[1.75rem] p-8 pb-10 relative transform -rotate-2 -mr-8">
                {/* 1. WHITE TEXTURED BIO PAPER SHEET (Sticks out to the LEFT over the folder edge!) */}
                <div
                  data-silk-anchor
                  className="desk-paper-glass rounded-[3px] p-8 pb-12 relative z-20 transform rotate-2 -ml-16 shadow-[-12px_20px_38px_rgba(5,12,48,0.45)] border border-white"
                >
                  {/* Top Row: "Halo, saya" & "© rfkkyz 2026" */}
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="desk-paper-muted font-sans font-bold text-sm text-[#9aa3b2]">
                      Halo, saya
                    </span>
                    <span className="desk-paper-muted font-sans font-semibold text-xs text-[#9aa3b2]">
                      © rfkkyz 2026
                    </span>
                  </div>

                  {/* Name & Role Row above crisp horizontal line */}
                  <div className="desk-paper-divider flex flex-row items-baseline justify-between gap-3 pb-2.5 mb-3.5 border-b border-[#8d95a2]">
                    <h2 className="font-sans font-extrabold text-[26px] text-[#1a1e26] tracking-tight leading-tight whitespace-nowrap">
                      {fullName}
                    </h2>
                    <span className="font-sans font-bold text-[11.5px] text-[#22262e] shrink-0">
                      {roleLabel}
                    </span>
                  </div>

                  {/* Bold Headline Sentence */}
                  <p className="font-sans font-extrabold text-[#1a1e26] text-[13.5px] mb-3 leading-snug">
                    {headline}
                  </p>

                  {/* Bio Paragraphs */}
                  <div className="space-y-2.5 text-[#252932] text-[12.8px] leading-[1.6] font-semibold">
                    {paragraphs.map((p, index) => (
                      <p key={index}>{p}</p>
                    ))}
                  </div>
                </div>

                {/* 2. BOTTOM OF FOLDER:
                    LEFT: Tall Vertical Cream Ribbon Tag ("RESUME 2024 - 2026" rotated -90deg)
                    RIGHT: Push-Pinned Square Sticky Note ("SCAN IT") overlapping bottom-right of Bio Paper */}
                <div className="relative z-30 grid grid-cols-12 gap-6 items-start">
                  {/* LEFT: Vertical Paper-Clipped Resume Tag (Tucked right under the Bio Paper!) */}
                  <div className="col-span-5 flex justify-start pl-6 -mt-2">
                    <a
                      href={profile.cvUrl || '/cv.pdf'}
                      download="CV-Rifki-Rangga-Saputra.pdf"
                      data-silk-anchor
                      title="Klik untuk mengunduh CV Rifki Rangga Saputra"
                      className="group relative w-[116px] h-[222px] rounded-b-xl rounded-t-sm bg-gradient-to-b from-[#e5dac9] via-[#d9cdb9] to-[#cbbda8] shadow-[-8px_18px_30px_rgba(15,23,42,0.38)] border border-white/60 transform -rotate-3 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center cursor-pointer"
                    >
                      {/* Realistic Metallic Horizontal Paperclip at Top */}
                      <svg
                        className="w-24 h-8 absolute -top-2.5 left-1.5 drop-shadow"
                        viewBox="0 0 100 34"
                        fill="none"
                      >
                        <path
                          d="M84 7 H18 C8 7 8 25 18 25 H78 C86 25 86 13 78 13 H26 C20 13 20 20 26 20 H70"
                          stroke="#78716c"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                        />
                      </svg>

                      {/* Vertical Rotated Text (-90deg) matching "RESUME 2024 - NOW" in reference */}
                      <div className="transform -rotate-90 whitespace-nowrap text-center select-none mt-3">
                        <span className="block font-sans font-extrabold text-[10.5px] tracking-[0.22em] uppercase text-[#c25643]">
                          RESUME
                        </span>
                        <span className="block font-sans font-black text-[19px] tracking-tight text-[#bd4b38] leading-tight my-0.5">
                          2024 - 2026
                        </span>
                        <span className="block font-sans font-semibold text-[8px] tracking-[0.1em] uppercase text-[#7d766c]">
                          D-III MI POLINELA • IPS 3,78
                        </span>
                      </div>
                    </a>
                  </div>

                  {/* RIGHT: Push-Pinned Layered Sticky Note ("SCAN IT" -> IG @77.rfky) */}
                  <div className="col-span-7 flex justify-end pr-4 -mt-3">
                    <a
                      href="https://www.instagram.com/77.rfky"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-silk-anchor
                      title="Scan atau klik untuk membuka Instagram @77.rfky"
                      className="group relative w-[220px] desk-paper-glass rounded-md p-4 pt-6 shadow-[-12px_24px_42px_rgba(8,18,60,0.45)] border border-white transform rotate-1 hover:rotate-0 hover:scale-[1.03] transition-all duration-300 text-center cursor-pointer block"
                    >
                      {/* Stacked sticky note backing sheets */}
                      <div className="desk-sticky-back absolute inset-0 bg-[#e2e7ef] rounded-md rotate-3 -z-10 shadow-md border border-slate-300/80" />
                      <div className="desk-sticky-back absolute inset-0 bg-[#d5dce6] rounded-md -rotate-3 -z-20 shadow-md border border-slate-300/70" />

                      {/* Realistic Angled 3D Blue Push-Pin SVG at Top Center */}
                      <div className="absolute -top-5 left-[47%] z-30 pointer-events-none">
                        <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
                          {/* Pin Drop Shadow on Paper */}
                          <ellipse
                            cx="14"
                            cy="30"
                            rx="7"
                            ry="3.5"
                            transform="rotate(-15 14 30)"
                            fill="rgba(15,23,42,0.32)"
                          />
                          {/* Metal Needle */}
                          <path d="M18 22 L14 30" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
                          {/* Lower Blue Plastic Collar */}
                          <ellipse
                            cx="19"
                            cy="21"
                            rx="7.5"
                            ry="5"
                            transform="rotate(25 19 21)"
                            fill="url(#pinBase)"
                          />
                          {/* Pin Cylindrical Neck */}
                          <path d="M17 17 L22 10 L28 14 L22 21 Z" fill="#1d4ed8" />
                          {/* Top Blue Plastic Cap */}
                          <ellipse
                            cx="26"
                            cy="10"
                            rx="6.5"
                            ry="4.2"
                            transform="rotate(28 26 10)"
                            fill="url(#pinHead)"
                          />
                          <defs>
                            <linearGradient id="pinBase" x1="0" y1="0" x2="1" y2="1">
                              <stop offset="0%" stopColor="#60a5fa" />
                              <stop offset="50%" stopColor="#2563eb" />
                              <stop offset="100%" stopColor="#1e3a8a" />
                            </linearGradient>
                            <linearGradient id="pinHead" x1="0" y1="0" x2="1" y2="1">
                              <stop offset="0%" stopColor="#93c5fd" />
                              <stop offset="40%" stopColor="#3b82f6" />
                              <stop offset="100%" stopColor="#1d4ed8" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>

                      <span className="block font-sans font-bold text-[11px] tracking-[0.12em] uppercase text-[#333945] mb-2">
                        SCAN IT
                      </span>

                      {/* Real Scannable Cobalt Blue QR Code for Instagram @77.rfky */}
                      <div className="relative w-36 h-36 mx-auto bg-white p-1.5 rounded shadow-inner overflow-hidden border border-slate-200">
                        {/* Animated Scanning Laser Bar */}
                        <div className="animate-qr-laser absolute inset-x-1 h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent shadow-[0_0_8px_#38bdf8] pointer-events-none z-10" />
                        <img
                          src="/images/qr-ig-77rfky.svg"
                          alt="QR Code Instagram @77.rfky"
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <span className="block font-sans font-bold text-[9.5px] tracking-[0.08em] uppercase text-[#1d4ed8] mt-2.5">
                        INSTAGRAM • @77.rfky
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ====================================================================
              LOWER-MIDDLE STAGE:
              LEFT: Diagonal 3D Wireless Mouse (-52deg, bleeding off left edge)
              CENTER: Tilted Torn-Paper "THE SOFTWARES" (+8deg) + Overlapping 3D Icon Cluster
              RIGHT: Large 3D White Studio Headphones (bleeding off right edge)
             ==================================================================== */}
          <div className="relative z-20 mt-8 grid grid-cols-12 gap-6 items-center">
            {/* LEFT PROP: Diagonal 3D Ergonomic Wireless Mouse (-52deg, bleeding off left edge) */}
            <div className="flex col-span-3 justify-start -ml-14">
              <div className="transform -rotate-[52deg] hover:-rotate-[44deg] hover:scale-105 transition-all duration-500 drop-shadow-[-16px_22px_28px_rgba(3,9,40,0.75)] cursor-pointer">
                <svg width="155" height="210" viewBox="0 0 155 210" fill="none">
                  {/* Ergonomic Thumb Wing & Main Chassis */}
                  <path
                    d="M32 38 C32 14 60 6 84 6 C112 6 136 20 138 56 L142 146 C143 182 115 202 82 202 C46 202 14 178 16 142 C18 112 32 76 32 38 Z"
                    fill="url(#mouse3D)"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  {/* Left Side Ergonomic Contour Groove */}
                  <path
                    d="M32 58 C36 96 28 132 22 162"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    fill="none"
                  />
                  {/* Button Split Seam */}
                  <line x1="84" y1="8" x2="84" y2="88" stroke="#64748b" strokeWidth="1.8" />
                  <path
                    d="M33 82 Q84 96 138 82"
                    stroke="#94a3b8"
                    strokeWidth="1.8"
                    fill="none"
                  />
                  {/* Dark Sculpted Scroll Wheel */}
                  <rect
                    x="75"
                    y="28"
                    width="18"
                    height="38"
                    rx="9"
                    fill="#1e2229"
                    stroke="#cbd5e1"
                    strokeWidth="1.8"
                  />
                  {/* DPI Switch Pill */}
                  <rect
                    x="79"
                    y="72"
                    width="10"
                    height="14"
                    rx="3"
                    fill="#cbd5e1"
                    stroke="#64748b"
                    strokeWidth="1.2"
                  />
                  <defs>
                    <linearGradient id="mouse3D" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="48%" stopColor="#e2e8f0" />
                      <stop offset="85%" stopColor="#cbd5e1" />
                      <stop offset="100%" stopColor="#94a3b8" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* CENTER: Tilted Torn-Paper "THE SOFTWARES" (+8deg) + Overlapping Staggered 3D App Icons */}
            <div className="col-span-6 flex flex-col items-center">
              {/* Jagged Torn Paper Strip Label (+8deg tilt like reference) */}
              <div
                data-silk-anchor
                className="relative mb-5 transform rotate-[8deg] hover:rotate-[4deg] transition-transform duration-300"
              >
                <div
                  className="desk-torn-label bg-gradient-to-b from-[#f8fafc] via-[#e9eef5] to-[#d5dce6] px-8 py-2.5 shadow-[-8px_16px_26px_rgba(3,10,45,0.55)]"
                  style={{
                    clipPath:
                      'polygon(3% 12%, 14% 3%, 28% 10%, 46% 2%, 65% 9%, 84% 3%, 98% 10%, 100% 38%, 97% 68%, 99% 92%, 86% 98%, 68% 92%, 49% 99%, 29% 91%, 11% 97%, 1% 88%, 3% 54%)',
                  }}
                >
                  <span className="font-sans font-black text-xl tracking-[0.06em] uppercase text-[#2456b8]">
                    THE SOFTWARES
                  </span>
                </div>
              </div>

              {/* Tightly Clustered & Overlapping Staggered 3D App Squircle Icons (persis formasi referensi) */}
              <div className="relative flex items-center justify-center py-2 px-3">
                {/* Left Stacked Column: 2 smaller tilted squares (React & JS) */}
                <div className="flex flex-col gap-1.5 -mr-2.5 z-10">
                  {/* Top-left square: React (Dark Navy + Cyan, like Ps tile position) */}
                  <div
                    title="React.js"
                    className="w-12 h-12 rounded-xl bg-[#001e36] border border-[#31a8ff]/40 shadow-[-6px_12px_22px_rgba(0,0,0,0.55)] transform -rotate-12 hover:rotate-0 hover:scale-110 hover:z-40 transition-all duration-300 flex items-center justify-center cursor-pointer"
                  >
                    <span className="font-sans font-black text-[#31a8ff] text-lg tracking-tight">
                      Re
                    </span>
                  </div>
                  {/* Bottom-left square: JavaScript (Dark Espresso + Orange-Gold, like Ai tile position) */}
                  <div
                    title="JavaScript (ES6+)"
                    className="w-12 h-12 rounded-xl bg-[#331800] border border-[#ff9a00]/40 shadow-[-6px_12px_22px_rgba(0,0,0,0.55)] transform -rotate-[18deg] hover:rotate-0 hover:scale-110 hover:z-40 transition-all duration-300 flex items-center justify-center cursor-pointer"
                  >
                    <span className="font-sans font-black text-[#ff9a00] text-lg tracking-tight">
                      JS
                    </span>
                  </div>
                </div>

                {/* Center-Left Large Hero Tile: Neon Lime Square (Tailwind / UI Design) */}
                <div
                  title="Tailwind CSS & UI Design"
                  className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#a3e635] to-[#65a30d] border border-lime-200/70 shadow-[-8px_18px_30px_rgba(0,0,0,0.55)] transform -rotate-6 hover:rotate-0 hover:scale-110 hover:z-40 transition-all duration-300 flex items-center justify-center z-20 -mr-1.5 cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-12 h-12 fill-[#14171f]">
                    <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
                  </svg>
                </div>

                {/* Center Large Hero Tile: Canva Gradient Square */}
                <div
                  title="Canva Visual & Social Media Branding"
                  className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00c4cc] via-[#4865ff] to-[#7d2ae8] border border-white/40 shadow-[-8px_18px_30px_rgba(0,0,0,0.55)] transform rotate-1 hover:rotate-0 hover:scale-110 hover:z-40 transition-all duration-300 flex items-center justify-center z-20 -mr-1.5 cursor-pointer"
                >
                  <span className="font-serif italic font-black text-white text-xl tracking-tight drop-shadow">
                    Canva
                  </span>
                </div>

                {/* Center-Right Tile: Figma Dark Square */}
                <div
                  title="Figma Graphic Design"
                  className="w-14 h-14 rounded-2xl bg-[#1e1e24] border border-white/20 shadow-[-6px_14px_24px_rgba(0,0,0,0.55)] transform rotate-3 hover:rotate-0 hover:scale-110 hover:z-40 transition-all duration-300 flex items-center justify-center z-20 -mr-1.5 cursor-pointer"
                >
                  <svg viewBox="0 0 38 57" className="w-7 h-7">
                    <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
                    <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
                    <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
                    <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
                    <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
                  </svg>
                </div>

                {/* Far-Right Tile: White Square (Node.js & MySQL) */}
                <div
                  title="Node.js, Express & MySQL"
                  className="w-12 h-12 rounded-xl bg-gradient-to-b from-white to-slate-200 border border-white shadow-[-6px_14px_24px_rgba(0,0,0,0.5)] transform -rotate-3 hover:rotate-0 hover:scale-110 hover:z-40 transition-all duration-300 flex items-center justify-center z-10 cursor-pointer"
                >
                  <span className="font-mono font-black text-slate-900 text-sm tracking-tighter">
                    SQL
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT PROP: Large 3D White Studio Headphones (bleeding off right edge) */}
            <div className="flex col-span-3 justify-end -mr-16 -mt-12">
              <div className="transform rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-500 drop-shadow-[-18px_26px_34px_rgba(3,9,40,0.8)] cursor-pointer">
                <svg width="185" height="250" viewBox="0 0 185 250" fill="none">
                  {/* Outer Black Headband Frame Wire */}
                  <path
                    d="M175 18 C92 42 46 105 56 175"
                    stroke="#1e2229"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  {/* White Molded Headband Arch */}
                  <path
                    d="M168 38 C98 58 60 112 66 176"
                    stroke="url(#hpWhite)"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  {/* Dark Foam Ear Cushion (Inner Right) */}
                  <ellipse
                    cx="118"
                    cy="178"
                    rx="38"
                    ry="54"
                    transform="rotate(-22 118 178)"
                    fill="#22262e"
                  />
                  {/* Sculpted White Outer Earcup Shell */}
                  <ellipse
                    cx="94"
                    cy="185"
                    rx="42"
                    ry="58"
                    transform="rotate(-22 94 185)"
                    fill="url(#hpWhite)"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  {/* Earcup Hinge Accent */}
                  <rect
                    x="52"
                    y="128"
                    width="18"
                    height="36"
                    rx="8"
                    transform="rotate(-12 52 128)"
                    fill="#e2e8f0"
                    stroke="#cbd5e1"
                    strokeWidth="1.5"
                  />
                  <defs>
                    <linearGradient id="hpWhite" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="55%" stopColor="#e2e8f0" />
                      <stop offset="100%" stopColor="#94a3b8" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>

          {/* ====================================================================
              BOTTOM STAGE:
              LEFT: Torn Spiral-Notebook "Contact*" Sheet with Ragged Left Teeth & Paperclip
              RIGHT: Angled 3D Mechanical Keyboard (CTRL/SHIFT/CAPS/TAB left + Coral ESC top-right)
             ==================================================================== */}
          <div className="relative z-20 mt-12 grid grid-cols-12 gap-8 items-end">
            {/* BOTTOM-LEFT: Torn Spiral-Notebook "Contact*" Sheet */}
            <div className="col-span-6 relative -ml-4">
              <div className="relative flex items-stretch drop-shadow-[-10px_22px_36px_rgba(3,8,45,0.75)]">
                {/* Authentic Ragged Spiral-Notebook Torn Left Teeth SVG */}
                <div className="w-8 shrink-0 overflow-hidden select-none pointer-events-none">
                  <svg
                    viewBox="0 0 32 220"
                    preserveAspectRatio="none"
                    className="desk-notebook-teeth w-full h-full fill-[#e6ebf1]"
                  >
                    <path d="M32,0 L8,0 L8,10 L22,10 L22,22 L6,22 L6,32 L22,32 L22,44 L5,44 L5,54 L22,54 L22,66 L7,66 L7,76 L22,76 L22,88 L4,88 L4,98 L22,98 L22,110 L6,110 L6,120 L22,120 L22,132 L5,132 L5,142 L22,142 L22,154 L7,154 L7,164 L22,164 L22,176 L5,176 L5,186 L22,186 L22,198 L8,198 L8,208 L22,208 L22,220 L32,220 Z" />
                  </svg>
                </div>

                {/* Main Ruled Notebook Paper Body */}
                <div className="lined-note-paper flex-1 rounded-r-sm p-7 pl-4 relative">
                  {/* Vertical Metallic Paperclip at Top Center-Right */}
                  <svg
                    className="w-7 h-14 absolute -top-2.5 right-[28%] drop-shadow"
                    viewBox="0 0 32 70"
                    fill="none"
                  >
                    <path
                      d="M8 4 V48 C8 57 22 57 22 48 V10 C22 4 13 4 13 10 V42"
                      stroke="#64748b"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Bold Editorial Serif "Contact*" Heading */}
                  <h3 className="font-serif font-black text-[36px] text-[#14171f] tracking-tight mb-3 pl-6">
                    Contact<span className="text-[#334155] text-2xl align-top">*</span>
                  </h3>

                  {/* Aligned Contact Rows sitting on the ruled lines */}
                  <div className="space-y-1.5 text-[13px] leading-[22px]">
                    <div className="grid grid-cols-12 items-baseline gap-1.5">
                      <span className="col-span-3 text-right text-[#525866] font-medium">
                        Gmail/
                      </span>
                      <a
                        href={`mailto:${email}`}
                        className="col-span-9 font-extrabold text-[#14171f] hover:text-[#1d4ed8] truncate transition-colors"
                      >
                        {email}
                      </a>
                    </div>
                    <div className="grid grid-cols-12 items-baseline gap-1.5">
                      <span className="col-span-3 text-right text-[#525866] font-medium">
                        GitHub/
                      </span>
                      <a
                        href={githubHref}
                        target="_blank"
                        rel="noreferrer"
                        className="col-span-9 font-extrabold text-[#14171f] hover:text-[#1d4ed8] truncate transition-colors"
                      >
                        {githubDisplay}
                      </a>
                    </div>
                    <div className="grid grid-cols-12 items-baseline gap-1.5">
                      <span className="col-span-3 text-right text-[#525866] font-medium">
                        WhatsApp/
                      </span>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="col-span-9 font-extrabold text-[#14171f] hover:text-[#1d4ed8] truncate transition-colors"
                      >
                        {whatsappDisplay}
                      </a>
                    </div>
                    <div className="grid grid-cols-12 items-baseline gap-1.5">
                      <span className="col-span-3 text-right text-[#525866] font-medium">
                        LinkedIn/
                      </span>
                      <a
                        href={linkedinUrl}
                        className="col-span-9 font-extrabold text-[#14171f] hover:text-[#1d4ed8] truncate transition-colors"
                      >
                        {fullName}
                      </a>
                    </div>
                  </div>

                  <p className="mt-3 text-[8.5px] text-[#64748b] text-right leading-tight">
                    *klik salah satu kontak di atas atau kirim pesan melalui form di bawah.
                  </p>
                </div>
              </div>
            </div>

            {/* BOTTOM-RIGHT: Angled 3D Mechanical Keyboard Corner (Persis orientasi referensi:
                CTRL/SHIFT/CAPS/TAB di sisi kiri + tombol ESC merah-koral di sudut kanan atas) */}
            <div className="col-span-6 flex justify-end -mr-10 -mb-10">
              <div
                data-silk-anchor
                className="desk-kbd-shell w-full max-w-[430px] rounded-[1.75rem] p-4 bg-gradient-to-br from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8] border-2 border-white shadow-[-18px_28px_55px_rgba(2,7,38,0.8)] transform -rotate-[14deg] hover:-rotate-[10deg] transition-transform duration-500"
              >
                <div className="desk-kbd-well bg-[#333842] rounded-2xl p-3 shadow-inner">
                  {/* Top Row of Angled Keyboard: CTRL (white), SHIFT (black), CAPS (black), TAB (black), ~, ESC (Coral Red!) */}
                  <div className="grid grid-cols-6 gap-2 mb-2">
                    {[
                      { id: 'CTRL', label: 'CTRL', style: 'desk-kbd-white bg-gradient-to-b from-[#f1f5f9] to-[#cbd5e1] text-slate-700 shadow-[0_4px_0_#64748b]' },
                      { id: 'SHIFT', label: 'SHIFT', style: 'desk-kbd-black bg-gradient-to-b from-[#2b303a] to-[#161920] text-slate-200 shadow-[0_4px_0_#090b0e]' },
                      { id: 'CAPS', label: 'CAPS', style: 'desk-kbd-black bg-gradient-to-b from-[#2b303a] to-[#161920] text-slate-200 shadow-[0_4px_0_#090b0e]' },
                      { id: 'TAB', label: 'TAB', style: 'desk-kbd-black bg-gradient-to-b from-[#2b303a] to-[#161920] text-slate-200 shadow-[0_4px_0_#090b0e]' },
                      { id: 'TILDE', label: '~ `', style: 'desk-kbd-white bg-gradient-to-b from-[#f1f5f9] to-[#cbd5e1] text-slate-700 shadow-[0_4px_0_#64748b]' },
                      { id: 'ESC', label: 'ESC', style: 'bg-gradient-to-b from-[#ff5e6c] to-[#e11d48] text-white shadow-[0_4px_0_#881337]' },
                    ].map((k) => (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => {
                          setPressedKey(k.id);
                          if (k.id === 'ESC') scrollToSection('#proyek');
                        }}
                        className={`h-14 rounded-xl font-mono font-extrabold text-[10.5px] ${k.style} ${
                          pressedKey === k.id ? 'translate-y-1' : ''
                        } active:translate-y-1 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer`}
                      >
                        {k.label}
                      </button>
                    ))}
                  </div>

                  {/* Row 2 of Angled Keyboard: ALT, Z, A, Q, ! 1, F1 */}
                  <div className="grid grid-cols-6 gap-2 mb-2">
                    {['ALT', 'Z', 'A', 'Q', '! 1', 'F1'].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setPressedKey(k)}
                        className="desk-kbd-white h-12 rounded-xl bg-gradient-to-b from-[#f8fafc] to-[#cbd5e1] text-slate-700 font-mono font-bold text-xs shadow-[0_4px_0_#64748b] active:translate-y-1 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer"
                      >
                        {k}
                      </button>
                    ))}
                  </div>

                  {/* Row 3 of Angled Keyboard: FN, X, S, W, @ 2, F2 */}
                  <div className="grid grid-cols-6 gap-2 mb-2">
                    {['❖', 'X', 'S', 'W', '@ 2', 'F2'].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setPressedKey(k)}
                        className="desk-kbd-white h-12 rounded-xl bg-gradient-to-b from-[#f8fafc] to-[#cbd5e1] text-slate-700 font-mono font-bold text-xs shadow-[0_4px_0_#64748b] active:translate-y-1 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer"
                      >
                        {k}
                      </button>
                    ))}
                  </div>

                  {/* Row 4 of Angled Keyboard: SPACE, C, D, E, # 3, F3 */}
                  <div className="grid grid-cols-6 gap-2">
                    {['␣', 'C', 'D', 'E', '# 3', 'F3'].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setPressedKey(k)}
                        className="desk-kbd-white h-12 rounded-xl bg-gradient-to-b from-[#f8fafc] to-[#cbd5e1] text-slate-700 font-mono font-bold text-xs shadow-[0_4px_0_#64748b] active:translate-y-1 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer"
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
            </div>
          </div>
        </div>

        {/* ====================================================================
            PERJALANAN ORGANISASI & PENDIDIKAN (TIMELINE)
           ==================================================================== */}
        <Timeline timeline={timeline} activities={activities} />
      </div>
    </section>
  );
}
