import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

export default function Carousel3D({
  items = [],
  ariaLabel = 'Carousel karya',
  renderItem,
}) {
  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const innerRefs = useRef([]);
  const rafRef = useRef(null);

  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    lastDx: 0,
    startScrollLeft: 0,
    startIndex: 0,
    dragged: false,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const updateTransforms = useCallback(() => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;

    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;

    let closestIdx = 0;
    let minDistance = Infinity;

    for (let i = 0; i < items.length; i += 1) {
      const slideEl = slideRefs.current[i];
      const innerEl = innerRefs.current[i];
      if (!slideEl || !innerEl) continue;

      const slideCenter = slideEl.offsetLeft + slideEl.offsetWidth / 2;
      const distance = slideCenter - trackCenter;
      const absDistance = Math.abs(distance);

      if (absDistance < minDistance) {
        minDistance = absDistance;
        closestIdx = i;
      }

      const step = Math.max(slideEl.offsetWidth, 1);
      const rawOffset = distance / step;
      const clamped = Math.max(-1.4, Math.min(1.4, rawOffset));
      const absOffset = Math.min(Math.abs(clamped), 1);

      if (reducedMotion) {
        innerEl.style.transform = 'none';
        innerEl.style.opacity = String(1 - absOffset * 0.35);
      } else {
        const scale = 1 - absOffset * 0.12;
        const rotateY = -clamped * 13;
        const translateZ = -absOffset * 20;
        const opacity = 1 - absOffset * 0.44;

        innerEl.style.transform = `perspective(1100px) translateZ(${translateZ.toFixed(
          1
        )}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        innerEl.style.opacity = opacity.toFixed(3);
      }
    }

    setActiveIndex((prev) => (prev !== closestIdx ? closestIdx : prev));
  }, [items.length]);

  const scheduleUpdate = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(updateTransforms);
  }, [updateTransforms]);

  const scrollToIndex = useCallback(
    (index, behavior = 'smooth') => {
      const track = trackRef.current;
      const targetIndex = Math.max(0, Math.min(items.length - 1, index));
      const slideEl = slideRefs.current[targetIndex];
      if (!track || !slideEl) return;

      const reducedMotion =
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      const targetLeft =
        slideEl.offsetLeft - (track.clientWidth - slideEl.offsetWidth) / 2;

      track.scrollTo({
        left: targetLeft,
        behavior: reducedMotion ? 'auto' : behavior,
      });
    },
    [items.length]
  );

  useEffect(() => {
    updateTransforms();
    const handleResize = () => scheduleUpdate();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateTransforms, scheduleUpdate]);

  const handleMouseDown = (event) => {
    if (event.button !== 0) return;
    if (event.target.closest('a, button')) return;
    const track = trackRef.current;
    if (!track) return;

    dragStateRef.current = {
      isDown: true,
      startX: event.clientX,
      lastDx: 0,
      startScrollLeft: track.scrollLeft,
      startIndex: activeIndex,
      dragged: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (event) => {
    const state = dragStateRef.current;
    const track = trackRef.current;
    if (!state.isDown || !track) return;

    const dx = event.clientX - state.startX;
    state.lastDx = dx;
    if (Math.abs(dx) > 6) {
      state.dragged = true;
    }
    if (state.dragged) {
      event.preventDefault();
      track.scrollLeft = state.startScrollLeft - dx;
    }
  };

  const finishMouseDrag = () => {
    const state = dragStateRef.current;
    if (!state.isDown) return;

    const wasDragged = state.dragged;
    const { lastDx, startIndex } = state;
    state.isDown = false;
    setIsDragging(false);

    if (wasDragged) {
      requestAnimationFrame(() => {
        const track = trackRef.current;
        const firstSlide = slideRefs.current[0];
        if (!track || !firstSlide) return;

        const slideWidth = firstSlide.offsetWidth || 320;
        let targetIdx = startIndex;

        if (Math.abs(lastDx) > slideWidth * 0.65) {
          const trackCenter = track.scrollLeft + track.clientWidth / 2;
          let best = Infinity;
          for (let i = 0; i < items.length; i += 1) {
            const el = slideRefs.current[i];
            if (!el) continue;
            const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - trackCenter);
            if (dist < best) {
              best = dist;
              targetIdx = i;
            }
          }
        } else if (lastDx < -45) {
          targetIdx = Math.min(items.length - 1, startIndex + 1);
        } else if (lastDx > 45) {
          targetIdx = Math.max(0, startIndex - 1);
        }

        scrollToIndex(targetIdx, 'smooth');
      });

      setTimeout(() => {
        dragStateRef.current.dragged = false;
      }, 60);
    }
  };

  const handleClickCapture = (event) => {
    if (dragStateRef.current.dragged) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToIndex(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToIndex(activeIndex + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      scrollToIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      scrollToIndex(items.length - 1);
    }
  };

  if (items.length === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative overflow-x-clip rounded-3xl py-2"
    >
      <div
        ref={trackRef}
        onScroll={scheduleUpdate}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={finishMouseDrag}
        onMouseLeave={finishMouseDrag}
        onClickCapture={handleClickCapture}
        style={{
          paddingInline: 'calc(50% - var(--carousel-card-w) / 2)',
          gap: 'var(--carousel-gap)',
        }}
        className={`no-scrollbar flex overflow-x-auto py-6 select-none ${
          isDragging
            ? 'cursor-grabbing snap-none'
            : 'cursor-grab snap-x snap-mandatory'
        }`}
      >
        {items.map((item, idx) => (
          <div
            key={item.id ?? idx}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} dari ${items.length}`}
            style={{
              flex: '0 0 var(--carousel-card-w)',
              width: 'var(--carousel-card-w)',
            }}
            className="snap-center snap-always"
          >
            <div
              ref={(el) => {
                innerRefs.current[idx] = el;
              }}
              className="h-full transition-[transform,opacity] duration-200 ease-out will-change-transform"
            >
              {renderItem(item, idx, idx === activeIndex)}
            </div>
          </div>
        ))}
      </div>

      {/* Kontrol Panah & Titik Indikator Claymorphism */}
      <div className="mt-4 flex items-center justify-center gap-4 px-4">
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Geser ke kartu sebelumnya"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full clay-btn-secondary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </button>

        <div
          className="flex items-center gap-2"
          role="group"
          aria-label="Indikator slide"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id ?? idx}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Tampilkan kartu ${idx + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-8 bg-gradient-to-r from-sky-400 to-sky-600 shadow-sm'
                    : 'w-2.5 bg-slate-300 dark:bg-slate-600 hover:bg-sky-400'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex + 1)}
          disabled={activeIndex === items.length - 1}
          aria-label="Geser ke kartu berikutnya"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full clay-btn-secondary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
