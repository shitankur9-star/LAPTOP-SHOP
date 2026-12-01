import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCompare } from '@/contexts/CompareContext';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';
import {
  products,
  getProductById,
  getProductTelemetry,
  FALLBACK_LAPTOP_IMAGE,
} from '@/utils/productData';
import type { Product, ProductTelemetry } from '@/types/product';

type MetricProfile =
  | 'Standard Rigs'
  | 'Esports Focus (High Hz)'
  | 'Rendering & AI Heavy'
  | 'Thermal Torture Mode';

const METRIC_PROFILES: MetricProfile[] = [
  'Standard Rigs',
  'Esports Focus (High Hz)',
  'Rendering & AI Heavy',
  'Thermal Torture Mode',
];

const SLOT_THEMES = [
  {
    glow: 'bg-primary-container/10 group-hover:bg-primary-container/20',
    badgeBg: 'bg-primary-container/15 text-primary-container',
    imgHover: 'group-hover:shadow-[0_0_25px_rgba(0,242,254,0.15)]',
    chassisText: 'text-surface-tint',
    starColor: 'text-surface-tint',
    tierText: 'text-primary-container',
    emiText: 'text-surface-tint',
    ctaBg:
      'bg-gradient-to-r from-primary-container to-surface-tint hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] text-on-primary-fixed',
    valueText: 'text-primary',
    barBg: 'bg-gradient-to-r from-primary-container to-surface-tint',
    solidBarBg: 'bg-primary-container',
    subAccent: 'text-primary-container',
    ringColor: 'ring-primary-container',
  },
  {
    glow: 'bg-secondary-container/20 group-hover:bg-secondary-container/30',
    badgeBg: 'bg-secondary-container/30 text-secondary',
    imgHover: 'group-hover:shadow-[0_0_25px_rgba(221,183,255,0.15)]',
    chassisText: 'text-secondary',
    starColor: 'text-secondary',
    tierText: 'text-secondary',
    emiText: 'text-secondary',
    ctaBg:
      'bg-gradient-to-r from-secondary to-secondary-container hover:shadow-[0_0_20px_rgba(221,183,255,0.4)] text-on-secondary-fixed',
    valueText: 'text-secondary',
    barBg: 'bg-gradient-to-r from-secondary-fixed-dim to-secondary',
    solidBarBg: 'bg-secondary',
    subAccent: 'text-secondary',
    ringColor: 'ring-secondary',
  },
  {
    glow: 'bg-surface-tint/15 group-hover:bg-surface-tint/25',
    badgeBg: 'bg-surface-tint/15 text-surface-tint',
    imgHover: 'group-hover:shadow-[0_0_25px_rgba(0,220,230,0.15)]',
    chassisText: 'text-surface-tint',
    starColor: 'text-surface-tint',
    tierText: 'text-surface-tint',
    emiText: 'text-surface-tint',
    ctaBg:
      'bg-gradient-to-r from-surface-tint to-primary-container hover:shadow-[0_0_20px_rgba(0,220,230,0.4)] text-on-primary-fixed',
    valueText: 'text-surface-tint',
    barBg: 'bg-gradient-to-r from-surface-tint to-primary-container',
    solidBarBg: 'bg-surface-tint',
    subAccent: 'text-surface-tint',
    ringColor: 'ring-surface-tint',
  },
];

