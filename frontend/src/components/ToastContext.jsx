import { createContext, useCallback, useContext, useRef, useState } from 'react';
import {
  CheckCircleIcon,
  CloseIcon,
  InfoIcon,
  TriangleAlertIcon,
} from './Icons';

const ToastContext = createContext(null);

const TOAST_STYLES = {
  success: {
    icon: CheckCircleIcon,
    iconBox: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
    accentBar: 'bg-emerald-400',
  },
  info: {
    icon: InfoIcon,
    iconBox: 'bg-sky-500/20 text-sky-200 border-sky-300/40',
    accentBar: 'bg-sky-400',
  },
  error: {
    icon: TriangleAlertIcon,
    iconBox: 'bg-rose-500/20 text-rose-300 border-rose-400/40',
    accentBar: 'bg-rose-400',
  },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (type, title, message, duration = 4200) => {
      const id = ++idRef.current;
      setToasts((prev) => [...prev.slice(-3), { id, type, title, message }]);
      if (duration > 0) {
        window.setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
      return id;
    },
    [dismissToast]
  );

  const toast = {
    success: (title, message, duration) =>
      pushToast('success', title, message, duration),
    info: (title, message, duration) =>
      pushToast('info', title, message, duration),
    error: (title, message, duration) =>
      pushToast('error', title, message, duration),
  };

  return (
    <ToastContext.Provider value={{ toast, dismissToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[380px] z-[80] flex flex-col gap-3 pointer-events-none"
      >
        {toasts.map((item) => {
          const style = TOAST_STYLES[item.type] || TOAST_STYLES.info;
          const IconComp = style.icon;
          return (
            <div
              key={item.id}
              role="status"
              className="pointer-events-auto relative overflow-hidden clay-modal p-4 animate-slide-up flex items-start gap-3.5"
            >
              <span
                className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full ${style.accentBar}`}
                aria-hidden="true"
              />
              <div
                className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${style.iconBox}`}
              >
                <IconComp className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0 pt-0.5">
                <p className="text-sm font-bold text-white leading-snug">
                  {item.title}
                </p>
                {item.message && (
                  <p className="text-xs text-blue-100/85 mt-1 leading-relaxed">
                    {item.message}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(item.id)}
                aria-label="Tutup notifikasi"
                className="group w-8 h-8 rounded-full flex items-center justify-center text-blue-200 hover:text-white hover:bg-blue-800/50 transition-colors cursor-pointer shrink-0"
              >
                <CloseIcon className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast harus digunakan di dalam ToastProvider');
  }
  return ctx;
}
