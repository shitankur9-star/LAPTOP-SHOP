import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchProducts, FALLBACK_LAPTOP_IMAGE } from '@/utils/productData';
import { formatPrice } from '@/utils/formatters';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) {
      return searchProducts('').slice(0, 5);
    }
    return searchProducts(query.trim()).slice(0, 6);
  }, [query]);

  if (!isOpen) return null;

  const handleSelectProduct = (id: string) => {
    onClose();
    navigate(`/products/${id}`);
  };

  const handleViewAll = (e: React.FormEvent) => {
    e.preventDefault();
    onClose();
    navigate(query.trim() ? `/products?search=${encodeURIComponent(query.trim())}` : '/products');
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-background/80 backdrop-blur-xl flex items-start justify-center pt-24 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Hardware Telemetry Search"
    >
      <div
        className="w-full max-w-2xl bg-surface-container-high border border-primary-container/30 rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleViewAll} className="flex items-center gap-3 px-4 py-3.5 border-b border-outline-variant/30 bg-surface-container-lowest">
          <span className="material-symbols-outlined text-primary-container text-[20px]">search</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hardware, GPUs, CPUs, chassis..."
            className="flex-1 bg-transparent border-0 outline-none font-telemetry-data text-telemetry-data text-on-surface placeholder:text-outline"
          />
          <kbd className="bg-surface-container-highest px-2 py-0.5 rounded text-outline text-[10px] font-mono">
            ESC
          </kbd>
        </form>

        <div className="p-3 max-h-96 overflow-y-auto space-y-1.5">
          <div className="px-2 py-1 flex items-center justify-between">
            <span className="font-telemetry-badge text-[10px] text-outline uppercase tracking-wider">
              {query.trim() ? `Matches (${results.length})` : 'Featured Showroom Rigs'}
            </span>
            <button
              type="button"
              onClick={handleViewAll}
              className="font-telemetry-badge text-[10px] text-primary-container hover:underline uppercase"
            >
              Open Full Catalog →
            </button>
          </div>

          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-telemetry-data text-telemetry-data text-on-surface-variant">
                No silicon matched "{query}".
              </p>
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectProduct(item.id)}
                className="w-full flex items-center gap-3 p-2.5 rounded-lg bg-surface-container-low/70 hover:bg-surface-container text-left transition-all border border-transparent hover:border-primary-container/30"
              >
                <img
                  src={item.images[0] || FALLBACK_LAPTOP_IMAGE}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_LAPTOP_IMAGE;
                  }}
                  className="w-14 h-10 object-cover rounded bg-surface-container-lowest shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-telemetry-badge text-[10px] text-secondary">{item.brand}</span>
                    <span className="font-headline-sm text-[14px] text-primary font-semibold truncate">
                      {item.name}
                    </span>
                  </div>
                  <p className="font-telemetry-data text-[11px] text-on-surface-variant truncate">
                    {item.processor} • {item.graphics} • {item.display}
                  </p>
                </div>
                <span className="font-telemetry-data text-[13px] text-primary-container font-bold shrink-0">
                  {formatPrice(item.discountedPrice)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
