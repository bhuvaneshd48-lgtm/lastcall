import {
  Bike,
  CheckCircle2,
  Layers,
  Rocket,
  ShieldAlert,
  TrendingUp,
  Truck,
  Users,
  Zap,
} from 'lucide-react';
import { useState } from 'react';

const PRESET_SIZES = [
  { size: 1, label: '1 Box (Solo)' },
  { size: 5, label: '5 Boxes (Squad)' },
  { size: 12, label: '12 Boxes (Porter 2W Max)' },
  { size: 15, label: '15 Boxes (EV Switch)' },
  { size: 30, label: '30 Boxes (Porter 3W EV)' },
];

export function InvestorSimulator() {
  const [squadSize, setSquadSize] = useState<number>(5);

  const isSolo = squadSize === 1;
  const isEvMode = squadSize >= 15;
  const isMicroSquad = squadSize >= 2 && squadSize <= 4;

  // Unit economics calculations
  const customerPays = isSolo ? 129 : 99;
  const totalVehicleFare = isSolo ? 30 : isEvMode ? 180 : 50;
  const deliveryPerBox = Number((totalVehicleFare / squadSize).toFixed(1));
  const restaurantPayout = isSolo ? 75 : 65;
  const netMarginPerBox = Number(
    (customerPays - restaurantPayout - deliveryPerBox).toFixed(1)
  );

  const restaurantPct = Number(((restaurantPayout / customerPays) * 100).toFixed(1));
  const deliveryPct = Number(((deliveryPerBox / customerPays) * 100).toFixed(1));
  const marginPct = Number(((netMarginPerBox / customerPays) * 100).toFixed(1));

  // Total Drop Economics
  const batchGmv = customerPays * squadSize;
  const batchPorterCost = totalVehicleFare;
  const batchRestaurantPayout = restaurantPayout * squadSize;
  const batchNetContribution = Number((netMarginPerBox * squadSize).toFixed(0));

  const tierBadge = isSolo
    ? {
        title: 'Solo Checkout Mode',
        subtitle: '1 box • ₹129 customer pays • ₹30 single-drop delivery',
        color: 'border-slate-500/40 bg-slate-800/70 text-slate-200',
        vehicle: 'Single Rider (₹30)',
        Icon: Bike,
      }
    : isEvMode
    ? {
        title: 'Auto-Switched to Porter 3-Wheeler EV',
        subtitle: `₹180 flat EV fare ÷ ${squadSize} boxes = ₹${deliveryPerBox}/box delivery!`,
        color: 'border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]',
        vehicle: 'Porter 3W EV (₹180 Flat)',
        Icon: Zap,
      }
    : isMicroSquad
    ? {
        title: 'Micro-Squad Forming (Auto-Merge Active)',
        subtitle: `Porter 2W ₹50 flat ÷ ${squadSize} = ₹${deliveryPerBox}/box • Auto-merges at cutoff`,
        color: 'border-[#F59E0B]/50 bg-[#F59E0B]/15 text-[#FBBF24]',
        vehicle: 'Porter 2W + Gate Merge (₹50 Flat)',
        Icon: Users,
      }
    : {
        title: 'Squad Drop — Porter 2-Wheeler',
        subtitle: `₹50 flat ÷ ${squadSize} boxes = ₹${deliveryPerBox}/box • ₹99 all-in`,
        color: 'border-[#FF6B00]/50 bg-[#FF6B00]/15 text-[#FF6B00]',
        vehicle: 'Porter 2-Wheeler (₹50 Flat)',
        Icon: Truck,
      };

  const TierIcon = tierBadge.Icon;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-[#10B981]/10 px-3 py-1 text-xs font-bold text-[#10B981]">
            <TrendingUp className="h-3.5 w-3.5" />
            Live Unit Economics &amp; Porter Batching Engine
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            How LastCall Hits <span className="text-[#10B981]">24%–28%</span> Gross Margin on ₹99
            Meals
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Drag the Squad Size slider to watch Porter dispatch tier-switching &amp; contribution
            margin scale in real time.
          </p>
        </div>

        <div
          className={`flex items-center gap-3 rounded-2xl border px-4 py-3 ${tierBadge.color}`}
        >
          <TierIcon className="h-5 w-5 shrink-0" />
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider">{tierBadge.title}</p>
            <p className="text-xs opacity-90">{tierBadge.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Interactive Squad Size Slider Card */}
      <section className="mt-6 rounded-3xl border border-[#1F2937] bg-[#141B2D] p-6 shadow-xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Interactive Squad Size Simulator
            </span>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-mono text-4xl font-extrabold text-white">{squadSize}</span>
              <span className="text-sm font-semibold text-slate-300">
                {squadSize === 1 ? 'box (Solo Order)' : 'boxes in single Porter drop'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESET_SIZES.map((preset) => (
              <button
                key={preset.size}
                type="button"
                onClick={() => setSquadSize(preset.size)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  squadSize === preset.size
                    ? 'border-[#FF6B00] bg-[#FF6B00] text-white shadow-md shadow-orange-500/25'
                    : 'border-[#1F2937] bg-[#0B0F19] text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Slider */}
        <div className="mt-6">
          <input
            type="range"
            min={1}
            max={30}
            value={squadSize}
            onChange={(e) => setSquadSize(Number(e.target.value))}
            aria-label="Squad Size Slider"
            className="lastcall-slider w-full cursor-pointer"
            style={{
              background: `linear-gradient(to right, #FF6B00 0%, #FF6B00 ${
                ((squadSize - 1) / 29) * 100
              }%, #1F2937 ${((squadSize - 1) / 29) * 100}%, #1F2937 100%)`,
            }}
          />
          <div className="mt-2 flex justify-between font-mono text-[11px] font-semibold text-slate-400">
            <span>1 (Solo ₹129)</span>
            <span className="text-[#FF6B00]">5 (Porter 2W Squad)</span>
            <span className="text-[#10B981]">15 (Auto-Switch 3W EV)</span>
            <span className="text-[#10B981]">30 (₹6/box EV)</span>
          </div>
        </div>
      </section>

      {/* Dynamic KPI Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-[#1F2937] bg-[#141B2D] p-5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Customer Pays (All-In)
          </span>
          <p className="mt-2 font-mono text-3xl font-extrabold text-white">₹{customerPays}</p>
          <p className="mt-1 text-xs text-slate-400">
            {isSolo ? 'Includes ₹30 solo rider fee' : '₹0 delivery fee shown at checkout'}
          </p>
        </div>

        <div className="rounded-3xl border border-[#1F2937] bg-[#141B2D] p-5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Restaurant Payout / Box
          </span>
          <p className="mt-2 font-mono text-3xl font-extrabold text-[#F59E0B]">
            ₹{restaurantPayout}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {restaurantPct}% of ticket • Recovered vs ₹0 waste
          </p>
        </div>

        <div className="rounded-3xl border border-[#1F2937] bg-[#141B2D] p-5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Porter Delivery / Box
          </span>
          <p className="mt-2 font-mono text-3xl font-extrabold text-sky-400">
            ₹{deliveryPerBox}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {tierBadge.vehicle} ({deliveryPct}%)
          </p>
        </div>

        <div className="rounded-3xl border border-[#10B981]/40 bg-gradient-to-br from-[#10B981]/15 via-[#141B2D] to-[#141B2D] p-5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
            LastCall Net Margin / Box
          </span>
          <p className="mt-2 font-mono text-3xl font-extrabold text-[#10B981]">
            ₹{netMarginPerBox}
          </p>
          <p className="mt-1 text-xs font-semibold text-emerald-200/90">
            {marginPct}% Gross Margin • Zero CAC loop
          </p>
        </div>
      </div>

      {/* Visual Breakdown Bar per Box + Batch P&L */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Per Box Unit Breakdown Bar */}
        <div className="rounded-3xl border border-[#1F2937] bg-[#141B2D] p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-white">
              Per ₹{customerPays} {isSolo ? 'Solo' : 'Squad'} Box Economics Breakdown
            </h2>
            <span className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs font-bold text-slate-300">
              100% = ₹{customerPays}
            </span>
          </div>

          {/* Stacked Bar */}
          <div className="mt-5 flex h-11 w-full overflow-hidden rounded-2xl border border-[#1F2937] bg-[#0B0F19]">
            <div
              className="flex items-center justify-center bg-[#F59E0B] text-xs font-extrabold text-[#0B0F19] transition-all duration-300"
              style={{ width: `${restaurantPct}%` }}
              title={`Restaurant Payout: ₹${restaurantPayout} (${restaurantPct}%)`}
            >
              {restaurantPct}%
            </div>
            <div
              className="flex items-center justify-center bg-sky-500 text-xs font-extrabold text-[#0B0F19] transition-all duration-300"
              style={{ width: `${deliveryPct}%` }}
              title={`Porter Split Delivery: ₹${deliveryPerBox} (${deliveryPct}%)`}
            >
              {deliveryPct >= 7 ? `${deliveryPct}%` : ''}
            </div>
            <div
              className="flex items-center justify-center bg-[#10B981] text-xs font-extrabold text-[#052e16] transition-all duration-300"
              style={{ width: `${Math.max(0, 100 - restaurantPct - deliveryPct)}%` }}
              title={`LastCall Net Margin: ₹${netMarginPerBox} (${marginPct}%)`}
            >
              {marginPct}%
            </div>
          </div>

          {/* Legend Rows */}
          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between rounded-2xl border border-[#1F2937] bg-[#0B0F19] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="h-3.5 w-3.5 rounded-full bg-[#F59E0B]" />
                <div>
                  <p className="text-sm font-bold text-white">Restaurant Payout</p>
                  <p className="text-xs text-slate-400">
                    Covers food packaging + pure profit on sunk closing-hour inventory
                  </p>
                </div>
              </div>
              <div className="text-right font-mono">
                <p className="text-sm font-extrabold text-white">₹{restaurantPayout}</p>
                <p className="text-xs font-semibold text-[#F59E0B]">{restaurantPct}%</p>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-[#1F2937] bg-[#0B0F19] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="h-3.5 w-3.5 rounded-full bg-sky-500" />
                <div>
                  <p className="text-sm font-bold text-white">Porter Split Delivery</p>
                  <p className="text-xs text-slate-400">
                    {isSolo
                      ? 'Single point-to-point rider'
                      : `${isEvMode ? 'Porter 3W EV ₹180' : 'Porter 2W ₹50'} flat fare ÷ ${squadSize} boxes`}
                  </p>
                </div>
              </div>
              <div className="text-right font-mono">
                <p className="text-sm font-extrabold text-white">₹{deliveryPerBox}</p>
                <p className="text-xs font-semibold text-sky-400">{deliveryPct}%</p>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-[#10B981]/40 bg-[#10B981]/10 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="h-3.5 w-3.5 rounded-full bg-[#10B981]" />
                <div>
                  <p className="text-sm font-bold text-white">LastCall Net Margin</p>
                  <p className="text-xs text-emerald-200/80">
                    Contribution profit after logistics &amp; kitchen settlement
                  </p>
                </div>
              </div>
              <div className="text-right font-mono">
                <p className="text-sm font-extrabold text-[#10B981]">₹{netMarginPerBox}</p>
                <p className="text-xs font-bold text-[#10B981]">{marginPct}% Gross Margin</p>
              </div>
            </div>
          </div>
        </div>

        {/* Batch Drop P&L Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#1F2937] bg-[#141B2D] p-6 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#FF6B00]" />
              <h2 className="text-base font-extrabold text-white">
                Single Drop Batch P&amp;L ({squadSize}{' '}
                {squadSize === 1 ? 'Box' : 'Boxes'})
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              One WhatsApp link → One Porter pickup → One Gate handoff
            </p>

            <div className="mt-5 space-y-3 rounded-2xl border border-[#1F2937] bg-[#0B0F19] p-4 font-mono text-sm">
              <div className="flex justify-between">
                <span className="font-sans text-slate-400">Gross Order Value (GMV)</span>
                <span className="font-bold text-white">₹{batchGmv.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-slate-400">Restaurant Settlement</span>
                <span className="font-bold text-[#F59E0B]">
                  -₹{batchRestaurantPayout.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-slate-400">Porter Dispatch Payout</span>
                <span className="font-bold text-sky-400">-₹{batchPorterCost}</span>
              </div>
              <div className="flex justify-between border-t border-[#1F2937] pt-3 text-base">
                <span className="font-sans font-bold text-white">LastCall Net Profit</span>
                <span className="font-extrabold text-[#10B981]">
                  +₹{batchNetContribution.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-[#FF6B00]/30 bg-[#FF6B00]/10 p-4">
            <p className="text-xs font-bold text-[#FF6B00]">Scale Insight</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-200">
              Traditional delivery loses ₹35–₹45 on a ₹99 ticket. By batching 5–30 boxes onto a
              single Porter 2W/3W EV run, LastCall flips a negative-margin ticket into{' '}
              <strong className="text-white">{marginPct}% gross margin</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Summary Strip: Why Swiggy/Zomato Won't Copy & 90-Day Pilot */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#1F2937] bg-[#141B2D] p-6">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-5 w-5 text-[#FF6B00]" />
            <h3 className="text-base font-extrabold text-white">
              Why Swiggy / Zomato Won&apos;t Copy This
            </h3>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#1F2937] bg-[#0B0F19] p-3.5">
              <p className="text-xs font-bold text-white">1. Cannibalization Trap</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Offering ₹99 closing boxes cannibalizes their ₹280–₹400 full-price late-night AOV
                and 28% restaurant commissions.
              </p>
            </div>
            <div className="rounded-2xl border border-[#1F2937] bg-[#0B0F19] p-3.5">
              <p className="text-xs font-bold text-white">2. On-Demand Fleet Mismatch</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Their unit model optimizes 1-to-1 instant dispatch, whereas LastCall batches fixed
                4 PM &amp; 10:30 PM windows via Porter.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#10B981]/30 bg-gradient-to-br from-[#141B2D] to-[#10B981]/10 p-6">
          <div className="flex items-center gap-2.5">
            <Rocket className="h-5 w-5 text-[#10B981]" />
            <h3 className="text-base font-extrabold text-white">
              Yelahanka + Manyata 90-Day Pilot Plan
            </h3>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[#1F2937] bg-[#0B0F19]/90 p-3 text-center">
              <p className="font-mono text-xl font-extrabold text-white">25</p>
              <p className="mt-0.5 text-[11px] font-semibold text-slate-400">
                FSSAI Partner Kitchens
              </p>
            </div>
            <div className="rounded-2xl border border-[#1F2937] bg-[#0B0F19]/90 p-3 text-center">
              <p className="font-mono text-xl font-extrabold text-[#FF6B00]">600+</p>
              <p className="mt-0.5 text-[11px] font-semibold text-slate-400">
                Daily Boxes at Day 90
              </p>
            </div>
            <div className="rounded-2xl border border-[#1F2937] bg-[#0B0F19]/90 p-3 text-center">
              <p className="font-mono text-xl font-extrabold text-[#10B981]">₹4.3L</p>
              <p className="mt-0.5 text-[11px] font-semibold text-slate-400">
                Monthly Net Contribution
              </p>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
            <span>
              Hyper-dense drop hubs: BMSIT Hostels (4,200+ students) &amp; Manyata Tech Park
              (1.5L+ late-shift engineers).
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
