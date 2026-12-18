import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Lock,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Sparkles,
  Truck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { LOCATIONS } from '../data/mockOutlets';
import type { ConfirmedOrder, LocationId, SurplusOutlet } from '../types';

interface SquadDropModalProps {
  outlet: SurplusOutlet | null;
  location: LocationId;
  confirmedOrder: ConfirmedOrder | null;
  onClose: () => void;
  onSimulateJoin: (outletId: string) => void;
  onShareWhatsApp: (outlet: SurplusOutlet) => void;
  onPaySquadUpi: (outlet: SurplusOutlet) => void;
}

export function SquadDropModal({
  outlet,
  location,
  confirmedOrder,
  onClose,
  onSimulateJoin,
  onShareWhatsApp,
  onPaySquadUpi,
}: SquadDropModalProps) {
  const [copiedId, setCopiedId] = useState(false);

  if (!outlet && !confirmedOrder) return null;

  const locInfo = LOCATIONS[location];

  // Mode 2: Confirmed Order & Tamper-Seal QR Pickup Pass
  if (confirmedOrder) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
        <div className="animate-squad-pop relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#10B981]/50 bg-[#141B2D] shadow-2xl shadow-black/80">
          {/* Top Emerald Banner */}
          <div className="bg-gradient-to-r from-[#10B981]/25 via-[#10B981]/15 to-[#0B0F19] px-6 py-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#10B981] text-[#052e16] shadow-lg shadow-emerald-500/30">
                  <CheckCircle2 className="h-6 w-6" strokeWidth={2.5} />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#10B981]">
                    UPI Confirmed • Tamper-Seal Pass Active
                  </span>
                  <h2 className="text-xl font-extrabold text-white">
                    {confirmedOrder.mode === 'squad'
                      ? 'Squad Order Confirmed!'
                      : 'Solo Drop Confirmed!'}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close pass"
                className="rounded-xl bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Ticket / QR Pass Body */}
          <div className="space-y-4 p-6">
            <div className="rounded-2xl border border-[#1F2937] bg-[#0B0F19] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                    {confirmedOrder.outletName}
                  </p>
                  <h3 className="mt-0.5 text-base font-bold text-white">
                    {confirmedOrder.dishTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Paid ₹{confirmedOrder.amountPaid} via UPI • 1 Sealed Box Reserved
                  </p>
                </div>
                <span className="rounded-xl border border-[#10B981]/40 bg-[#10B981]/15 px-3 py-1 font-mono text-xs font-bold text-[#10B981]">
                  ₹{confirmedOrder.amountPaid} PAID
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#1F2937] pt-3 text-xs">
                <div>
                  <span className="text-slate-400">Squad ID</span>
                  <p className="mt-0.5 font-mono font-bold text-white">
                    {confirmedOrder.squadId}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400">Porter 2W ETA</span>
                  <p className="mt-0.5 font-bold text-[#F59E0B]">
                    {confirmedOrder.porterEta}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400">Drop Location</span>
                  <p className="mt-0.5 font-semibold text-slate-200">
                    {confirmedOrder.dropPoint}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400">Tamper-Seal ID</span>
                  <p className="mt-0.5 flex items-center gap-1 font-mono font-bold text-[#10B981]">
                    <Lock className="h-3 w-3" />
                    {confirmedOrder.sealCode}
                  </p>
                </div>
              </div>
            </div>

            {/* QR Pickup Pass */}
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#1F2937] bg-[#0B0F19] p-5 sm:flex-row">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-white p-2.5 shadow-inner">
                {/* Crisp deterministic SVG QR visual */}
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full text-[#0B0F19]"
                  aria-label="Pickup QR Code"
                >
                  <rect x="6" y="6" width="26" height="26" rx="4" fill="currentColor" />
                  <rect x="11" y="11" width="16" height="16" rx="2" fill="white" />
                  <rect x="15" y="15" width="8" height="8" rx="1" fill="currentColor" />

                  <rect x="68" y="6" width="26" height="26" rx="4" fill="currentColor" />
                  <rect x="73" y="11" width="16" height="16" rx="2" fill="white" />
                  <rect x="77" y="15" width="8" height="8" rx="1" fill="currentColor" />

                  <rect x="6" y="68" width="26" height="26" rx="4" fill="currentColor" />
                  <rect x="11" y="73" width="16" height="16" rx="2" fill="white" />
                  <rect x="15" y="77" width="8" height="8" rx="1" fill="currentColor" />

                  <rect x="40" y="10" width="8" height="8" fill="currentColor" />
                  <rect x="52" y="10" width="8" height="8" fill="currentColor" />
                  <rect x="40" y="24" width="16" height="6" fill="currentColor" />
                  <rect x="10" y="40" width="10" height="10" fill="currentColor" />
                  <rect x="26" y="40" width="8" height="20" fill="currentColor" />
                  <rect x="40" y="38" width="20" height="20" rx="3" fill="#FF6B00" />
                  <rect x="66" y="40" width="10" height="10" fill="currentColor" />
                  <rect x="82" y="40" width="10" height="18" fill="currentColor" />
                  <rect x="40" y="64" width="10" height="12" fill="currentColor" />
                  <rect x="56" y="64" width="16" height="8" fill="currentColor" />
                  <rect x="78" y="66" width="14" height="14" fill="currentColor" />
                  <rect x="42" y="82" width="14" height="10" fill="currentColor" />
                  <rect x="64" y="80" width="10" height="12" fill="currentColor" />
                  <rect x="82" y="84" width="10" height="8" fill="currentColor" />
                </svg>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#10B981]">
                  <QrCode className="h-3.5 w-3.5" />
                  Show at Porter Gate Drop
                </div>
                <p className="mt-2 text-sm font-bold text-white">
                  Order #{confirmedOrder.orderId}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Porter rider scans this QR at{' '}
                  <span className="font-semibold text-slate-200">
                    {confirmedOrder.dropPoint}
                  </span>{' '}
                  to verify your tamper-sealed box.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(
                      `LastCall Pass ${confirmedOrder.orderId} | Squad ${confirmedOrder.squadId} | Seal ${confirmedOrder.sealCode}`
                    );
                    setCopiedId(true);
                    setTimeout(() => setCopiedId(false), 1800);
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-[#1F2937] bg-[#141B2D] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500"
                >
                  {copiedId ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" />
                      <span className="text-[#10B981]">Pass Code Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Pickup Code</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-2xl bg-[#FF6B00] py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-[#e55f00]"
            >
              Done • Back to Live Drops
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!outlet) return null;

  const isSquadUnlocked = outlet.squadJoined >= outlet.squadTarget;
  const progressPct = Math.min(
    100,
    Math.round((outlet.squadJoined / outlet.squadTarget) * 100)
  );
  const porterSplitPerPerson = Math.ceil(50 / Math.max(1, outlet.squadJoined));
  const emptySlots = Math.max(0, outlet.squadTarget - outlet.squadJoined);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-4">
      <div className="animate-squad-pop relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-[#1F2937] bg-[#141B2D] shadow-2xl shadow-black/80 sm:rounded-3xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#1F2937] bg-[#141B2D]/95 px-6 py-4 backdrop-blur-xl">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                {outlet.outletName}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/40 bg-[#10B981]/10 px-2 py-0.5 text-[10px] font-bold text-[#10B981]">
                <ShieldCheck className="h-3 w-3" />
                FSSAI Verified
              </span>
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-white sm:text-xl">
              {outlet.dishTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Squad Drop modal"
            className="rounded-xl bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          {/* Celebratory Squad Unlocked Banner */}
          {isSquadUnlocked && (
            <div className="animate-squad-pop relative overflow-hidden rounded-2xl border border-[#10B981]/60 bg-gradient-to-r from-[#10B981]/25 via-[#10B981]/15 to-emerald-950/40 p-4">
              <div className="animate-shimmer pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B981] text-[#052e16] shadow-lg shadow-emerald-500/30">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold tracking-tight text-[#10B981]">
                    SQUAD UNLOCKED! ₹99 All-In Locked
                  </p>
                  <p className="text-xs text-emerald-100/90">
                    5/5 members reached • ₹0 individual delivery fee • Porter 2W queued for{' '}
                    {locInfo.shortLabel}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Live Hostel Squad Progress Bar */}
          <div className="rounded-2xl border border-[#1F2937] bg-[#0B0F19] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#FF6B00]" />
                <span className="text-sm font-bold text-white">
                  {outlet.squadJoined} / {outlet.squadTarget} Squad Members Joined
                </span>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  isSquadUnlocked
                    ? 'bg-[#10B981]/20 text-[#10B981]'
                    : 'bg-[#F59E0B]/15 text-[#F59E0B]'
                }`}
              >
                {isSquadUnlocked ? 'Goal Reached ✓' : `${emptySlots} spots left`}
              </span>
            </div>

            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#1F2937]">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isSquadUnlocked
                    ? 'bg-gradient-to-r from-[#10B981] to-emerald-400'
                    : 'bg-gradient-to-r from-[#FF6B00] to-[#F59E0B]'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Squad Member Avatars */}
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {outlet.squadMembers.map((member) => (
                <div
                  key={member.id}
                  className="animate-squad-pop flex items-center justify-between rounded-xl border border-[#1F2937] bg-[#141B2D] px-3 py-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold ${member.avatarColor}`}
                    >
                      {member.initials}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-white">{member.name}</p>
                      <p className="text-[10px] text-slate-400">{member.hostelTag}</p>
                    </div>
                  </div>
                  <span className="rounded-lg bg-[#10B981]/15 px-2 py-0.5 text-[11px] font-bold text-[#10B981]">
                    Paid ₹{member.paidAmount} via UPI ✓
                  </span>
                </div>
              ))}

              {Array.from({ length: emptySlots }).map((_, idx) => (
                <div
                  key={`empty-${idx}`}
                  className="flex items-center justify-between rounded-xl border border-dashed border-[#374151] bg-[#0B0F19]/50 px-3 py-2 text-xs text-slate-500"
                >
                  <span>Open Squad Slot #{outlet.squadJoined + idx + 1}</span>
                  <span className="text-[11px] font-medium text-slate-400">
                    Waiting...
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Porter Split Math Card + Auto-Merge Safety Net */}
          <div className="rounded-2xl border border-[#1F2937] bg-[#0B0F19] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#F59E0B]" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Live Porter Split Math
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/40 bg-[#10B981]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#10B981]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Auto-Merge Safety Net Active
              </span>
            </div>

            <div className="mt-3 flex flex-col justify-between gap-2 rounded-xl border border-[#1F2937] bg-[#141B2D] p-3.5 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-sm font-bold text-white">
                  Porter 2W Flat Fare ₹50 ÷ {outlet.squadJoined} ={' '}
                  <span className="text-[#10B981]">₹{porterSplitPerPerson}/person</span>
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {locInfo.autoMergeLabel}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-xs text-slate-500 line-through">
                  ₹50 solo delivery
                </span>
                <p className="text-xs font-bold text-[#10B981]">
                  You pay ₹99 all-in
                </p>
              </div>
            </div>
          </div>

          {/* 3 Interactive Stage Action Buttons */}
          <div className="space-y-2.5 pt-1">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                disabled={isSquadUnlocked}
                onClick={() => onSimulateJoin(outlet.id)}
                className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-xs font-bold transition ${
                  isSquadUnlocked
                    ? 'cursor-not-allowed border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]'
                    : 'border-[#F59E0B]/50 bg-[#F59E0B]/15 text-[#FBBF24] hover:bg-[#F59E0B]/25'
                }`}
              >
                <UserPlus className="h-4 w-4 shrink-0" />
                <span>
                  {isSquadUnlocked
                    ? 'Squad Full (5/5 Joined ✓)'
                    : '+ Simulate Roommate Joining (Demo)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onShareWhatsApp(outlet)}
                className="flex items-center justify-center gap-2 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/15 px-4 py-3 text-xs font-bold text-[#4ADE80] transition hover:bg-[#25D366]/25"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Share 1-Tap WhatsApp Link</span>
              </button>
            </div>

            <button
              type="button"
              disabled={outlet.boxesLeft <= 0}
              onClick={() => onPaySquadUpi(outlet)}
              className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#FF6B00] px-5 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-orange-500/30 transition hover:bg-[#e55f00] disabled:cursor-not-allowed disabled:bg-slate-700"
            >
              <span>Pay My ₹99 via UPI (Individual Split)</span>
              <span className="rounded-lg bg-black/25 px-2 py-0.5 text-xs font-semibold">
                {outlet.boxesLeft} boxes left
              </span>
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <Clock className="h-3.5 w-3.5 text-[#F59E0B]" />
              Porter arrives at {locInfo.porterEta} • 100% instant UPI refund if cancelled
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
