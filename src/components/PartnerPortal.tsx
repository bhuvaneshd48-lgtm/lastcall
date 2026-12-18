import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  IndianRupee,
  PackagePlus,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { LOCATIONS } from '../data/mockOutlets';
import type { BoxCategory, DropWindowId, LocationId, SurplusOutlet } from '../types';

interface PartnerPortalProps {
  location: LocationId;
  activeWindow: DropWindowId;
  recentMerchantDrops: SurplusOutlet[];
  onPublishDrop: (newDrop: {
    outletName: string;
    dishTitle: string;
    category: BoxCategory;
    originalPrice: number;
    boxesCount: number;
    dailyCapacity: number;
    location: LocationId;
    window: DropWindowId;
  }) => void;
  onJumpToCustomerFeed: () => void;
}

const BOX_TYPES: BoxCategory[] = ['Non-Veg', 'Veg', 'Bakery', 'High-Protein'];

const QUICK_PRESETS = [
  {
    label: 'Biryani Kitchen',
    outletName: 'Meghana Closing Kitchen',
    dishTitle: 'Boneless Chicken Biryani Surplus Box',
    category: 'Non-Veg' as BoxCategory,
    originalPrice: 280,
    boxesCount: 8,
  },
  {
    label: 'Bakery Batch',
    outletName: 'Belgian Waffle & Crumb',
    dishTitle: 'Midnight Waffle & Brownie Trio Box',
    category: 'Bakery' as BoxCategory,
    originalPrice: 240,
    boxesCount: 6,
  },
  {
    label: 'Protein Bowl',
    outletName: 'CalorieCraft Kitchen',
    dishTitle: '40g Protein Grilled Paneer & Quinoa Box',
    category: 'High-Protein' as BoxCategory,
    originalPrice: 260,
    boxesCount: 7,
  },
];

