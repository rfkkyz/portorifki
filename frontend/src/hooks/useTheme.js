import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

const STORAGE_KEY = 'app_theme_mode';

function applyDomTheme(mode) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', mode === 'dark');
  root.style.colorScheme = mode;
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    return 'light';
  }
  return 'light';
}

export function useTheme() {
  const [theme, setThemeState] = useState(getInitialTheme);
  const themeRef = useRef(theme);
  const seqRef = useRef(0);
  const animRef = useRef(null);

  useEffect(() => {
    themeRef.current = theme;
    applyDomTheme(theme);
  }, [theme]);

  const setThemeWithTransition = useCallback((nextMode, origin) => {
    if (nextMode === themeRef.current) return;
    themeRef.current = nextMode;
    const seq = ++seqRef.current;

    if (animRef.current) {
      animRef.current.cancel();
      animRef.current = null;
    }

    const save = (val) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, val);
      } catch {
        // ignore
      }
    };

    const root = document.documentElement;
    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    if (!reducedMotion && typeof document.startViewTransition === 'function') {
      const x =
        typeof origin?.x === 'number' && Number.isFinite(origin.x)
          ? origin.x
          : window.innerWidth / 2;
      const y =
        typeof origin?.y === 'number' && Number.isFinite(origin.y)
          ? origin.y
          : window.innerHeight / 2;
      const maxRadius =
        Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        ) + 2;

      try {
        const vt = document.startViewTransition(() => {
          flushSync(() => {
            setThemeState(nextMode);
          });
          applyDomTheme(nextMode);
          save(nextMode);
        });

        vt.ready
          .then(() => {
            if (seqRef.current === seq) {
              animRef.current = root.animate(
                {
                  clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${maxRadius}px at ${x}px ${y}px)`,
                  ],
                },
                {
                  duration: 560,
                  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  fill: 'both',
                  pseudoElement: '::view-transition-new(root)',
                }
              );
            }
          })
          .catch(() => {});
        return;
      } catch {
        // fallback
      }
    }

    setThemeState(nextMode);
    applyDomTheme(nextMode);
    save(nextMode);
  }, []);

  const toggleTheme = useCallback(
    (origin) => {
      const next = themeRef.current === 'dark' ? 'light' : 'dark';
      setThemeWithTransition(next, origin);
    },
    [setThemeWithTransition]
  );

  return { theme, toggleTheme };
}
