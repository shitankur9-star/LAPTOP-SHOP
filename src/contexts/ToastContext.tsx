import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface ToastState {
  id: number;
  title: string;
  message: string;
  visible: boolean;
}

interface ToastContextType {
  toast: ToastState | null;
  showToast: (title: string, message: string) => void;
  hideToast: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const hideToast = useCallback(() => {
    setToast((prev) => (prev ? { ...prev, visible: false } : null));
  }, []);

  const showToast = useCallback((title: string, message: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const id = Date.now();
    setToast({ id, title, message, visible: true });
    timerRef.current = setTimeout(() => {
      setToast((prev) => (prev?.id === id ? { ...prev, visible: false } : prev));
    }, 3500);
  }, []);

  return (
    <ToastContext.Provider value={{ toast, showToast, hideToast }}>
      {children}
      {/* Global Obsidian Cyber-Luxe Matrix Toast Overlay */}
      <div
        className={`fixed top-24 right-4 sm:right-8 z-[60] transition-all duration-300 pointer-events-none ${
          toast?.visible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0'
        }`}
        aria-live="polite"
      >
        {toast && (
          <div className="bg-surface-container-high/95 backdrop-blur-xl border border-primary-container/30 px-4 py-3 rounded-xl shadow-[0_10px_35px_rgba(0,242,254,0.25)] flex items-center gap-3 max-w-sm">
            <div className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-container shrink-0">
              <span className="material-symbols-outlined text-[18px]">verified</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline-sm text-[13px] text-primary font-bold truncate">
                {toast.title}
              </span>
              <span className="font-telemetry-data text-[11px] text-on-surface-variant line-clamp-2">
                {toast.message}
              </span>
            </div>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
