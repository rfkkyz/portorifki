import { useEffect, useRef, useState } from 'react';

/**
 * Renders its children at a fixed canonical desktop width (`baseWidth`)
 * and proportionally scales the entire block down on narrower viewports
 * using `ResizeObserver` + `transform: scale(...)`, preserving 100%
 * identical desktop 2D placement and proportions on mobile.
 */
export default function DesktopScaleFrame({
  baseWidth = 1152,
  className = '',
  style,
  children,
}) {
  const wrapperRef = useRef(null);
  const innerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return undefined;

    const update = () => {
      const availableWidth = wrapper.clientWidth;
      if (!availableWidth) return;
      const nextScale = Math.min(1, availableWidth / baseWidth);
      setScale(nextScale);
      const naturalHeight = inner.offsetHeight;
      if (naturalHeight) {
        setHeight(Math.ceil(naturalHeight * nextScale));
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(wrapper);
    ro.observe(inner);
    window.addEventListener('resize', update);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [baseWidth]);

  return (
    <div
      ref={wrapperRef}
      className={`w-full mx-auto relative overflow-x-clip ${className}`}
      style={{
        maxWidth: `${baseWidth}px`,
        height: height ? `${height}px` : undefined,
        ...style,
      }}
    >
      <div
        ref={innerRef}
        style={{
          width: `${baseWidth}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        {children}
      </div>
    </div>
  );
}
