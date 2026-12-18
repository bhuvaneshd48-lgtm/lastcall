import { Flame, QrCode, Store, TrendingUp, Users } from 'lucide-react';
import type { ConfirmedOrder, TabId } from '../types';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  activePass: ConfirmedOrder | null;
  onOpenPass: () => void;
}

const TABS: { id: TabId; label: string; shortLabel: string; icon: typeof Users }[] = [
  {
    id: 'customer',
    label: 'Customer App (Squad Drop)',
    shortLabel: 'Customer App',
    icon: Users,
  },
  {
    id: 'partner',
    label: 'Partner Outlet Portal',
    shortLabel: 'Partner Portal',
    icon: Store,
  },
  {
    id: 'investor',
    label: 'Investor & Porter Math',
    shortLabel: 'Investor Math',
    icon: TrendingUp,
  },
];

export function Navbar({ activeTab, onSelectTab, activePass, onOpenPass }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#1F2937] bg-[#0B0F19]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand Logo */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#F59E0B] shadow-lg shadow-orange-500/25">
              <Flame className="h-5 w-5 text-white" strokeWidth={2.4} />
              <span className="absolute -right-1 -top-1 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full border border-[#0B0F19] bg-[#10B981]" />
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-tight text-white">
                  Last<span className="text-[#FF6B00]">Call</span>
                </span>
                <span className="rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FF6B00]">
                  BLR Pilot
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-400">
                Closing-Hour Fresh Surplus &amp; Squad Drop
              </p>
            </div>
          </div>

          {activePass && (
            <button
              type="button"
              onClick={onOpenPass}
              className="flex items-center gap-1.5 rounded-full border border-[#10B981]/40 bg-[#10B981]/15 px-3 py-1.5 text-xs font-semibold text-[#10B981] transition hover:bg-[#10B981]/25 lg:hidden"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>QR Pass</span>
            </button>
          )}
        </div>

        {/* 3-Tab Role Switcher */}
        <nav
          aria-label="Demo role switcher"
          className="flex items-center gap-1 rounded-2xl border border-[#1F2937] bg-[#141B2D] p-1"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-all sm:flex-initial sm:px-4 sm:text-sm ${
                  isActive
                    ? 'bg-[#FF6B00] text-white shadow-md shadow-orange-500/25'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="hidden md:inline">{tab.label}</span>
                <span className="md:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Desktop Active QR Pass shortcut */}
        <div className="hidden items-center gap-3 lg:flex">
          {activePass ? (
            <button
              type="button"
              onClick={onOpenPass}
              className="flex items-center gap-2 rounded-xl border border-[#10B981]/40 bg-[#10B981]/15 px-3.5 py-2 text-xs font-bold text-[#10B981] transition hover:bg-[#10B981]/25"
            >
              <QrCode className="h-4 w-4" />
              <span>Pass: {activePass.squadId}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-[#1F2937] bg-[#141B2D] px-3 py-2 text-xs text-slate-400">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <span>Porter 2W Ready • ₹50 Flat</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
