import {
  ArrowRight,
  Clock,
  Flame,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Utensils,
} from 'lucide-react';
import { useState } from 'react';
import { LOCATIONS } from '../data/mockOutlets';
import type {
  DropWindowId,
  FilterCategory,
  LocationId,
  SurplusOutlet,
} from '../types';

interface CustomerAppProps {
  outlets: SurplusOutlet[];
  location: LocationId;
  onToggleLocation: (loc: LocationId) => void;
  activeWindow: DropWindowId;
  onChangeWindow: (w: DropWindowId) => void;
  secondsLeft: number;
  onOpenSquadModal: (outlet: SurplusOutlet) => void;
  onSoloOrder: (outlet: SurplusOutlet) => void;
}

const CATEGORIES: FilterCategory[] = ['All', 'Non-Veg', 'Veg', 'Bakery', 'High-Protein'];

function formatCountdown(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function CustomerApp({
  outlets,
  location,
  onToggleLocation,
  activeWindow,
  onChangeWindow,
  secondsLeft,
  onOpenSquadModal,
  onSoloOrder,
}: CustomerAppProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const locInfo = LOCATIONS[location];

  const windowOutlets = outlets.filter(
    (o) => o.location === location && o.window === activeWindow
  );

  const filteredOutlets = windowOutlets.filter((o) => {
    if (selectedCategory === 'All') return true;
    return o.category === selectedCategory || o.secondaryTag === selectedCategory;
  });

  const totalBoxesAvailable = windowOutlets.reduce((acc, o) => acc + o.boxesLeft, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-5 sm:px-6">
      {/* Top Location & Live Window Bar */}
      <section className="rounded-3xl border border-[#1F2937] bg-[#141B2D]/90 p-4 shadow-xl shadow-black/30 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Location Pill + Live Pulsing Drop Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onToggleLocation(location === 'yelahanka' ? 'manyata' : 'yelahanka')
              }
              className="group flex items-center gap-2.5 rounded-2xl border border-[#1F2937] bg-[#0B0F19] px-3.5 py-2 text-left transition hover:border-[#FF6B00]/60"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#FF6B00]/15 text-[#FF6B00]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-white sm:text-sm">
                    {locInfo.label}
                  </span>
                  <span className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 transition group-hover:text-[#FF6B00]">
                    Switch
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Drop hub: {locInfo.dropPoint}
                </p>
              </div>
            </button>

            {/* Live Pulsing Timer Badge */}
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-3.5 py-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F59E0B] opacity-80" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
              </span>
              <span className="text-xs font-bold tracking-tight text-[#FBBF24] sm:text-sm">
                {activeWindow === 'night-1030pm'
                  ? '10:30 PM Late-Night Drop LIVE'
                  : '4:00 PM Bakery Drop LIVE'}
              </span>
              <span className="text-slate-500">•</span>
              <span className="flex items-center gap-1 font-mono text-xs font-bold text-white sm:text-sm">
                <Clock className="h-3.5 w-3.5 text-[#F59E0B]" />
                Closes in {formatCountdown(secondsLeft)}
              </span>
            </div>
          </div>

          {/* Window Toggle */}
          <div className="flex items-center gap-1.5 self-start rounded-2xl border border-[#1F2937] bg-[#0B0F19] p-1 lg:self-auto">
            <button
              type="button"
              onClick={() => onChangeWindow('bakery-4pm')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                activeWindow === 'bakery-4pm'
                  ? 'bg-[#FF6B00] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              4:00 PM Bakery Drop
            </button>
            <button
              type="button"
              onClick={() => onChangeWindow('night-1030pm')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                activeWindow === 'night-1030pm'
                  ? 'bg-[#FF6B00] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              10:30 PM Restaurant Drop
            </button>
          </div>
        </div>

        {/* Category Filter Pills + Live Drop Stats */}
        <div className="mt-4 flex flex-col gap-3 border-t border-[#1F2937] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? windowOutlets.length
                  : windowOutlets.filter(
                      (o) => o.category === category || o.secondaryTag === category
                    ).length;
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF6B00]'
                      : 'border-[#1F2937] bg-[#0B0F19] text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      isSelected
                        ? 'bg-[#FF6B00]/25 text-[#FF6B00]'
                        : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 font-semibold text-[#10B981]">
              <ShieldCheck className="h-3.5 w-3.5" />
              100% FSSAI &amp; Tamper-Seal Checked
            </span>
            <span className="font-medium text-slate-400">
              <strong className="text-white">{totalBoxesAvailable}</strong> confirmed boxes live
            </span>
          </div>
        </div>
      </section>

      {/* Value Banner */}
      <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#FF6B00]/25 bg-gradient-to-r from-[#FF6B00]/15 via-[#141B2D] to-[#10B981]/10 px-4 py-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00]/20 text-[#FF6B00]">
            <Sparkles className="h-4 w-4" />
          </div>
          <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
            <strong className="font-bold text-white">Squad Drop Magic:</strong> Split one{' '}
            <span className="font-semibold text-[#F59E0B]">₹50 Porter 2W</span> across 5
            hostel/tech-park peers → pay{' '}
            <span className="font-bold text-[#10B981]">₹99 all-in (₹0 delivery fee)</span>.
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 text-[11px] font-semibold text-[#10B981]">
          {locInfo.autoMergeLabel}
        </span>
      </div>

      {/* Confirmed Surplus Outlet Cards */}
      {filteredOutlets.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-[#1F2937] bg-[#141B2D]/60 p-12 text-center">
          <Utensils className="mx-auto h-10 w-10 text-slate-500" />
          <h3 className="mt-3 text-lg font-bold text-white">
            No {selectedCategory} boxes in this window yet
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Switch categories or publish a live drop from the Partner Outlet Portal tab.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="mt-4 rounded-xl bg-[#FF6B00] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#e55f00]"
          >
            Show All Outlets
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredOutlets.map((outlet) => {
            const isSquadUnlocked = outlet.squadJoined >= outlet.squadTarget;
            const progressPct = Math.min(
              100,
              Math.round((outlet.squadJoined / outlet.squadTarget) * 100)
            );
            const isSoldOut = outlet.boxesLeft <= 0;
            const imgFailed = failedImages[outlet.id];

            return (
              <article
                key={outlet.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-[#141B2D] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/50 ${
                  outlet.isNewMerchantDrop
                    ? 'border-[#FF6B00]/60 ring-1 ring-[#FF6B00]/30'
                    : 'border-[#1F2937] hover:border-slate-600'
                }`}
              >
                {/* Food Image Header */}
                <div
                  className={`relative h-48 w-full overflow-hidden bg-gradient-to-br ${outlet.fallbackGradient}`}
                >
                  {!imgFailed ? (
                    <img
                      src={outlet.imageUrl}
                      alt={outlet.dishTitle}
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [outlet.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-300">
                      <Utensils className="h-10 w-10 text-[#FF6B00]" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {outlet.category} Surplus Box
                      </span>
                    </div>
                  )}

                  {/* Dark gradient overlay for legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141B2D] via-black/25 to-black/50" />

                  {/* Top Badges */}
                  <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/50 bg-[#0B0F19]/85 px-2.5 py-1 text-[11px] font-bold text-[#10B981] backdrop-blur-md">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        FSSAI Verified ✓
                      </span>
                      {outlet.isNewMerchantDrop && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FF6B00] px-2.5 py-1 text-[11px] font-bold text-white shadow-md">
                          <Flame className="h-3 w-3" />
                          Just Dropped
                        </span>
                      )}
                    </div>

                    {/* Live Inventory Pill */}
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold backdrop-blur-md ${
                        isSoldOut
                          ? 'border-rose-500/40 bg-rose-950/85 text-rose-300'
                          : outlet.boxesLeft <= 5
                          ? 'border-[#F59E0B]/50 bg-[#0B0F19]/85 text-[#FBBF24]'
                          : 'border-white/15 bg-[#0B0F19]/85 text-white'
                      }`}
                    >
                      {!isSoldOut && (
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF6B00]" />
                      )}
                      {isSoldOut ? 'Sold Out' : `Only ${outlet.boxesLeft} boxes left`}
                    </span>
                  </div>

                  {/* Bottom Image Overlay Tags */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#0B0F19]/80 px-2 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-md">
                      <Lock className="h-3 w-3 text-[#10B981]" />
                      Tamper-Seal Guaranteed
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-lg border border-[#10B981]/40 bg-[#0B0F19]/85 px-2 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                      <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
                      <span>{outlet.freshnessRating.toFixed(1)}★</span>
                      <span className="text-slate-400">({outlet.reviewsCount})</span>
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold uppercase tracking-wider text-[#FF6B00]">
                      {outlet.outletName}
                    </span>
                    <span className="text-slate-400">
                      {outlet.distanceKm} km • {outlet.category}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-white">
                    {outlet.dishTitle}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {outlet.dishSubtitle}
                  </p>

                  {/* Mini Squad Progress Pill */}
                  <div className="mt-4 rounded-2xl border border-[#1F2937] bg-[#0B0F19]/80 p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 font-semibold text-slate-200">
                        <Users className="h-3.5 w-3.5 text-[#FF6B00]" />
                        {isSquadUnlocked
                          ? 'Squad Unlocked! (5/5 Ready)'
                          : `${outlet.squadJoined} / ${outlet.squadTarget} Squad Members Joined`}
                      </span>
                      <span
                        className={`font-bold ${
                          isSquadUnlocked ? 'text-[#10B981]' : 'text-[#F59E0B]'
                        }`}
                      >
                        {isSquadUnlocked ? '₹0 Delivery' : `${outlet.squadTarget - outlet.squadJoined} needed`}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1F2937]">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isSquadUnlocked ? 'bg-[#10B981]' : 'bg-gradient-to-r from-[#FF6B00] to-[#F59E0B]'
                        }`}
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Pricing Hierarchy */}
                  <div className="mt-4 flex items-end justify-between border-t border-[#1F2937] pt-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-500 line-through">
                          ₹{outlet.originalPrice}
                        </span>
                        <span className="rounded-md bg-white/5 px-1.5 py-0.5 text-[11px] font-semibold text-slate-300">
                          Solo: ₹{outlet.soloPrice}
                        </span>
                      </div>
                      <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-2xl font-extrabold tracking-tight text-white">
                          ₹{outlet.squadPrice}
                        </span>
                        <span className="text-xs font-bold text-[#10B981]">
                          Squad Drop all-in (₹0 delivery)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Interactive CTAs */}
                  <div className="mt-4 flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={isSoldOut}
                      onClick={() => onOpenSquadModal(outlet)}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-all ${
                        isSoldOut
                          ? 'cursor-not-allowed bg-slate-800 text-slate-500'
                          : isSquadUnlocked
                          ? 'bg-[#10B981] text-[#052e16] shadow-lg shadow-emerald-500/20 hover:bg-[#0ea572]'
                          : 'bg-[#FF6B00] text-white shadow-lg shadow-orange-500/25 hover:bg-[#e86000]'
                      }`}
                    >
                      <span>
                        {isSoldOut
                          ? 'Sold Out'
                          : isSquadUnlocked
                          ? 'Join Unlocked Squad ₹99'
                          : 'Join / Start Squad ₹99'}
                      </span>
                      {!isSoldOut && <ArrowRight className="h-4 w-4" />}
                    </button>

                    <button
                      type="button"
                      disabled={isSoldOut}
                      onClick={() => onSoloOrder(outlet)}
                      className={`rounded-2xl border px-3.5 py-3 text-xs font-bold transition ${
                        isSoldOut
                          ? 'cursor-not-allowed border-slate-800 text-slate-600'
                          : 'border-[#1F2937] bg-[#0B0F19] text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                      title="Instant solo checkout without waiting for a squad"
                    >
                      Solo ₹{outlet.soloPrice}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
