import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Carousel3D from './Carousel3D';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  EyeIcon,
  ZoomInIcon,
} from './Icons';

export default function Designs({ designs = [], viewMode = 'carousel' }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const isOpen = lightboxIndex !== null && Boolean(designs[lightboxIndex]);
  const activeDesign = isOpen ? designs[lightboxIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev > 0 ? prev - 1 : designs.length - 1
        );
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev < designs.length - 1 ? prev + 1 : 0
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, designs.length]);

  const renderDesignCard = (design, idx) => (
    <article
      key={design.id ?? idx}
      role="button"
      tabIndex={0}
      aria-label={`Buka pratinjau ${design.title}`}
      onClick={() => setLightboxIndex(idx)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setLightboxIndex(idx);
        }
      }}
      className="clay-card flex h-full flex-col overflow-hidden group relative cursor-pointer"
    >
      <span className="specular-sweep" aria-hidden="true" />
      <div className="relative h-36 sm:h-44 w-full overflow-hidden bg-blue-950/60">
        <img
          src={design.imageUrl}
          alt={design.title}
          loading="lazy"
          draggable={false}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-blue-950/75 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5">
          <span className="clay-badge px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-mono">
            {design.category}
          </span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300 bg-blue-950/55 backdrop-blur-xs">
          <span className="min-h-[36px] px-3.5 py-1.5 rounded-full clay-btn-primary text-xs flex items-center gap-1.5">
            <EyeIcon className="w-3.5 h-3.5" />
            <span>Buka Lightbox</span>
          </span>
        </div>
      </div>

      <div className="p-3.5 sm:p-5 flex flex-col flex-grow justify-between">
        <div>
          <div className="text-[10px] sm:text-[11px] font-mono font-semibold text-pink-300 uppercase tracking-wider mb-1">
            {design.category}
          </div>
          <h3 className="font-display text-sm sm:text-lg font-bold text-white leading-snug group-hover:text-pink-300 transition-colors">
            {design.title}
          </h3>
          {design.description && (
            <p className="mt-1.5 text-xs sm:text-sm text-blue-100/85 leading-relaxed line-clamp-2">
              {design.description}
            </p>
          )}
        </div>

        <div className="mt-3.5 pt-3 border-t border-blue-300/25 flex items-center justify-between text-[11px] sm:text-xs font-mono">
          <span className="px-2.5 py-0.5 rounded-md bg-blue-950/60 border border-blue-300/35 text-sky-200">
            {design.tools || 'Figma · Canva'}
          </span>
          <span className="inline-flex items-center gap-1 font-bold text-pink-300">
            <ZoomInIcon className="w-3.5 h-3.5" />
            <span>Perbesar</span>
          </span>
        </div>
      </div>
    </article>
  );

  return (
    <>
      {viewMode === 'carousel' ? (
        <Carousel3D
          items={designs}
          ariaLabel="Carousel Karya Desain"
          renderItem={(design, idx) => renderDesignCard(design, idx)}
        />
      ) : (
        <div className="grid grid-cols-3 gap-8">
          {designs.map((design, idx) => renderDesignCard(design, idx))}
        </div>
      )}

      {/* Lightbox Modal (portaled to document.body so it stays full-screen outside scaled container) */}
      {isOpen && activeDesign && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau desain ${activeDesign.title}`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md" />
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl clay-modal overflow-hidden z-10 max-h-[90vh] flex flex-col animate-slide-up"
          >
            <div className="relative bg-blue-950/80 flex items-center justify-center">
              <img
                src={activeDesign.imageUrl}
                alt={activeDesign.title}
                className="max-h-[58vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Tutup pratinjau desain"
                className="group absolute top-4 right-4 w-10 h-10 rounded-full clay-btn-secondary flex items-center justify-center cursor-pointer"
              >
                <CloseIcon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
              </button>

              {designs.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev > 0 ? prev - 1 : designs.length - 1
                      )
                    }
                    aria-label="Karya desain sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full clay-btn-secondary flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeftIcon className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev < designs.length - 1 ? prev + 1 : 0
                      )
                    }
                    aria-label="Karya desain berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full clay-btn-secondary flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRightIcon className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="clay-badge px-3 py-1 text-xs font-mono">
                  {activeDesign.category}
                </span>
                {activeDesign.tools && (
                  <span className="px-3 py-1 rounded-lg bg-blue-950/60 border border-blue-300/35 text-xs font-mono text-pink-300">
                    {activeDesign.tools}
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                {activeDesign.title}
              </h3>
              {activeDesign.description && (
                <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                  {activeDesign.description}
                </p>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