export function PartnerPortal({
  location,
  activeWindow,
  recentMerchantDrops,
  onPublishDrop,
  onJumpToCustomerFeed,
}: PartnerPortalProps) {
  const [outletName, setOutletName] = useState('Aroma Kitchen Yelahanka');
  const [dishTitle, setDishTitle] = useState('Chef Closing Surprise Meal Box');
  const [category, setCategory] = useState<BoxCategory>('Non-Veg');
  const [originalPrice, setOriginalPrice] = useState<number>(240);
  const [dailyCapacity, setDailyCapacity] = useState<number>(50);
  const [boxesCount, setBoxesCount] = useState<number>(8);
  const [targetLocation, setTargetLocation] = useState<LocationId>(location);
  const [targetWindow, setTargetWindow] = useState<DropWindowId>(activeWindow);
  const [capWarning, setCapWarning] = useState(false);

  const maxAllowedBoxes = Math.max(1, Math.floor(dailyCapacity * 0.2));
  const capacityRatioPct = Math.round((boxesCount / Math.max(1, dailyCapacity)) * 100);
  const extraRescuedValue = recentMerchantDrops.reduce(
    (sum, item) => sum + item.boxesLeft * 65,
    0
  );
  const totalRescuedToday = 4225 + extraRescuedValue;

  const handleBoxesChange = (val: number) => {
    const cleanVal = Math.max(1, val);
    if (cleanVal > maxAllowedBoxes) {
      setBoxesCount(maxAllowedBoxes);
      setCapWarning(true);
      setTimeout(() => setCapWarning(false), 2600);
    } else {
      setBoxesCount(cleanVal);
      setCapWarning(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!outletName.trim() || !dishTitle.trim()) return;

    onPublishDrop({
      outletName: outletName.trim(),
      dishTitle: dishTitle.trim(),
      category,
      originalPrice: Math.max(140, originalPrice),
      boxesCount: Math.min(boxesCount, maxAllowedBoxes),
      dailyCapacity,
      location: targetLocation,
      window: targetWindow,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6">
      {/* Top Partner Hero & KPIs */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-3 py-1 text-xs font-bold text-[#FF6B00]">
            <Store className="h-3.5 w-3.5" />
            15-Second Surplus Listing Portal
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Turn Closing-Hour Surplus into Guaranteed Cash
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Zero packaging headaches. One Porter rider collects all squad boxes in a single pickup.
          </p>
        </div>

        <button
          type="button"
          onClick={onJumpToCustomerFeed}
          className="inline-flex items-center gap-2 self-start rounded-2xl border border-[#1F2937] bg-[#141B2D] px-4 py-2.5 text-xs font-bold text-slate-200 transition hover:border-[#FF6B00]/60 hover:text-white sm:self-auto"
        >
          <span>View Live Customer Feed</span>
          <ArrowRight className="h-4 w-4 text-[#FF6B00]" />
        </button>
      </div>

      {/* Merchant KPI Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* KPI 1: Today's Waste Rescued */}
        <div className="rounded-3xl border border-[#10B981]/30 bg-gradient-to-br from-[#10B981]/15 via-[#141B2D] to-[#141B2D] p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
              Today&apos;s Waste Rescued
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10B981]/20 text-[#10B981]">
              <IndianRupee className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">
              ₹{totalRescuedToday.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-semibold text-[#10B981]">
              recovered instead of ₹0 trash
            </span>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
            <Trash2 className="h-3.5 w-3.5 text-slate-500" />
            <span>65 boxes diverted from landfill • ₹65 net payout/box</span>
          </p>
        </div>

        {/* KPI 2: Freshness Score */}
        <div className="rounded-3xl border border-[#1F2937] bg-[#141B2D] p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
              Freshness Score
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#F59E0B]">
              <Star className="h-5 w-5 fill-[#F59E0B]" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">4.7★</span>
            <span className="rounded-full bg-[#10B981]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#10B981]">
              Top Tier Kitchen
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Auto-delist threshold: <strong className="text-slate-200">4.2★</strong> • Tamper-seal
            audit passed
          </p>
        </div>

        {/* KPI 3: Quality Gaming Guard */}
        <div className="rounded-3xl border border-[#1F2937] bg-[#141B2D] p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Anti-Gaming Guardrail
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF6B00]/15 text-[#FF6B00]">
              <Award className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">Max 20%</span>
            <span className="text-xs font-semibold text-slate-300">
              of daily kitchen volume
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Prevents cheap cloud-kitchen abuse &amp; guarantees genuine closing surplus
          </p>
        </div>
      </div>

      {/* Main Content Split: 15-Second Publish Form + Live Merchant Feed */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Publish Confirmed Closing Surplus Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#1F2937] bg-[#141B2D] p-6 shadow-xl lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2937] pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF6B00] text-white">
                <PackagePlus className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-white">
                  Publish Confirmed Closing Surplus
                </h2>
                <p className="text-xs text-slate-400">
                  Takes &lt;15 seconds • Appears instantly on Tab 1 Customer Feed
                </p>
              </div>
            </div>

            {/* Quick Stage Presets */}
            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setOutletName(preset.outletName);
                    setDishTitle(preset.dishTitle);
                    setCategory(preset.category);
                    setOriginalPrice(preset.originalPrice);
                    setBoxesCount(Math.min(preset.boxesCount, maxAllowedBoxes));
                  }}
                  className="rounded-lg border border-[#1F2937] bg-[#0B0F19] px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:border-[#FF6B00]/50 hover:text-[#FF6B00]"
                >
                  + {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                Outlet Name
              </label>
              <input
                type="text"
                required
                value={outletName}
                onChange={(e) => setOutletName(e.target.value)}
                placeholder="e.g., Nizam's Biryani Kitchen"
                className="w-full rounded-xl border border-[#1F2937] bg-[#0B0F19] px-3.5 py-2.5 text-sm font-medium text-white outline-none transition focus:border-[#FF6B00]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                Surplus Box Title
              </label>
              <input
                type="text"
                required
                value={dishTitle}
                onChange={(e) => setDishTitle(e.target.value)}
                placeholder="e.g., Hyderabadi Chicken Biryani Box"
                className="w-full rounded-xl border border-[#1F2937] bg-[#0B0F19] px-3.5 py-2.5 text-sm font-medium text-white outline-none transition focus:border-[#FF6B00]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                Box Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {BOX_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setCategory(type)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      category === type
                        ? 'border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF6B00]'
                        : 'border-[#1F2937] bg-[#0B0F19] text-slate-400 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Original Menu Price (₹)
                </label>
                <input
                  type="number"
                  min={140}
                  max={600}
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#1F2937] bg-[#0B0F19] px-3.5 py-2.5 font-mono text-sm font-bold text-white outline-none transition focus:border-[#FF6B00]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Hub Zone
                  </label>
                  <select
                    value={targetLocation}
                    onChange={(e) => setTargetLocation(e.target.value as LocationId)}
                    className="w-full rounded-xl border border-[#1F2937] bg-[#0B0F19] px-2.5 py-2 text-xs font-semibold text-white outline-none focus:border-[#FF6B00]"
                  >
                    <option value="yelahanka">Yelahanka • BMSIT</option>
                    <option value="manyata">Manyata Tech Park</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Drop Window
                  </label>
                  <select
                    value={targetWindow}
                    onChange={(e) => setTargetWindow(e.target.value as DropWindowId)}
                    className="w-full rounded-xl border border-[#1F2937] bg-[#0B0F19] px-2.5 py-2 text-xs font-semibold text-white outline-none focus:border-[#FF6B00]"
                  >
                    <option value="night-1030pm">10:30 PM Night</option>
                    <option value="bakery-4pm">4:00 PM Bakery</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Enforced Max 20% Capacity Cap Control */}
          <div className="mt-5 rounded-2xl border border-[#1F2937] bg-[#0B0F19] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Surplus Boxes Count (Enforced 20% Cap)
                </span>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Daily kitchen volume:{' '}
                  <select
                    value={dailyCapacity}
                    onChange={(e) => {
                      const nextCap = Number(e.target.value);
                      setDailyCapacity(nextCap);
                      const nextMax = Math.max(1, Math.floor(nextCap * 0.2));
                      if (boxesCount > nextMax) setBoxesCount(nextMax);
                    }}
                    className="rounded border border-[#1F2937] bg-[#141B2D] px-1.5 py-0.5 font-semibold text-white outline-none"
                  >
                    <option value={30}>30 meals/day (Max 6)</option>
                    <option value={50}>50 meals/day (Max 10)</option>
                    <option value={80}>80 meals/day (Max 16)</option>
                  </select>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleBoxesChange(boxesCount - 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2937] bg-[#141B2D] font-bold text-white hover:border-slate-500"
                >
                  -
                </button>
                <span className="w-10 text-center font-mono text-base font-extrabold text-white">
                  {boxesCount}
                </span>
                <button
                  type="button"
                  onClick={() => handleBoxesChange(boxesCount + 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2937] bg-[#141B2D] font-bold text-white hover:border-slate-500"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-3">
              <div className="flex justify-between text-[11px] font-semibold">
                <span className="text-[#10B981]">
                  {capacityRatioPct}% of daily kitchen capacity ({boxesCount} / {maxAllowedBoxes}{' '}
                  max surplus)
                </span>
                <span className="text-slate-400">20% Hard Cap</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#1F2937]">
                <div
                  className={`h-full rounded-full transition-all ${
                    capacityRatioPct >= 20 ? 'bg-[#F59E0B]' : 'bg-[#10B981]'
                  }`}
                  style={{ width: `${Math.min(100, (boxesCount / maxAllowedBoxes) * 100)}%` }}
                />
              </div>
              {capWarning && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Max 20% Capacity Cap enforced! Capped at {maxAllowedBoxes} boxes to prevent
                  quality gaming.
                </p>
              )}
            </div>
          </div>

          {/* Payout Preview & Go Live CTA */}
          <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#10B981]/30 bg-[#10B981]/10 p-4 sm:flex-row">
            <div>
              <p className="text-xs font-semibold text-emerald-200">
                Guaranteed Merchant Settlement
              </p>
              <p className="text-lg font-extrabold text-white">
                ₹{(boxesCount * 65).toLocaleString('en-IN')}{' '}
                <span className="text-xs font-medium text-[#10B981]">
                  (₹65/box × {boxesCount} boxes • Instant T+1 UPI)
                </span>
              </p>
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF6B00] px-6 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-orange-500/30 transition hover:bg-[#e55f00] sm:w-auto"
            >
              <Flame className="h-4 w-4" />
              <span>Go Live Now</span>
            </button>
          </div>
        </form>

        {/* Right Side: Merchant Checklist & Newly Published Live Drops */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl border border-[#1F2937] bg-[#141B2D] p-6">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-white">
              <ShieldCheck className="h-5 w-5 text-[#10B981]" />
              Zero-Friction Partner Protocol
            </h3>
            <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>
                  <strong className="text-white">Single Batch Pickup:</strong> One Porter 2W rider
                  picks up 5–14 boxes together at cutoff — no counter congestion.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>
                  <strong className="text-white">Tamper-Seal Stickers Included:</strong> Branded
                  LastCall QR seals protect kitchen reputation &amp; FSSAI compliance.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>
                  <strong className="text-white">Zero Ad Spend:</strong> Hostel WhatsApp Squad loops
                  sell out closing inventory in under 18 minutes.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#1F2937] bg-[#141B2D] p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white">
                Published in This Session
              </h3>
              <span className="rounded-full bg-[#FF6B00]/15 px-2.5 py-0.5 text-xs font-bold text-[#FF6B00]">
                {recentMerchantDrops.length} Live
              </span>
            </div>

            {recentMerchantDrops.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-[#1F2937] bg-[#0B0F19]/60 p-6 text-center">
                <Sparkles className="mx-auto h-7 w-7 text-[#FF6B00]" />
                <p className="mt-2 text-xs font-semibold text-slate-300">
                  Click &ldquo;Go Live Now&rdquo; on the left to push a closing-hour surplus box
                  straight to Tab 1!
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {recentMerchantDrops.map((drop) => (
                  <div
                    key={drop.id}
                    className="animate-squad-pop rounded-2xl border border-[#10B981]/40 bg-[#0B0F19] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                          {drop.outletName}
                        </span>
                        <p className="text-sm font-bold text-white">{drop.dishTitle}</p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          {LOCATIONS[drop.location].shortLabel} •{' '}
                          {drop.window === 'night-1030pm' ? '10:30 PM Drop' : '4:00 PM Drop'}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/15 px-2 py-0.5 text-[10px] font-bold text-[#10B981]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
                        LIVE ({drop.boxesLeft} left)
                      </span>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={onJumpToCustomerFeed}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#FF6B00]/40 bg-[#FF6B00]/10 py-2.5 text-xs font-bold text-[#FF6B00] transition hover:bg-[#FF6B00]/20"
                >
                  <span>Inspect Live Card in Customer App</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