export function Compare() {
  const { compareIds, setSlotProduct, resetDefaults } = useCompare();
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();

  const [highlightDiffs, setHighlightDiffs] = useState(false);
  const [rawTelemetryMode, setRawTelemetryMode] = useState(true);
  const [activeProfile, setActiveProfile] = useState<MetricProfile>('Standard Rigs');
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [pinnedSlot, setPinnedSlot] = useState<number | null>(null);
  const [swapSlotIndex, setSwapSlotIndex] = useState<number | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Allow deep linking via ?slots=id1,id2,id3
  useEffect(() => {
    const slotsParam = searchParams.get('slots');
    if (slotsParam) {
      const ids = slotsParam.split(',').filter((id) => Boolean(getProductById(id)));
      ids.slice(0, 3).forEach((id, idx) => setSlotProduct(idx, id));
    }
  }, [searchParams, setSlotProduct]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const contenders: { product: Product; telemetry: ProductTelemetry }[] = useMemo(() => {
    return compareIds.map((id, index) => {
      const found = getProductById(id) || products[index] || products[0];
      return {
        product: found,
        telemetry: getProductTelemetry(found),
      };
    });
  }, [compareIds]);

  const maxCinebench = Math.max(...contenders.map((c) => c.telemetry.cinebenchR23), 1);
  const maxTimeSpy = Math.max(...contenders.map((c) => c.telemetry.timeSpyGpu), 1);

  const handleToggleDiffs = (checked: boolean) => {
    setHighlightDiffs(checked);
    showToast(
      checked ? 'Differences Highlighted' : 'Full Matrix Restored',
      checked
        ? 'Identical showroom features are now dimmed.'
        : 'All hardware metrics fully displayed.'
    );
  };

  const handleSelectProfile = (profile: MetricProfile) => {
    setActiveProfile(profile);
    setIsProfileMenuOpen(false);
    showToast(
      `Profile Applied: ${profile}`,
      `Telemetric sorting re-indexed for ${profile} criteria.`
    );
  };

  const handlePinSlot = (slotIdx: number) => {
    const nextPin = pinnedSlot === slotIdx ? null : slotIdx;
    setPinnedSlot(nextPin);
    if (nextPin !== null) {
      showToast(
        `Slot ${slotIdx + 1} Pinned`,
        `${contenders[slotIdx].product.name} flagged as active benchmark reference.`
      );
    } else {
      showToast('Reference Unpinned', 'All 3 contender slots unlocked.');
    }
  };

  const handleSwapCommit = (product: Product) => {
    if (swapSlotIndex === null) return;
    setSlotProduct(swapSlotIndex, product.id);
    showToast(
      `Slot ${swapSlotIndex + 1} Replaced`,
      `${product.name} (₹${product.discountedPrice.toLocaleString('en-IN')}) loaded into active slot.`
    );
    setSwapSlotIndex(null);
  };

  const handleAddToCart = (product: Product) => {
    addItem(product, 1, product.colors[0] || 'Obsidian');
    showToast(
      'Added to Cart',
      `${product.name} (₹${product.discountedPrice.toLocaleString('en-IN')}) reserved with zero-bloatware guarantee.`
    );
  };

  const handleExportPdf = () => {
    showToast(
      'Export Initiated',
      `Compiling PDF telemetry dossier for ${contenders.length} contenders...`
    );
    setTimeout(() => {
      window.print();
    }, 350);
  };

  const handleShareArena = () => {
    const shareUrl = `${window.location.origin}/compare?slots=${contenders
      .map((c) => c.product.id)
      .join(',')}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    showToast(
      'Link Copied to Clipboard',
      'Share this exact 3-way configuration with friends or colleagues.'
    );
  };

  const isRowSame = (values: string[]) => new Set(values).size <= 1;

  const rowDimClass = (same: boolean) =>
    highlightDiffs && same ? 'opacity-20 grayscale' : 'opacity-100';

  const sectionHighlight = (sectionKey: 'silicon' | 'display' | 'memory' | 'io') => {
    if (activeProfile === 'Esports Focus (High Hz)' && sectionKey === 'display') {
      return 'ring-1 ring-secondary/50 shadow-[0_0_30px_rgba(221,183,255,0.12)]';
    }
    if (activeProfile === 'Rendering & AI Heavy' && (sectionKey === 'silicon' || sectionKey === 'memory')) {
      return 'ring-1 ring-primary-container/50 shadow-[0_0_30px_rgba(0,242,254,0.12)]';
    }
    if (activeProfile === 'Thermal Torture Mode' && sectionKey === 'silicon') {
      return 'ring-1 ring-surface-tint/50 shadow-[0_0_30px_rgba(0,220,230,0.15)]';
    }
    return '';
  };

  return (
    <div className="flex flex-col w-full bg-background">
      {/* Breadcrumbs & Tactical Command Sub-Header */}
      <section className="w-full bg-surface-container-lowest/80 backdrop-blur-md px-4 sm:px-6 lg:px-margin py-space-md border-b border-white/[0.04]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2 font-telemetry-badge text-telemetry-badge text-outline uppercase tracking-widest">
              <Link to="/" className="hover:text-primary transition-colors">
                Showroom Vault
              </Link>
              <span>/</span>
              <span className="text-surface-tint">Silicon Comparison Arena</span>
              <span>/</span>
              <span className="px-2 py-0.5 rounded bg-primary-container/10 text-primary-container font-mono">
                3 / 4 SLOTS DEPLOYED
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-space-sm">
              <h1 className="font-headline-lg text-headline-xl-mobile sm:text-headline-lg text-primary font-bold tracking-tight">
                Real-Time Telemetry &amp; Spec Comparison
              </h1>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container/30 text-secondary font-telemetry-badge text-[10px] tracking-wider uppercase">
                Live Benchmarks 2025
              </span>
            </div>
          </div>

          {/* Tactical Controls */}
          <div className="flex flex-wrap items-center gap-space-sm no-print">
            {/* Highlight Differences Toggle */}
            <label className="flex items-center gap-space-xs bg-surface-container-low px-space-sm py-1.5 rounded-full cursor-pointer hover:bg-surface-container transition-all group select-none border border-white/[0.06]">
              <input
                className="sr-only"
                type="checkbox"
                checked={highlightDiffs}
                onChange={(e) => handleToggleDiffs(e.target.checked)}
              />
              <div
                className={`w-8 h-4 rounded-full transition-colors flex items-center p-0.5 ${
                  highlightDiffs ? 'bg-primary-container' : 'bg-surface-container-highest'
                }`}
              >
                <div
                  className={`w-3 h-3 rounded-full transition-transform ${
                    highlightDiffs
                      ? 'translate-x-4 bg-on-primary-fixed'
                      : 'translate-x-0 bg-outline'
                  }`}
                />
              </div>
              <span className="font-telemetry-data text-telemetry-data text-on-surface-variant group-hover:text-on-surface">
                Highlight Diffs
              </span>
            </label>

            {/* Benchmark Metric View Filter */}
            <div className="relative inline-block" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                className="flex items-center gap-space-xs bg-surface-container-low hover:bg-surface-container px-space-sm py-1.5 rounded-full text-on-surface font-label-action text-label-action transition-all border border-white/[0.06]"
              >
                <span className="material-symbols-outlined text-surface-tint text-[18px]">tune</span>
                <span>{activeProfile}</span>
                <span className="material-symbols-outlined text-[16px] text-outline">
                  expand_more
                </span>
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-surface-container-high border border-white/[0.1] rounded-xl shadow-[0_16px_36px_rgba(0,0,0,0.75)] p-space-xs z-50">
                  {METRIC_PROFILES.map((profile) => (
                    <button
                      key={profile}
                      type="button"
                      onClick={() => handleSelectProfile(profile)}
                      className={`w-full text-left px-space-sm py-1.5 rounded hover:bg-surface-container-highest font-telemetry-data text-[12px] flex items-center justify-between ${
                        activeProfile === profile ? 'text-on-surface' : 'text-on-surface-variant'
                      }`}
                    >
                      <span>{profile}</span>
                      {activeProfile === profile && (
                        <span className="material-symbols-outlined text-primary-container text-[14px]">
                          check
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Export PDF */}
            <button
              type="button"
              onClick={handleExportPdf}
              className="flex items-center gap-space-xs bg-surface-container-low hover:bg-surface-container px-space-sm py-1.5 rounded-full text-on-surface font-label-action text-label-action transition-all border border-white/[0.06]"
            >
              <span className="material-symbols-outlined text-[18px] text-primary-container">
                picture_as_pdf
              </span>
              <span className="hidden md:inline">Export PDF</span>
            </button>

            {/* Share Arena */}
            <button
              type="button"
              onClick={handleShareArena}
              className="flex items-center gap-space-xs bg-surface-container-low hover:bg-surface-container px-space-sm py-1.5 rounded-full text-on-surface font-label-action text-label-action transition-all border border-white/[0.06]"
            >
              <span className="material-symbols-outlined text-[18px] text-secondary">share</span>
              <span className="hidden md:inline">Share Arena</span>
            </button>

            {/* Reset Defaults */}
            <button
              type="button"
              onClick={() => {
                resetDefaults();
                setPinnedSlot(null);
                showToast('Arena Reset', 'Default 3 showroom contenders restored.');
              }}
              title="Reset to default showroom contenders"
              className="p-1.5 rounded-full bg-surface-container-low hover:bg-surface-container text-outline hover:text-primary border border-white/[0.06] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">restart_alt</span>
            </button>
          </div>
        </div>
      </section>

      {/* Sticky Comparison Contenders Grid Section */}
      <section className="w-full px-4 sm:px-6 lg:px-margin py-space-lg relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="lg:sticky lg:top-[104px] z-30 pt-space-xs pb-space-sm bg-background/95 backdrop-blur-xl transition-all">
            <div className="grid grid-cols-12 gap-space-sm items-stretch">
              {/* Column 0: Meta Label Anchor */}
              <div className="hidden lg:flex lg:col-span-3 flex-col justify-end p-space-md rounded-xl bg-surface-container-lowest/70 border border-white/[0.06]">
                <span className="font-telemetry-badge text-[10px] text-surface-tint tracking-widest uppercase mb-1">
                  CHASSIS MATRIX v4.2
                </span>
                <h2 className="font-headline-md text-headline-md text-primary font-bold leading-tight">
                  Comparative Silicon Arena
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Benchmarked under 24°C controlled showroom chamber ambient.
                </p>
                <div className="mt-space-md pt-space-xs border-t border-white/[0.06] flex items-center justify-between">
                  <span className="font-telemetry-badge text-[10px] text-outline">
                    TOGGLE BENCHMARKS:
                  </span>
                  <button
                    type="button"
                    onClick={() => setRawTelemetryMode((prev) => !prev)}
                    className="font-telemetry-badge text-[10px] text-primary-container hover:underline uppercase"
                  >
                    {rawTelemetryMode ? 'RAW DATA' : '% DELTA'}
                  </button>
                </div>
              </div>

              {/* 3 Contender Columns */}
              {contenders.map(({ product, telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                const isPinned = pinnedSlot === idx;

                return (
                  <div
                    key={`${product.id}-${idx}`}
                    className={`col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col bg-surface-container-low/90 backdrop-blur-xl rounded-xl p-space-md shadow-xl transition-all relative overflow-hidden group border ${
                      isPinned
                        ? `ring-2 ${theme.ringColor} scale-[1.01] border-primary-container/50`
                        : 'border-white/[0.08]'
                    }`}
                  >
                    <div
                      className={`absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl pointer-events-none transition-all ${theme.glow}`}
                    />

                    {/* Badges & Action Ribbon */}
                    <div className="flex items-center justify-between mb-space-xs relative z-10">
                      <span
                        className={`px-2 py-0.5 rounded font-telemetry-badge text-[10px] font-semibold uppercase ${theme.badgeBg}`}
                      >
                        {telemetry.badge}
                      </span>
                      <div className="flex items-center gap-1 no-print">
                        <button
                          type="button"
                          onClick={() => setSwapSlotIndex(idx)}
                          className="p-1 rounded hover:bg-surface-container-high text-outline hover:text-on-surface transition-colors"
                          title={`Swap Slot ${idx + 1}`}
                        >
                          <span className="material-symbols-outlined text-[16px]">sync_alt</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePinSlot(idx)}
                          className={`p-1 rounded hover:bg-surface-container-high transition-colors ${
                            isPinned ? theme.tierText : 'text-outline hover:text-primary-container'
                          }`}
                          title="Pin Machine"
                        >
                          <span className="material-symbols-outlined text-[16px]">push_pin</span>
                        </button>
                      </div>
                    </div>

                    {/* Image Asset */}
                    <Link
                      to={`/products/${product.id}`}
                      className={`relative w-full h-36 flex items-center justify-center overflow-hidden my-space-xs bg-surface-container-lowest/80 rounded-lg transition-all ${theme.imgHover}`}
                    >
                      <img
                        src={product.images[0] || FALLBACK_LAPTOP_IMAGE}
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_LAPTOP_IMAGE;
                        }}
                        className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                      />
                      <div
                        className={`absolute bottom-1 left-2 font-telemetry-badge text-[9px] ${theme.chassisText}`}
                      >
                        {telemetry.chassisColorTag}
                      </div>
                    </Link>

                    {/* Title & Spec Brief */}
                    <div className="flex flex-col gap-0.5 mt-space-xs">
                      <div className="flex items-center gap-1">
                        <span className="font-telemetry-badge text-[11px] text-secondary">
                          {telemetry.chassisLabel}
                        </span>
                        <span className="text-outline text-xs">•</span>
                        <span className="font-telemetry-data text-[11px] text-on-surface-variant">
                          {telemetry.releaseTag}
                        </span>
                      </div>
                      <Link
                        to={`/products/${product.id}`}
                        className="font-headline-sm text-[16px] text-primary font-bold truncate leading-snug hover:text-primary-container transition-colors"
                      >
                        {product.name}
                      </Link>
                      <p className="font-body-sm text-[12px] text-on-surface-variant truncate">
                        {telemetry.shortSpecs}
                      </p>
                    </div>

                    {/* Rating & Benchmark Badge */}
                    <div className="flex items-center justify-between mt-2 bg-surface-container-lowest/50 px-2 py-1 rounded">
                      <div className="flex items-center gap-1">
                        <span
                          className={`material-symbols-outlined text-[14px] ${theme.starColor}`}
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                        <span className="font-telemetry-data text-telemetry-data font-bold text-on-surface">
                          {product.rating}
                        </span>
                        <span className="font-telemetry-badge text-[10px] text-outline">
                          ({product.reviewCount} logs)
                        </span>
                      </div>
                      <span className={`font-telemetry-badge text-[10px] ${theme.tierText}`}>
                        {telemetry.tierLabel}
                      </span>
                    </div>

                    {/* Pricing Stack */}
                    <div className="mt-space-sm flex flex-col">
                      <div className="flex items-baseline gap-2">
                        <span className="font-headline-sm text-headline-sm text-primary font-bold">
                          ₹{product.discountedPrice.toLocaleString('en-IN')}
                        </span>
                        {product.originalPrice > product.discountedPrice && (
                          <span className="font-body-sm text-body-sm text-outline line-through">
                            ₹{product.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                        {product.discountPercentage > 0 && (
                          <span className="font-telemetry-badge text-[10px] text-secondary font-bold">
                            {product.discountPercentage}% OFF
                          </span>
                        )}
                      </div>
                      <span className={`font-telemetry-data text-[11px] truncate ${theme.emiText}`}>
                        {telemetry.emiText}
                      </span>
                    </div>

                    {/* Action CTAs */}
                    <div className="mt-space-sm grid grid-cols-2 gap-space-xs no-print">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className={`font-label-action text-[12px] py-1.5 rounded font-bold transition-all text-center ${theme.ctaBg}`}
                      >
                        Add to Cart
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            'Bench-Test Scheduled',
                            `${product.name} prepped in ${telemetry.benchBay}.`
                          )
                        }
                        className="bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-action text-[12px] py-1.5 rounded transition-all text-center"
                      >
                        Test Rig
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Specification Matrix Tables & Telemetry Arena */}
      <section className="w-full px-4 sm:px-6 lg:px-margin pb-space-2xl">
        <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
          {/* SECTION 1: COMPUTATION BENCHMARKS & SILICON POWER */}
          <div
            className={`flex flex-col bg-surface-container-low/70 backdrop-blur-xl rounded-xl overflow-hidden shadow-2xl border border-white/[0.07] transition-all ${sectionHighlight(
              'silicon'
            )}`}
          >
            <div className="px-space-md py-space-sm bg-surface-container-high/60 flex items-center justify-between gap-2">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary-container text-[20px]">
                  speed
                </span>
                <div className="flex flex-col">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    1. Silicon Telemetry &amp; Thermal Power (TGP)
                  </h3>
                  <span className="font-telemetry-badge text-[11px] text-on-surface-variant">
                    Validated via 3DMark Time Spy &amp; Cinebench R23 Showroom Lab Runs
                  </span>
                </div>
              </div>
              <span className="font-telemetry-badge text-telemetry-badge text-primary-fixed bg-surface-container px-2 py-1 rounded shrink-0">
                LAB ACCURACY ±1.2%
              </span>
            </div>

            {/* Cinebench R23 Multi-Core */}
            <div
              className={`grid grid-cols-12 p-space-md items-center hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => String(c.telemetry.cinebenchR23)))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Cinebench R23 (Multi-Core)
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Sustained CPU throughput
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                const pct = Math.round((telemetry.cinebenchR23 / maxCinebench) * 100);
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-1 pr-space-sm mb-3 sm:mb-0"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-telemetry-data text-telemetry-data font-bold ${theme.valueText}`}
                      >
                        {rawTelemetryMode
                          ? `${telemetry.cinebenchR23.toLocaleString('en-IN')} pts`
                          : `${pct}% of Peak`}
                      </span>
                      <span className={`font-telemetry-badge text-[10px] font-semibold ${theme.tierText}`}>
                        {telemetry.cinebenchDelta}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${theme.barBg}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      {telemetry.cinebenchSub}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* 3DMark Time Spy (GPU Score) */}
            <div
              className={`grid grid-cols-12 p-space-md items-center bg-surface-container-lowest/40 hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => String(c.telemetry.timeSpyGpu)))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  3DMark Time Spy (GPU Score)
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  DirectX 12 rasterization power
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                const pct = Math.round((telemetry.timeSpyGpu / maxTimeSpy) * 100);
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-1 pr-space-sm mb-3 sm:mb-0"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-telemetry-data text-telemetry-data font-bold ${theme.valueText}`}
                      >
                        {rawTelemetryMode
                          ? `${telemetry.timeSpyGpu.toLocaleString('en-IN')} pts`
                          : `${pct}% of Peak`}
                      </span>
                      <span className={`font-telemetry-badge text-[10px] ${theme.tierText}`}>
                        {telemetry.gpuTgpBadge}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${theme.solidBarBg}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      {telemetry.timeSpySub}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Central Processor (CPU) */}
            <div
              className={`grid grid-cols-12 p-space-md items-center hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => c.telemetry.cpuTitle))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Central Processor (CPU)
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Fabrication node &amp; clock ceilings
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-0.5 mb-2 sm:mb-0 pr-space-sm"
                  >
                    <span className={`font-telemetry-data text-[13px] font-bold ${theme.valueText}`}>
                      {telemetry.cpuTitle}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {telemetry.cpuNode}
                    </span>
                    <span className={`font-telemetry-badge text-[10px] ${theme.tierText}`}>
                      {telemetry.cpuClock}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Thermals & Acoustics under Full Load */}
            <div
              className={`grid grid-cols-12 p-space-md items-center bg-surface-container-lowest/40 hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => c.telemetry.thermalsDba))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Thermals &amp; Acoustics under Full Load
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Chamber dBA &amp; Cooling Design
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-1 mb-2 sm:mb-0 pr-space-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-telemetry-data text-telemetry-data font-bold ${theme.valueText}`}
                      >
                        {telemetry.thermalsDba}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded bg-surface-container font-telemetry-badge text-[10px] ${theme.tierText}`}
                      >
                        {telemetry.thermalsBadge}
                      </span>
                    </div>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      {telemetry.thermalsCooling}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 2: DISPLAY & VISUAL IMMERSION */}
          <div
            className={`flex flex-col bg-surface-container-low/70 backdrop-blur-xl rounded-xl overflow-hidden shadow-2xl border border-white/[0.07] transition-all ${sectionHighlight(
              'display'
            )}`}
          >
            <div className="px-space-md py-space-sm bg-surface-container-high/60 flex items-center justify-between gap-2">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-secondary text-[20px]">monitor</span>
                <div className="flex flex-col">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    2. Display, Refresh Rate &amp; Color Accuracy
                  </h3>
                  <span className="font-telemetry-badge text-[11px] text-on-surface-variant">
                    Spectrophotometer calibrated panel metrics
                  </span>
                </div>
              </div>
              <span className="font-telemetry-badge text-telemetry-badge text-secondary bg-surface-container px-2 py-1 rounded shrink-0">
                X-RITE VERIFIED
              </span>
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => c.telemetry.panelTitle))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Panel Dimensions &amp; Resolution
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Aspect ratio &amp; pixel density
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-0.5 mb-2 sm:mb-0 pr-space-sm"
                  >
                    <span className={`font-telemetry-data text-[13px] font-bold ${theme.valueText}`}>
                      {telemetry.panelTitle}
                    </span>
                    <span className="font-body-sm text-[12px] text-on-surface-variant">
                      {telemetry.panelDetail}
                    </span>
                    <span className={`font-telemetry-badge text-[10px] ${theme.tierText}`}>
                      {telemetry.panelSub}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center bg-surface-container-lowest/40 hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => `${c.telemetry.refreshHz}-${c.telemetry.nitsText}`))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Hz &amp; Nits Luminance
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Esports fluidity &amp; outdoor visibility
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-0.5 mb-2 sm:mb-0 pr-space-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`font-telemetry-data text-[13px] font-bold ${theme.valueText}`}>
                        {telemetry.refreshHz}
                      </span>
                      <span className="text-outline text-xs">/</span>
                      <span className="font-telemetry-data text-[13px] text-on-surface">
                        {telemetry.nitsText}
                      </span>
                    </div>
                    <span className={`font-body-sm text-[11px] ${theme.subAccent}`}>
                      {telemetry.displaySub}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => c.telemetry.gamutTitle))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Color Gamut Calibration
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Creator color grade certification
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-0.5 mb-2 sm:mb-0 pr-space-sm"
                  >
                    <span className={`font-telemetry-data text-[12px] font-bold ${theme.valueText}`}>
                      {telemetry.gamutTitle}
                    </span>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      {telemetry.gamutSub}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 3: MEMORY, STORAGE & UPGRADABILITY INDEX */}
          <div
            className={`flex flex-col bg-surface-container-low/70 backdrop-blur-xl rounded-xl overflow-hidden shadow-2xl border border-white/[0.07] transition-all ${sectionHighlight(
              'memory'
            )}`}
          >
            <div className="px-space-md py-space-sm bg-surface-container-high/60 flex items-center justify-between gap-2">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary-container text-[20px]">
                  memory
                </span>
                <div className="flex flex-col">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    3. Memory, NVMe Storage &amp; Upgradability Index
                  </h3>
                  <span className="font-telemetry-badge text-[11px] text-on-surface-variant">
                    Crucial showroom longevity &amp; customer modification rating
                  </span>
                </div>
              </div>
              <span className="font-telemetry-badge text-telemetry-badge text-primary-container bg-surface-container px-2 py-1 rounded shrink-0">
                UPGRADE BENCH READY
              </span>
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => c.telemetry.ramTitle))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Installed System RAM
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Frequency &amp; expansion headroom
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                const toneColor =
                  telemetry.ramExpandableTone === 'error'
                    ? 'text-error font-medium'
                    : telemetry.ramExpandableTone === 'tint'
                      ? 'text-surface-tint'
                      : 'text-primary-container';
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-0.5 mb-2 sm:mb-0 pr-space-sm"
                  >
                    <span className={`font-telemetry-data text-[13px] font-bold ${theme.valueText}`}>
                      {telemetry.ramTitle}
                    </span>
                    <span className={`font-body-sm text-[11px] ${toneColor}`}>
                      {telemetry.ramExpandable}
                    </span>
                    <span className="font-telemetry-badge text-[10px] text-outline">
                      {telemetry.ramSub}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center bg-surface-container-lowest/40 hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => c.telemetry.storageTitle))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  PCIe NVMe Gen4 Storage
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Speed &amp; auxiliary M.2 bay
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-0.5 mb-2 sm:mb-0 pr-space-sm"
                  >
                    <span className={`font-telemetry-data text-[13px] font-bold ${theme.valueText}`}>
                      {telemetry.storageTitle}
                    </span>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      {telemetry.storageRead}
                    </span>
                    <span className={`font-telemetry-badge text-[10px] ${theme.tierText}`}>
                      {telemetry.storageBay}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => c.telemetry.upgradabilityScore))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Ankur Upgradability Score
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Chassis access &amp; component freedom
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex items-center gap-2 mb-2 sm:mb-0 pr-space-sm"
                  >
                    <span className={`font-headline-md text-headline-md font-bold ${theme.valueText}`}>
                      {telemetry.upgradabilityScore}
                    </span>
                    <div className="flex flex-col">
                      <span className={`font-telemetry-badge text-[11px] font-semibold ${theme.tierText}`}>
                        {telemetry.upgradabilityTier}
                      </span>
                      <span className="font-body-sm text-[10px] text-on-surface-variant">
                        {telemetry.upgradabilitySub}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 4: CHASSIS I/O CONNECTIVITY & RAPID CHARGING */}
          <div
            className={`flex flex-col bg-surface-container-low/70 backdrop-blur-xl rounded-xl overflow-hidden shadow-2xl border border-white/[0.07] transition-all ${sectionHighlight(
              'io'
            )}`}
          >
            <div className="px-space-md py-space-sm bg-surface-container-high/60 flex items-center justify-between gap-2">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-surface-tint text-[20px]">cable</span>
                <div className="flex flex-col">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    4. Chassis I/O Connectivity &amp; Rapid Charging
                  </h3>
                  <span className="font-telemetry-badge text-[11px] text-on-surface-variant">
                    Physical interfaces, battery cell size and travel weights
                  </span>
                </div>
              </div>
              <span className="font-telemetry-badge text-telemetry-badge text-outline bg-surface-container px-2 py-1 rounded shrink-0">
                PORT TELEMETRY
              </span>
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => c.telemetry.ports.map((p) => p.label).join(',')))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  I/O Interface Array
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Ports &amp; external display hooks
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => (
                <div
                  key={idx}
                  className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-wrap gap-1 mb-2 sm:mb-0 pr-space-sm"
                >
                  {telemetry.ports.map((port) => (
                    <span
                      key={port.label}
                      className={`px-1.5 py-0.5 rounded font-telemetry-badge text-[10px] ${
                        port.highlight
                          ? idx === 1
                            ? 'bg-secondary-container/40 text-secondary'
                            : idx === 2
                              ? 'bg-surface-tint/20 text-surface-tint'
                              : 'bg-surface-container text-primary-container'
                          : 'bg-surface-container text-on-surface'
                      }`}
                    >
                      {port.label}
                    </span>
                  ))}
                </div>
              ))}
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center bg-surface-container-lowest/40 hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => c.telemetry.batteryTitle))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Battery &amp; Power Adapter
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Battery reserve &amp; fast-charge tech
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-0.5 mb-2 sm:mb-0 pr-space-sm"
                  >
                    <span className={`font-telemetry-data text-[13px] font-bold ${theme.valueText}`}>
                      {telemetry.batteryTitle}
                    </span>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      {telemetry.batteryCharge}
                    </span>
                    <span className={`font-telemetry-badge text-[10px] ${theme.tierText}`}>
                      {telemetry.batteryLife}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => c.telemetry.weightTitle))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Chassis Weight &amp; Thickness
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Portability assessment
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-0.5 mb-2 sm:mb-0 pr-space-sm"
                  >
                    <span className={`font-telemetry-data text-[13px] font-bold ${theme.valueText}`}>
                      {telemetry.weightTitle}
                    </span>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      {telemetry.weightSub}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 5: ANKUR'S SHOWROOM CONCIERGE & VIP INCLUSIONS */}
          <div className="flex flex-col bg-surface-container-low/70 backdrop-blur-xl rounded-xl overflow-hidden shadow-2xl border border-white/[0.07]">
            <div className="px-space-md py-space-sm bg-gradient-to-r from-primary-container/20 to-secondary-container/20 flex items-center justify-between gap-2">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary-fixed text-[20px]">
                  verified_user
                </span>
                <div className="flex flex-col">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    5. Ankur&apos;s Showroom Concierge &amp; VIP Inclusions
                  </h3>
                  <span className="font-telemetry-badge text-[11px] text-primary-fixed">
                    Complimentary white-glove hardware tuning with every purchase
                  </span>
                </div>
              </div>
              <span className="font-telemetry-badge text-telemetry-badge text-primary-container bg-surface-container-lowest px-2 py-1 rounded shrink-0">
                ALL INCLUDED FREE
              </span>
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                true
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Thermal Compound Upgrade
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Benchmarked drop: 4°C - 7°C
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => (
                <div
                  key={idx}
                  className="col-span-12 sm:col-span-4 lg:col-span-3 flex items-center gap-2 mb-2 sm:mb-0"
                >
                  <span className="material-symbols-outlined text-primary-container text-[18px]">
                    done_all
                  </span>
                  <span className="font-telemetry-data text-[12px] text-on-surface">
                    {telemetry.thermalPaste}
                  </span>
                </div>
              ))}
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center bg-surface-container-lowest/40 hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                true
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Zero-Bloatware Pre-Delivery
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Clean Windows 11 Pro image
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => (
                <div
                  key={idx}
                  className="col-span-12 sm:col-span-4 lg:col-span-3 flex items-center gap-2 mb-2 sm:mb-0"
                >
                  <span className="material-symbols-outlined text-primary-container text-[18px]">
                    check_circle
                  </span>
                  <span className="font-telemetry-data text-[12px] text-on-surface">
                    {telemetry.bloatwareStatus}
                  </span>
                </div>
              ))}
            </div>

            <div
              className={`grid grid-cols-12 p-space-md items-center hover:bg-surface-container-high/30 transition-all ${rowDimClass(
                isRowSame(contenders.map((c) => c.telemetry.warrantyTitle))
              )}`}
            >
              <div className="col-span-12 lg:col-span-3 flex flex-col mb-2 lg:mb-0">
                <span className="font-headline-sm text-[14px] text-on-surface font-semibold">
                  Walk-in Showroom Warranty
                </span>
                <span className="font-telemetry-data text-[11px] text-outline">
                  Priority 48-hour turn-around in BLR
                </span>
              </div>
              {contenders.map(({ telemetry }, idx) => {
                const theme = SLOT_THEMES[idx];
                return (
                  <div
                    key={idx}
                    className="col-span-12 sm:col-span-4 lg:col-span-3 flex flex-col gap-0.5 mb-2 sm:mb-0 pr-space-sm"
                  >
                    <span className={`font-telemetry-data text-[12px] font-bold ${theme.valueText}`}>
                      {telemetry.warrantyTitle}
                    </span>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      {telemetry.warrantySub}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Showroom Benchmarking Hotline & Concierge Banner */}
      <section className="w-full bg-surface-container-high/40 border-t border-outline-variant/20 px-4 sm:px-6 lg:px-margin py-space-xl">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-space-lg">
          <div className="flex items-center gap-space-md">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-container via-surface-tint to-secondary-container p-[1px] shrink-0">
              <div className="w-full h-full bg-surface-container-lowest rounded-2xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary-container text-[28px]">
                  hardware
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-headline-sm text-headline-sm text-primary font-bold">
                  Still Undecided on Thermals or TGP Wattage?
                </span>
                <span className="px-2 py-0.5 rounded bg-primary-container/20 text-primary-container font-telemetry-badge text-[10px]">
                  FREE APPOINTMENT
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                Book a complimentary 30-minute stress-testing session at our Bengaluru Tech Boulevard
                Showroom. Experience live FLIR thermal imaging, Cinebench runs, and sound meter tests
                with Ankur himself.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-space-sm shrink-0 no-print">
            <a
              className="flex items-center gap-2 bg-surface-container-low hover:bg-surface-container px-space-md py-2.5 rounded-full text-on-surface font-label-action text-label-action transition-all border border-white/[0.08]"
              href="tel:+919845078210"
            >
              <span className="material-symbols-outlined text-surface-tint text-[18px]">
                phone_in_talk
              </span>
              <span>+91 98450 78210</span>
            </a>
            <button
              type="button"
              onClick={() =>
                showToast(
                  'Concierge Booking Initiated',
                  'Showroom benchmark bay reserved. Expect confirmation WhatsApp within 10 mins.'
                )
              }
              className="bg-gradient-to-r from-primary-container via-surface-tint to-secondary text-on-primary-fixed font-label-action text-label-action px-space-lg py-2.5 rounded-full font-bold hover:shadow-[0_0_30px_rgba(0,242,254,0.4)] transition-all"
            >
              Schedule Hands-On Bench Test
            </button>
          </div>
        </div>
      </section>

      {/* Slot Switcher Modal */}
      {swapSlotIndex !== null && (
        <div
          className="fixed inset-0 z-[70] bg-background/80 backdrop-blur-xl flex items-center justify-center p-space-md"
          onClick={() => setSwapSlotIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Select Showroom Replacement"
        >
          <div
            className="bg-surface-container-high border border-white/[0.1] rounded-xl max-w-lg w-full p-space-lg shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-space-md">
              <div className="flex flex-col">
                <span className="font-telemetry-badge text-[10px] text-surface-tint uppercase tracking-wider">
                  CHASSIS REPLACEMENT • SLOT {swapSlotIndex + 1}
                </span>
                <h4 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Select Showroom Replacement
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSwapSlotIndex(null)}
                className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-highest flex items-center justify-center text-outline hover:text-on-surface transition-colors"
                aria-label="Close replacement modal"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="flex flex-col gap-space-xs max-h-80 overflow-y-auto pr-1">
              {products.map((item) => {
                const tel = getProductTelemetry(item);
                const isActive = compareIds[swapSlotIndex] === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSwapCommit(item)}
                    className={`flex items-center justify-between p-space-sm rounded-lg text-left transition-all border ${
                      isActive
                        ? 'bg-primary-container/15 border-primary-container/40'
                        : 'bg-surface-container-low hover:bg-surface-container border-transparent'
                    }`}
                  >
                    <div className="flex flex-col min-w-0 pr-3">
                      <span className="font-headline-sm text-[14px] text-primary font-bold truncate">
                        {item.name}
                      </span>
                      <span className="font-telemetry-data text-[11px] text-on-surface-variant truncate">
                        {tel.shortSpecs}
                      </span>
                    </div>
                    <span className="font-telemetry-data text-[12px] text-surface-tint font-bold shrink-0">
                      ₹{item.discountedPrice.toLocaleString('en-IN')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
