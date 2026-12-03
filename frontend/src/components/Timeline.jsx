import React, { useState } from 'react';
import { LiquidGlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import { CardFan } from '@/components/ui/card-fan';
import { FrostedFolderLookbook } from '@/components/ui/frosted-folder-lookbook';
import DesktopScaleFrame from './DesktopScaleFrame';
import { CalendarIcon, GraduationCapIcon, TrophyIcon } from './Icons';

// 4 Foto asli pengalaman fallback (ukuran seragam 900x1200 / rasio 3:4)
const EXPERIENCE_PHOTOS = [
  {
    src: '/images/pengalaman-1.jpg',
    caption: 'Wakil Ketua — HIMA POINTER',
  },
  {
    src: '/images/pengalaman-2.jpg',
    caption: 'Staf Media dan Informasi — HMJ Teknologi Informasi Polinela',
  },
  {
    src: '/images/pengalaman-3.jpg',
    caption: 'Staf Media dan Informasi — HIMA POINTER',
  },
  {
    src: '/images/pengalaman-4.jpg',
    caption: 'Anggota Muda Divisi Teater — UKM Bidang Seni Polinela',
  },
];

function getExperiencePhoto(item, idx) {
  if (item?.imageUrl) return item.imageUrl;

  const role = (item?.role || '').toLowerCase();
  const org = (item?.organization || '').toLowerCase();

  if (role.includes('wakil ketua')) {
    return EXPERIENCE_PHOTOS[0].src;
  }
  if (role.includes('staf media') && (org.includes('jurusan') || org.includes('hmj'))) {
    return EXPERIENCE_PHOTOS[1].src;
  }
  if (role.includes('staf media') && org.includes('pointer')) {
    return EXPERIENCE_PHOTOS[2].src;
  }
  if (role.includes('teater') || org.includes('seni')) {
    return EXPERIENCE_PHOTOS[3].src;
  }
  return EXPERIENCE_PHOTOS[idx % EXPERIENCE_PHOTOS.length].src;
}

// Fallback Kegiatan & Kepanitiaan
const DEFAULT_ACTIVITIES_DATA = [
  {
    id: 'act-1',
    role: '3rd User Experience / Display',
    event: 'TI EXPO 2026',
    organization: 'International Innovation 4 Force · Polinela',
    period: '2026',
    badge: 'Juara 3 Expo',
    note: '3rd UX/Display · TI EXPO 2026',
    imageUrl: '/images/kegiatan/ti-expo-2026.jpg',
  },
  {
    id: 'act-2',
    role: 'Steering Committee',
    event: 'Innovation 4 Force 2026',
    organization: 'HMJ Teknologi Informasi Polinela',
    period: '2026',
    badge: 'Event Internasional',
    note: 'SC · Innovation 4 Force 2026',
    imageUrl: '/images/kegiatan/sc-4force.jpg',
  },
  {
    id: 'act-3',
    role: 'PJ Lomba Esai',
    event: 'Innovation Tech Fest 2026',
    organization: 'HIMA POINTER Polinela',
    period: '2026',
    badge: 'PJ Lomba Esai',
    note: 'PJ Esai · Tech Fest 2026',
    imageUrl: '/images/kegiatan/pj-essay-itf-2026.jpg',
  },
  {
    id: 'act-4',
    role: 'Steering Committee',
    event: 'MI Connect',
    organization: 'HIMA POINTER Polinela',
    period: '2026',
    badge: 'Steering Committee',
    note: 'SC · MI Connect',
    imageUrl: '/images/kegiatan/sc-mi-connect.jpg',
  },
  {
    id: 'act-5',
    role: 'Vocalist',
    event: 'Dies Natalis MI ke-20',
    organization: 'Prodi D-III MI Polinela',
    period: '2026',
    badge: 'Penampil Musik',
    note: 'Vocal · Dies Natalis MI ke-20',
    imageUrl: '/images/kegiatan/vocal-diesnatalis-mi-20.jpg',
  },
  {
    id: 'act-6',
    role: 'Ketua Pelaksana',
    event: 'Family Gathering 2025',
    organization: 'HIMA POINTER Polinela',
    period: '2025',
    badge: 'Ketua Pelaksana',
    note: 'Ketuplak · Family Gathering 2025',
    imageUrl: '/images/kegiatan/ketuplak-famgath.jpg',
  },
  {
    id: 'act-7',
    role: 'Moderator Lomba',
    event: 'National Art Competition Vol. 2',
    organization: 'UKM Bidang Seni Polinela',
    period: '2025',
    badge: 'Kompetisi Nasional',
    note: 'Moderator · NAC Polinela',
    imageUrl: '/images/kegiatan/moderator-nac.jpg',
  },
  {
    id: 'act-8',
    role: 'Divisi Teater',
    event: 'Illogical Vol. 2',
    organization: 'UKM Bidang Seni Polinela',
    period: '2024 – 2025',
    badge: 'Seni & Teater',
    note: 'Teater · Illogical Vol. 2',
    imageUrl: '/images/kegiatan/teater-illogical.jpg',
  },
];

// 5 Ikon khusus untuk setiap item Pengalaman & Pendidikan (baris horizontal 5 ikon)
function ExperienceIcon({ idx, entryType, className = 'w-4 h-4' }) {
  if (entryType === 'education' || idx === 4) {
    return <GraduationCapIcon className={className} />;
  }
  if (idx === 0) {
    // Wakil Ketua — Mahkota / Kepemimpinan
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 18h20L20 7l-5 4-3-6-3 6-5-4-2 11Z" />
        <path d="M4 21h16" />
      </svg>
    );
  }
  if (idx === 1) {
    // Staf Media & Informasi HMJ TI — Kamera / Dokumentasi
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
        <circle cx="12" cy="13" r="3" />
      </svg>
    );
  }
  if (idx === 2) {
    // Staf Media & Informasi HIMA POINTER — Megafon / Publikasi
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m3 11 18-5v12L3 14v-3Z" />
        <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
      </svg>
    );
  }
  // Anggota Muda Divisi Teater — Seni & Panggung
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  );
}

