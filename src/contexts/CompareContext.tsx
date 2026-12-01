import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { LOCAL_STORAGE_KEYS } from '@/utils/constants';

export const DEFAULT_COMPARE_IDS = [
  'hp-victus-16-r1000',
  'asus-rog-zephyrus-g16',
  'lenovo-legion-pro-7i-gen9',
];

interface CompareContextType {
  compareIds: string[];
  setSlotProduct: (slotIndex: number, productId: string) => void;
  addToCompare: (productId: string) => { added: boolean; replaced: boolean };
  removeFromCompare: (productId: string) => void;
  isInCompare: (productId: string) => boolean;
  resetDefaults: () => void;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareIds, setCompareIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return DEFAULT_COMPARE_IDS;
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.COMPARE);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 3) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default 3 showroom contenders
    }
    return DEFAULT_COMPARE_IDS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.COMPARE, JSON.stringify(compareIds));
    } catch {
      // ignore storage errors
    }
  }, [compareIds]);

  const setSlotProduct = useCallback((slotIndex: number, productId: string) => {
    setCompareIds((prev) => {
      const next = [...prev];
      next[slotIndex] = productId;
      return next;
    });
  }, []);

  const addToCompare = useCallback((productId: string) => {
    let added = false;
    let replaced = false;
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev;
      }
      added = true;
      replaced = true;
      // Rotate slot 0 or keep 3 contenders active
      return [prev[1], prev[2], productId];
    });
    return { added, replaced };
  }, []);

  const removeFromCompare = useCallback((productId: string) => {
    setCompareIds((prev) => {
      const idx = prev.indexOf(productId);
      if (idx === -1) return prev;
      const fallback = DEFAULT_COMPARE_IDS.find((id) => !prev.includes(id)) || DEFAULT_COMPARE_IDS[idx];
      const next = [...prev];
      next[idx] = fallback;
      return next;
    });
  }, []);

  const isInCompare = useCallback(
    (productId: string) => compareIds.includes(productId),
    [compareIds]
  );

  const resetDefaults = useCallback(() => {
    setCompareIds(DEFAULT_COMPARE_IDS);
  }, []);

  return (
    <CompareContext.Provider
      value={{
        compareIds,
        setSlotProduct,
        addToCompare,
        removeFromCompare,
        isInCompare,
        resetDefaults,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return ctx;
}
