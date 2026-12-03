import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AwardIcon,
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  CodeIcon,
  CpuIcon,
  EyeIcon,
  ShieldCheckIcon,
  ZoomInIcon,
} from './Icons';

const CERT_ICONS = [AwardIcon, AwardIcon, CodeIcon, CpuIcon];

export default function Certifications({ certifications = [] }) {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const isOpen = lightboxIdx !== null && Boolean(certifications[lightboxIdx]);
  const activeCert = isOpen ? certifications[lightboxIdx] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev > 0 ? prev - 1 : certifications.length - 1
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev < certifications.length - 1 ? prev + 1 : 0
        );
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, certifications.length]);

  return (
    <>
      <div
        id="sertifikasi"
        role="tabpanel"
        className="grid grid-cols-2 gap-6 animate-slide-up"
      >
        {certifications.map((cert, idx) => {
          const IconComp = CERT_ICONS[idx % CERT_ICONS.length];
          const tags = cert.tags || ['Verified Certificate', cert.issuer];
          const hasImage = Boolean(cert.imageUrl);

          return (
            <article
              key={cert.id ?? idx}
              role={hasImage ? 'button' : undefined}
              tabIndex={hasImage ? 0 : undefined}
              aria-label={hasImage ? `Lihat sertifikat ${cert.title}` : undefined}
              onClick={hasImage ? () => setLightboxIdx(idx) : undefined}
              onKeyDown={
                hasImage
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIdx(idx);
                      }
                    }
                  : undefined
              }
              className={`clay-card flex flex-col justify-between group relative overflow-hidden ${
                hasImage ? 'cursor-pointer' : ''
              }`}
            >
              <span className="specular-sweep" aria-hidden="true" />

              {hasImage && (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-blue-950/70 border-b border-blue-300/20">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="clay-badge px-3 py-1 text-[10px] font-mono">
                      TAHUN: {cert.year}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300 bg-blue-950/55 backdrop-blur-xs">
                    <span className="min-h-[38px] px-4 py-1.5 rounded-full clay-btn-primary text-xs flex items-center gap-1.5">
                      <EyeIcon className="w-3.5 h-3.5" />
                      <span>Lihat Sertifikat</span>
                    </span>
                  </div>
                </div>
              )}

              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  {!hasImage && (
                    <div className="flex items-center justify-between mb-4 gap-2">
                      <div className="w-11 h-11 clay-icon-box flex items-center justify-center">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="clay-badge px-3 py-1 text-[10px] font-mono">
                        TAHUN: {cert.year}
                      </span>
                    </div>
                  )}

                  <h3 className="font-display text-base font-bold text-white group-hover:text-pink-300 transition-colors leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-xs font-semibold text-pink-300 mt-1.5 flex items-center gap-1.5">
                    <span>{cert.issuer}</span>
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-blue-200 font-mono">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarIcon className="w-3.5 h-3.5 text-pink-300" />
                      <span>Diterbitkan: {cert.date || cert.year}</span>
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-blue-950/60 border border-blue-300/35 text-[11px] text-sky-200 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-blue-300/25 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                    <ShieldCheckIcon className="w-4 h-4" />
                    <span>Terverifikasi • {cert.year}</span>
                  </div>
                  {hasImage && (
                    <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-pink-300 group-hover:text-white transition-colors">
                      <ZoomInIcon className="w-3.5 h-3.5" />
                      <span>Perbesar</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {isOpen &&
        activeCert &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau sertifikat ${activeCert.title}`}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md" />
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl clay-modal overflow-hidden z-10 max-h-[92vh] flex flex-col animate-slide-up"
            >
              <div className="relative bg-slate-950/80 flex items-center justify-center">
                <img
                  src={activeCert.imageUrl}
                  alt={activeCert.title}
                  className="max-h-[66vh] w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Tutup pratinjau sertifikat"
                  className="group absolute top-3 right-3 w-10 h-10 rounded-full clay-btn-secondary flex items-center justify-center cursor-pointer"
                >
                  <CloseIcon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
                </button>

                {certifications.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((prev) =>
                          prev > 0 ? prev - 1 : certifications.length - 1
                        )
                      }
                      aria-label="Sertifikat sebelumnya"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full clay-btn-secondary flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeftIcon className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((prev) =>
                          prev < certifications.length - 1 ? prev + 1 : 0
                        )
                      }
                      aria-label="Sertifikat berikutnya"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full clay-btn-secondary flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRightIcon className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="clay-badge px-3 py-1 text-xs font-mono">
                    {activeCert.date || activeCert.year}
                  </span>
                  <span className="text-xs font-semibold text-pink-300">
                    {activeCert.issuer}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  {activeCert.title}
                </h3>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