export default function Timeline({ timeline = [], activities = [] }) {
  const [selectedExpIdx, setSelectedExpIdx] = useState(null);

  if (!timeline || timeline.length === 0) return null;

  const activeActivities =
    Array.isArray(activities) && activities.length > 0
      ? activities
      : DEFAULT_ACTIVITIES_DATA;

  // 4 Lembar cetakan utama untuk FrostedFolderLookbook (semua ukuran seragam 900x1200 / 3:4)
  const folderSheets = timeline.slice(0, 4).map((item, idx) => ({
    image: getExperiencePhoto(item, idx),
    alt: `${item.role} — ${item.organization}`,
    code: item.period,
    title: item.role,
    detail: item.organization,
  }));

  const currentExp =
    selectedExpIdx !== null ? timeline[selectedExpIdx] || null : null;
  const currentExpPhoto =
    currentExp && (currentExp.entryType !== 'education' || currentExp.imageUrl)
      ? getExperiencePhoto(currentExp, selectedExpIdx)
      : null;

  const expHighlights = currentExp?.description
    ? currentExp.description
        .split(';')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  // Item kartu untuk CardFan pada bagian Kegiatan & Kepanitiaan
  const activityFanItems = activeActivities.map((act, idx) => ({
    id: String(act.id || `act-${idx}`),
    note: act.note || `${act.role} · ${act.event}`,
    label: `${act.role} — ${act.event} (${act.organization})`,
    image: act.imageUrl || act.image || '/images/pengalaman-1.jpg',
    content: (
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-blue-950/35 to-transparent p-3.5 flex flex-col justify-between text-left">
        <div className="flex items-center justify-between gap-1">
          <span className="px-2.5 py-0.5 rounded-full bg-blue-600/85 backdrop-blur-md border border-white/30 text-[9.5px] font-mono font-bold text-white shadow">
            {act.period}
          </span>
          <span className="w-6 h-6 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-[10px] font-bold text-pink-200">
            0{idx + 1}
          </span>
        </div>

        <div>
          <span className="inline-block px-2 py-0.5 rounded bg-pink-500/35 border border-pink-300/45 text-[8.5px] font-mono font-semibold text-pink-100 mb-1">
            {act.badge || 'Kegiatan'}
          </span>
          <h4 className="font-display font-extrabold text-xs sm:text-sm text-white leading-snug line-clamp-2 drop-shadow">
            {act.event}
          </h4>
          <p className="text-[10px] font-semibold text-sky-200/90 line-clamp-1 mt-0.5">
            {act.role} · {act.organization}
          </p>
        </div>
      </div>
    ),
  }));

  return (
    <>
      {/* ====================================================================
          BAGIAN 1: PENGALAMAN ORGANISASI & PENDIDIKAN (FROSTED FOLDER LOOKBOOK)
         ==================================================================== */}
      <div id="perjalanan" className="mt-10 sm:mt-16">
        <div className="flex flex-col items-center justify-center text-center mb-3 sm:mb-4">
          <div
            data-silk-anchor
            className="clay-badge inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-bold font-mono"
          >
            <GraduationCapIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-300" />
            <span>Perjalanan Organisasi &amp; Pendidikan</span>
          </div>
          <h3 className="portfolio-glow-text font-heading text-2xl sm:text-4xl font-bold tracking-tight mt-2.5 sm:mt-3">
            Arsip{' '}
            <span className="italic year-pink-text">Pengalaman &amp; Akademis.</span>
          </h3>
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-blue-100/85 max-w-xl px-2">
            Klik map plastik transparan di bawah untuk melepas penjepit klip dan membuka lembaran arsip pengalaman saya.
          </p>
        </div>

        {/* Frosted Folder Lookbook Stage (skala besar & proporsional di mobile) */}
        <DesktopScaleFrame baseWidth={680}>
          <div data-silk-anchor className="w-full">
            <FrostedFolderLookbook
              title="ARSIP 01"
              subtitle="Pengalaman Organisasi & Akademis"
              line="Politeknik Negeri Lampung · 2024 – 2026"
              footer="Klik Map untuk Membuka"
              wordmark="Rifki"
              sheets={folderSheets}
              openLabel="Buka Map Pengalaman"
              closeLabel="Tutup Map Pengalaman"
              tint="#60a5fa"
              paper="#f3f7fc"
              background="transparent"
              height="480px"
              onSelectSheet={(idx) => setSelectedExpIdx(idx)}
            />
          </div>
        </DesktopScaleFrame>

        {/* 5 Ikon Horizontal Pengalaman & Pendidikan — ukuran penuh & mudah diklik */}
        <div className="max-w-4xl mx-auto mt-3 sm:mt-4">
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 flex-nowrap overflow-x-auto py-1.5 px-1">
            {timeline.map((item, idx) => {
              const isSelected = idx === selectedExpIdx;
              return (
                <LiquidGlassButton
                  key={item.id || idx}
                  type="button"
                  interactive
                  material="clear"
                  appearance="dark"
                  tint={isSelected ? '#2563eb' : undefined}
                  refraction={10}
                  size={isSelected ? 'sm' : 'icon'}
                  onClick={() =>
                    setSelectedExpIdx((prev) => (prev === idx ? null : idx))
                  }
                  aria-label={`0${idx + 1}. ${item.role} — ${item.organization}`}
                  aria-expanded={isSelected}
                  title={`0${idx + 1}. ${item.role} — ${item.organization}`}
                  className={`shrink-0 transition-all duration-300 ${
                    isSelected
                      ? 'h-10 sm:h-11 px-3.5 sm:px-4 text-xs font-bold text-white'
                      : 'w-10 h-10 sm:w-11 sm:h-11 text-blue-100 hover:text-white'
                  }`}
                >
                  <ExperienceIcon
                    idx={idx}
                    entryType={item.entryType}
                    className="w-4 h-4 shrink-0"
                  />
                  {isSelected && (
                    <span className="whitespace-nowrap">
                      0{idx + 1}. {item.role}
                    </span>
                  )}
                </LiquidGlassButton>
              );
            })}
          </div>
          {selectedExpIdx === null && (
            <p className="text-center text-xs font-mono text-blue-200/80 mt-1">
              Klik salah satu ikon di atas untuk melihat detail pengalaman
            </p>
          )}

          {currentExp && (
            <div
              data-silk-anchor
              className="clay-card p-4 sm:p-7 mt-3 relative overflow-hidden transition-all duration-300"
            >
              <span className="specular-sweep" aria-hidden="true" />
              <div
                className={`grid ${
                  currentExpPhoto ? 'grid-cols-12 gap-3.5 sm:gap-6' : 'grid-cols-1'
                } items-center`}
              >
                {currentExpPhoto && (
                  <div className="col-span-4 flex justify-center">
                    <figure className="relative w-full max-w-[210px] aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden border-2 border-white/35 bg-slate-900/60 shadow-[0_16px_36px_-10px_rgba(2,8,35,0.75)]">
                      <img
                        src={currentExpPhoto}
                        alt={`${currentExp.role} — ${currentExp.organization}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                      <figcaption className="absolute bottom-1.5 left-1.5 right-1.5 flex items-center justify-between text-[8.5px] sm:text-[10px] font-mono text-white/90">
                        <span className="px-1.5 py-0.5 rounded-md bg-blue-600/80 backdrop-blur-sm border border-white/25 font-bold">
                          0{selectedExpIdx + 1}
                        </span>
                        <span className="px-1.5 py-0.5 rounded-md bg-slate-950/70 backdrop-blur-sm border border-white/20">
                          {currentExp.period}
                        </span>
                      </figcaption>
                    </figure>
                  </div>
                )}

                <div className={currentExpPhoto ? 'col-span-8' : ''}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                    <div>
                      <div className="inline-block mb-1 px-2 py-0.5 rounded-full bg-blue-950/60 border border-blue-300/35 text-[10px] sm:text-[11px] font-semibold text-pink-300 font-mono">
                        {currentExp.entryType === 'education'
                          ? 'Mahasiswa Aktif • Semester 5'
                          : `Arsip Pengalaman 0${selectedExpIdx + 1} dari 0${timeline.length}`}
                      </div>
                      <h4 className="font-display text-sm sm:text-xl font-bold text-white leading-snug">
                        {currentExp.role}
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-sky-200">
                        {currentExp.organization}
                      </p>
                    </div>
                    <div className="clay-badge inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-xs font-mono self-start sm:self-auto shrink-0">
                      <CalendarIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-pink-300" />
                      <span>{currentExp.period}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-blue-100/95 leading-relaxed">
                    {currentExp.description}
                  </p>

                  {expHighlights.length > 1 && (
                    <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-blue-300/20 grid grid-cols-1 gap-1.5 sm:gap-2">
                      {expHighlights.map((hl, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-blue-100"
                        >
                          <TrophyIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ====================================================================
          BAGIAN 2: KEGIATAN & KEPANITIAAN KAMPUS (CARD FAN DECK)
         ==================================================================== */}
      <div id="kegiatan" className="mt-12 sm:mt-20">
        <div className="flex flex-col items-center justify-center text-center mb-4 sm:mb-6">
          <div
            data-silk-anchor
            className="clay-badge inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-bold font-mono"
          >
            <TrophyIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-300" />
            <span>Kegiatan &amp; Kepanitiaan</span>
          </div>
          <h3 className="portfolio-glow-text font-heading text-2xl sm:text-4xl font-bold tracking-tight mt-2.5 sm:mt-3">
            Sorotan{' '}
            <span className="italic year-pink-text">Kegiatan &amp; Acara.</span>
          </h3>
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-blue-100/85 max-w-xl px-2">
            Geser atau klik kipas kartu di bawah untuk melihat berbagai kegiatan, kepanitiaan, dan event yang saya jalankan.
          </p>
        </div>

        <DesktopScaleFrame baseWidth={640}>
          <div data-silk-anchor className="w-full">
            <CardFan
              items={activityFanItems}
              initialIndex={0}
              autoplay={true}
              interval={4200}
              likes={378}
              showLikes={true}
              badge="Rifki"
              badgeYear="2026"
              cardWidth={205}
              cardHeight={270}
              stageHeight={375}
            />
          </div>
        </DesktopScaleFrame>
      </div>
    </>
  );
}
