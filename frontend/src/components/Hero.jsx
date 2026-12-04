import { useEffect, useState } from 'react';
import { LiquidGlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import DesktopScaleFrame from './DesktopScaleFrame';
import {
  AwardIcon,
  CloseIcon,
  DownloadIcon,
  FileTextIcon,
  GraduationCapIcon,
  MailIcon,
  MapPinIcon,
  PrinterIcon,
} from './Icons';
import { useToast } from './ToastContext';

/* Kotak dekorasi piksel Checkerboard biru-putih di sisi kiri & kanan Hero */
function PixelCheckerboard({ className = '' }) {
  const cells = [
    1, 0, 1,
    0, 1, 0,
    1, 0, 1,
    0, 1, 0,
    1, 0, 1,
  ];
  return (
    <div
      aria-hidden="true"
      className={`grid grid-cols-3 select-none pointer-events-none ${className}`}
    >
      {cells.map((filled, idx) => {
        const row = Math.floor(idx / 3);
        const opacity =
          row === 0 ? 0.95 : row === 1 ? 0.92 : row === 2 ? 0.85 : row === 3 ? 0.65 : 0.35;
        return (
          <div
            key={idx}
            className="aspect-square"
            style={{
              background: filled
                ? `linear-gradient(180deg, rgba(224, 242, 254, ${opacity}) 0%, rgba(103, 232, 249, ${
                    opacity * 0.85
                  }) 100%)`
                : 'transparent',
              boxShadow: filled
                ? '0 0 12px rgba(165, 243, 252, 0.25)'
                : 'none',
            }}
          />
        );
      })}
    </div>
  );
}

/* Komponen Televisi CRT Retro Liquid Glass persis seperti 4 TV di gambar referensi */
function RetroCrtTv({
  titleLines = [],
  tiltClass = '',
  showAvatar = false,
  onClick,
  badgeText = 'HIRE ME',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`crt-tv-shell group relative w-full max-w-[260px] p-3 text-left cursor-pointer focus-visible:outline-white ${tiltClass} hover:rotate-0 hover:scale-105 hover:z-20`}
    >
      <div className="flex items-stretch gap-2.5 h-[152px]">
        {/* Layar CRT Cobalt Bercahaya */}
        <div className="crt-tv-screen flex-1 flex flex-col items-center justify-center p-3 text-center">
          {showAvatar && (
            <div className="mb-1.5 relative">
              {/* Ilustrasi kepala desainer bergaya doodle putih-biru seperti TV pertama di referensi */}
              <svg
                viewBox="0 0 64 60"
                className="w-12 h-12 drop-shadow-[0_2px_8px_rgba(255,255,255,0.45)]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14 48C12 32 16 14 32 14C48 14 52 32 50 48"
                  fill="#1d4ed8"
                  stroke="#ffffff"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="12"
                  fill="#eff6ff"
                  stroke="#1e3a8a"
                  strokeWidth="2"
                />
                <path
                  d="M20 28C23 21 30 20 33 25C36 20 42 22 44 28"
                  fill="#1d4ed8"
                />
                <circle cx="28" cy="33" r="1.6" fill="#0f172a" />
                <circle cx="36" cy="33" r="1.6" fill="#0f172a" />
                <path
                  d="M29.5 37.5C31 39 33 39 34.5 37.5"
                  stroke="#0f172a"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}

          <div className="relative z-10 font-display font-extrabold text-base tracking-wide text-white leading-tight uppercase drop-shadow-[0_2px_10px_rgba(255,255,255,0.45)]">
            {titleLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </div>
        </div>

        {/* Panel Kontrol Kanan TV CRT: Stiker Smiley, 2 Kenop Putar, Grille Speaker + 2 Stiker Hati Pink */}
        <div className="w-[52px] shrink-0 flex flex-col justify-between items-center py-1 px-1 rounded-xl bg-gradient-to-b from-slate-100/80 via-blue-100/70 to-slate-300/80 border border-white/80 shadow-inner relative">
          {/* Stiker Smiley Kuning Kecil */}
          <span
            aria-hidden="true"
            className="absolute -left-1.5 top-1 w-4 h-4 rounded-full bg-amber-300 border border-amber-500 text-[9px] flex items-center justify-center text-slate-900 font-bold shadow-sm"
          >
            ☺
          </span>

          {/* Kenop Putar Atas */}
          <div className="mt-2 w-7 h-7 rounded-full bg-gradient-to-br from-white via-slate-300 to-slate-600 border-2 border-white shadow-md flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-slate-800 flex items-center justify-center">
              <div className="w-0.5 h-2 bg-white rotate-45" />
            </div>
          </div>

          {/* Kenop Putar Kedua */}
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-white via-slate-300 to-slate-600 border-2 border-white shadow-md flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-slate-800 flex items-center justify-center">
              <div className="w-0.5 h-2 bg-white -rotate-12" />
            </div>
          </div>

          {/* Grille Speaker + Stiker Hati Pink */}
          <div className="relative w-full space-y-[3px] px-0.5 pt-1 pb-0.5">
            {[0, 1, 2, 3, 4, 5].map((bar) => (
              <div
                key={bar}
                className="h-[2px] w-full rounded-full bg-slate-700/75"
              />
            ))}

            {/* Stiker Hati Pink 1 */}
            <span
              aria-hidden="true"
              className="absolute -top-0.5 right-0 px-1.5 py-[1px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 border border-white text-[6px] font-extrabold text-white tracking-tighter rotate-12 shadow"
            >
              ♥ {badgeText}
            </span>
            {/* Stiker Hati Pink 2 */}
            <span
              aria-hidden="true"
              className="absolute bottom-0.5 left-0 px-1.5 py-[1px] rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 border border-white text-[6px] font-extrabold text-white tracking-tighter -rotate-6 shadow"
            >
              ♥ RIFKI
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

/* Modal Pratinjau & Unduh CV */
function ResumeModal({
  isOpen,
  onClose,
  profile,
  timeline = [],
  certifications = [],
}) {
  const { toast } = useToast();

  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const fullName = profile?.fullName || 'Rifki Rangga Saputra';
  const email = profile?.contacts?.email || 'rifkiranggasaputraa@gmail.com';
  const location =
    profile?.location ||
    'Bandar Lampung · Politeknik Negeri Lampung (D-III Manajemen Informatika)';
  const cvUrl = profile?.cvUrl || '/cv.pdf';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-md"
      />
      <div className="relative z-10 w-full max-w-2xl clay-modal overflow-hidden max-h-[88vh] flex flex-col animate-slide-up">
        <div className="px-6 sm:px-8 py-5 border-b border-blue-300/25 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-pink-300 font-semibold">
              Curriculum Vitae
            </p>
            <h3
              id="resume-modal-title"
              className="font-heading text-xl font-bold text-white"
            >
              {fullName}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={cvUrl}
              download="CV-Rifki-Rangga-Saputra.pdf"
              onClick={() =>
                toast.info(
                  'Mengunduh CV',
                  'Berkas Curriculum Vitae (cv.pdf) sedang diunduh.'
                )
              }
              className="inline-flex items-center gap-2 px-4 min-h-[40px] rounded-full clay-btn-primary text-xs font-bold cursor-pointer"
            >
              <DownloadIcon className="w-3.5 h-3.5" />
              <span>Unduh PDF</span>
            </a>
            <button
              type="button"
              onClick={() => {
                toast.info(
                  'Dialog Cetak Dibuka',
                  "Pilih 'Save as PDF' untuk menyimpan salinan CV."
                );
                window.print();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-full clay-btn-secondary text-xs font-bold cursor-pointer"
            >
              <PrinterIcon className="w-3.5 h-3.5" />
              <span>Cetak</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau CV"
              className="group w-10 h-10 rounded-full clay-btn-secondary flex items-center justify-center cursor-pointer"
            >
              <CloseIcon className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-blue-100">
          <div className="flex flex-wrap gap-4 text-xs text-blue-200">
            <span className="inline-flex items-center gap-1.5">
              <MailIcon className="w-3.5 h-3.5 text-pink-300" />
              {email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="w-3.5 h-3.5 text-pink-300" />
              {location}
            </span>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-heading font-bold text-white mb-3">
              <GraduationCapIcon className="w-4 h-4 text-pink-300" />
              <span>Perjalanan Organisasi &amp; Pendidikan</span>
            </h4>
            <div className="space-y-2.5">
              {timeline.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-blue-950/50 border border-blue-300/25 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-bold text-white text-xs sm:text-sm">
                      {item.role}
                    </p>
                    <p className="text-xs text-blue-200/80">
                      {item.organization}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-pink-300">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-heading font-bold text-white mb-2.5">
              <AwardIcon className="w-4 h-4 text-pink-300" />
              <span>Sertifikasi</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-blue-100">
              {certifications.map((c) => (
                <li
                  key={c.id}
                  className="flex items-center justify-between gap-2"
                >
                  <span>
                    {c.title} — {c.issuer}
                  </span>
                  <span className="font-mono text-[11px] text-pink-300">
                    {c.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero({
  profile,
  timeline = [],
  certifications = [],
  introDone = true,
}) {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const fullName = profile?.fullName || 'Rifki Rangga Saputra';
  const roleLabel = profile?.roleLabel || 'Frontend Dev · Graphic Design';
  const headline =
    profile?.headline ||
    'Mahasiswa D-III Manajemen Informatika yang berfokus pada pengembangan frontend dan desain grafis.';
  const location =
    profile?.location ||
    'Bandar Lampung · Politeknik Negeri Lampung (D-III Manajemen Informatika)';
  const cvUrl = profile?.cvUrl || '/cv.pdf';

  const scrollToSection = (id, tabClickId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    if (tabClickId) {
      window.setTimeout(() => {
        document.getElementById(tabClickId)?.click();
      }, 220);
    }
  };

  return (
    <section
      id="beranda"
      className="relative lg:min-h-screen flex flex-col justify-between pt-20 sm:pt-24 pb-6 sm:pb-10 px-3 sm:px-6 lg:px-12 overflow-hidden"
    >
      {/* Kotak Piksel Checkerboard Kiri & Kanan */}
      <PixelCheckerboard className="grid absolute left-1.5 sm:left-6 lg:left-10 top-24 sm:top-32 w-[24px] sm:w-[44px] lg:w-[60px] opacity-80 z-0" />
      <PixelCheckerboard className="grid absolute right-1.5 sm:right-6 lg:right-10 top-32 sm:top-44 w-[24px] sm:w-[44px] lg:w-[60px] opacity-80 z-0" />

      {/* Bagian Atas-Tengah: Logo Besar + 4 Tombol Aksi Tappable + Headline (ukuran penuh di mobile) */}
      <div className="relative z-10 max-w-6xl mx-auto w-full pt-2 sm:pt-4 flex flex-col items-center text-center">
        <h1 className="sr-only">
          Halo, saya {fullName} — {roleLabel} — Portfolio 2026
        </h1>

        <img
          src="/portfolio-2026-logo.png"
          alt={`Portfolio 2026 — ${fullName}`}
          data-silk-anchor
          draggable={false}
          style={{ animationDelay: '100ms' }}
          className={`w-[94%] sm:w-[88%] max-w-[960px] h-auto object-contain select-none drop-shadow-[0_0_32px_rgba(147,197,253,0.42)] -mt-1 sm:-mt-4 ${
            introDone ? 'landing-hero-enter' : 'landing-hidden'
          }`}
        />

        {/* Tombol Aksi Apple Tahoe Liquid Glass (1 baris ramping & nyaman dipencet di mobile) */}
        <div
          style={{ animationDelay: '260ms' }}
          className={`mt-2.5 sm:mt-4 flex flex-nowrap sm:flex-wrap items-center justify-center gap-1 sm:gap-3 ${
            introDone ? 'landing-hero-enter' : 'landing-hidden'
          }`}
        >
          <LiquidGlassButton
            type="button"
            interactive
            material="clear"
            appearance="dark"
            refraction={14}
            size="sm"
            data-silk-anchor
            onClick={() => scrollToSection('tentang')}
            className="!h-auto !min-h-[28px] sm:!min-h-[40px] !px-2 sm:!px-5 !py-1 sm:!py-2 !text-[9.5px] sm:!text-sm font-display font-semibold text-white whitespace-nowrap"
          >
            Table of contents
          </LiquidGlassButton>

          <LiquidGlassButton
            type="button"
            interactive
            material="clear"
            appearance="dark"
            tint="#2563eb"
            refraction={16}
            size="sm"
            data-silk-anchor
            onClick={() => scrollToSection('proyek')}
            className="!h-auto !min-h-[28px] sm:!min-h-[40px] !px-2 sm:!px-5 !py-1 sm:!py-2 !text-[9.5px] sm:!text-sm font-display font-bold text-white whitespace-nowrap"
          >
            Lihat Proyek
          </LiquidGlassButton>

          <LiquidGlassButton
            asChild
            interactive
            material="clear"
            appearance="dark"
            refraction={14}
            size="sm"
            className="!h-auto !min-h-[28px] sm:!min-h-[40px] !px-2 sm:!px-5 !py-1 sm:!py-2 !text-[9.5px] sm:!text-sm font-display font-semibold text-white whitespace-nowrap"
          >
            <a
              href={cvUrl}
              download
              data-silk-anchor
              onClick={(e) => {
                e.preventDefault();
                setCvModalOpen(true);
              }}
            >
              <FileTextIcon className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-pink-300" />
              <span>Unduh CV</span>
            </a>
          </LiquidGlassButton>

          <LiquidGlassButton
            type="button"
            interactive
            material="clear"
            appearance="dark"
            tint="#ec4899"
            refraction={14}
            size="sm"
            data-silk-anchor
            onClick={() => scrollToSection('kontak')}
            className="!h-auto !min-h-[28px] sm:!min-h-[40px] !px-2 sm:!px-5 !py-1 sm:!py-2 !text-[9.5px] sm:!text-sm font-display font-semibold text-white whitespace-nowrap"
          >
            Hubungi Saya
          </LiquidGlassButton>
        </div>

        {/* Kalimat utama */}
        <p
          style={{ animationDelay: '380ms' }}
          className={`mt-2.5 sm:mt-4 mx-auto max-w-2xl text-center text-[11px] sm:text-base text-blue-100/90 leading-relaxed px-2 ${
            introDone ? 'landing-hero-enter' : 'landing-hidden'
          }`}
        >
          {headline}
        </p>
      </div>

      {/* Bagian Bawah: 4 Televisi CRT Retro (4 berjejer persis desktop) + Baris Blueprint */}
      <DesktopScaleFrame baseWidth={1080} className="mt-4 sm:mt-6">
        <div className="relative flex flex-col justify-between py-2 px-2">
          {/* Bagian Bawah-Tengah: 4 Televisi CRT Retro + Ikon Vektor Alat Desain */}
          <div className="relative z-10 w-full my-4 py-6 px-6">
            {/* 1. Eyedropper (tengah-kiri atas) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className="block absolute -top-4 left-[36%] w-8 h-8 text-white/85 -rotate-6 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="m24 6 6 6-4 4-6-6 4-4Z" />
              <path d="m18 10 8 8-11 11H9v-6L18 10Z" />
              <path d="m7 29-3 3" />
            </svg>

            {/* 2. Fountain Pen Nib / Bezier Tool (tengah-kanan atas) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className="block absolute -top-5 right-[29%] w-9 h-9 text-white/85 rotate-12 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M18 4 28 18 22 30H14L8 18 18 4Z" />
              <line x1="18" y1="4" x2="18" y2="19" />
              <circle cx="18" cy="21" r="2.2" />
            </svg>

            {/* 3. Serif "T" Typography Tool (kiri bawah) */}
            <div
              aria-hidden="true"
              className="flex absolute bottom-3 left-5 font-heading text-4xl text-white/80 select-none drop-shadow-[0_0_10px_rgba(255,255,255,0.35)]"
            >
              T
            </div>

            {/* 4. Stamp Tool (kiri-tengah bawah) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className="block absolute -bottom-3 left-[21%] w-9 h-9 text-white/85 drop-shadow-[0_0_8px_rgba(255,255,255,0.35)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="18" cy="10" r="4.5" />
              <path d="M15 14.5v5l-7 3.5v4h20v-4l-7-3.5v-5" />
              <line x1="7" y1="30" x2="29" y2="30" />
            </svg>

            {/* 5. 4-Way Move Cursor Arrow (tengah bawah) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className="block absolute -bottom-4 left-1/2 -translate-x-1/2 w-9 h-9 text-white/85 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M18 3v30M3 18h30" />
              <path d="m14 7 4-4 4 4M14 29l4 4 4-4M7 14l-4 4 4 4M29 14l4 4-4 4" />
            </svg>

            {/* 6. Paintbrush Icon (kanan bawah) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className="block absolute bottom-2 right-5 w-9 h-9 text-white/85 rotate-12 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M28 5 15 18l3 3L31 8l-3-3Z" />
              <path d="M14 19c-4 0-7 3-7 7 0 2-1 4-2 5 4 0 9-2 9-7 0-2 1-3 2-3l-2-2Z" />
            </svg>

            {/* Grid 4 Televisi CRT Retro Interaktif (4 berjejer persis seperti desktop) */}
            <div className="grid grid-cols-4 gap-5 items-center justify-items-center py-2">
              <div
                style={{ animationDelay: '440ms' }}
                className={`w-full flex justify-center -translate-y-4 ${
                  introDone ? 'landing-tv-enter' : 'landing-hidden'
                }`}
              >
                <RetroCrtTv
                  showAvatar
                  titleLines={['MEET THE', 'DESIGNER']}
                  tiltClass="-rotate-1"
                  badgeText="PROFIL"
                  onClick={() => scrollToSection('tentang')}
                />
              </div>

              <div
                style={{ animationDelay: '540ms' }}
                className={`w-full flex justify-center translate-y-5 ${
                  introDone ? 'landing-tv-enter' : 'landing-hidden'
                }`}
              >
                <RetroCrtTv
                  titleLines={['SOCIAL', 'MEDIA & WEB']}
                  tiltClass="-rotate-11"
                  badgeText="PROYEK"
                  onClick={() => scrollToSection('proyek', 'tab-web')}
                />
              </div>

              <div
                style={{ animationDelay: '640ms' }}
                className={`w-full flex justify-center translate-y-4 ${
                  introDone ? 'landing-tv-enter' : 'landing-hidden'
                }`}
              >
                <RetroCrtTv
                  titleLines={['KEY VISUAL', '& DESIGNS']}
                  tiltClass="rotate-6"
                  badgeText="DESAIN"
                  onClick={() => scrollToSection('proyek', 'tab-desain')}
                />
              </div>

              <div
                style={{ animationDelay: '740ms' }}
                className={`w-full flex justify-center -translate-y-5 ${
                  introDone ? 'landing-tv-enter' : 'landing-hidden'
                }`}
              >
                <RetroCrtTv
                  titleLines={['PROFILE &', 'COLLABORATE']}
                  tiltClass="-rotate-8"
                  badgeText="KONTAK"
                  onClick={() => scrollToSection('kontak')}
                />
              </div>
            </div>
          </div>

          {/* Baris Bawah Bingkai Blueprint: Visual Works & Periode + Lokasi */}
          <div
            style={{ animationDelay: '840ms' }}
            className={`relative z-10 w-full pt-2 flex flex-row items-center justify-between gap-2 text-base font-sans text-blue-100/90 ${
              introDone ? 'landing-hero-enter' : 'landing-hidden'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-semibold tracking-wide">Visual Works &amp; Web Apps</span>
              <span className="text-blue-300/60">•</span>
              <span className="text-xs text-blue-200/80">
                {location}
              </span>
            </div>
            <div className="font-mono text-base text-blue-100 tracking-wider">
              2024 - 2026
            </div>
          </div>
        </div>
      </DesktopScaleFrame>

      <ResumeModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        profile={profile}
        timeline={timeline}
        certifications={certifications}
      />
    </section>
  );
}
