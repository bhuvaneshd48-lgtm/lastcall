import { useCallback, useEffect, useState } from 'react';
import { CustomerApp } from './components/CustomerApp';
import { InvestorSimulator } from './components/InvestorSimulator';
import { Navbar } from './components/Navbar';
import { PartnerPortal } from './components/PartnerPortal';
import { SquadDropModal } from './components/SquadDropModal';
import { ToastContainer } from './components/ToastContainer';
import {
  BASE_SQUAD_MEMBERS,
  INITIAL_OUTLETS,
  LOCATIONS,
  SIMULATED_ROOMMATES,
} from './data/mockOutlets';
import type {
  BoxCategory,
  ConfirmedOrder,
  DropWindowId,
  LocationId,
  SurplusOutlet,
  TabId,
  ToastItem,
} from './types';

const CATEGORY_IMAGES: Record<BoxCategory, string> = {
  'Non-Veg':
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
  Veg: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80',
  Bakery:
    'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
  'High-Protein':
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
};

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('customer');
  const [location, setLocation] = useState<LocationId>('yelahanka');
  const [activeWindow, setActiveWindow] = useState<DropWindowId>('night-1030pm');
  const [outlets, setOutlets] = useState<SurplusOutlet[]>(INITIAL_OUTLETS);
  const [secondsLeft, setSecondsLeft] = useState<number>(27 * 60 + 42); // 27:42

  const [selectedOutletId, setSelectedOutletId] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);
  const [activePass, setActivePass] = useState<ConfirmedOrder | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Live ticking countdown timer
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 27 * 60 + 42));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const addToast = useCallback(
    (title: string, description: string, variant: ToastItem['variant'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleToggleLocation = (nextLoc: LocationId) => {
    setLocation(nextLoc);
    addToast(
      `Switched hub to ${LOCATIONS[nextLoc].shortLabel}`,
      `Showing live closing surplus & Porter gate drops for ${LOCATIONS[nextLoc].dropPoint}.`,
      'info'
    );
  };

  const handleChangeWindow = (nextWindow: DropWindowId) => {
    setActiveWindow(nextWindow);
    setSecondsLeft(nextWindow === 'night-1030pm' ? 27 * 60 + 42 : 19 * 60 + 18);
    addToast(
      nextWindow === 'night-1030pm'
        ? '10:30 PM Late-Night Restaurant Drop'
        : '4:00 PM Bakery & Cafe Drop',
      'Live inventory & Porter split pricing updated.',
      'info'
    );
  };

  const handleSimulateJoin = (outletId: string) => {
    let unlockedNow = false;
    let joinedName = 'Roommate';

    setOutlets((prev) =>
      prev.map((o) => {
        if (o.id !== outletId || o.squadJoined >= o.squadTarget) return o;
        const nextJoined = o.squadJoined + 1;
        const nextRoommateIdx = Math.max(0, nextJoined - 4);
        const nextMember =
          SIMULATED_ROOMMATES[nextRoommateIdx] ?? {
            id: `sim-${Date.now()}`,
            name: 'Siddharth',
            initials: 'SI',
            avatarColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
            paidAmount: 99,
            hostelTag: 'Block C • 205',
          };

        joinedName = nextMember.name;
        if (nextJoined >= o.squadTarget) {
          unlockedNow = true;
        }

        return {
          ...o,
          squadJoined: nextJoined,
          squadMembers: [...o.squadMembers, nextMember],
        };
      })
    );

    if (unlockedNow) {
      addToast(
        'SQUAD UNLOCKED! ₹99 All-In Locked',
        `${joinedName} paid ₹99 via UPI! 5/5 squad reached — ₹0 delivery fee locked.`,
        'success'
      );
    } else {
      addToast(
        `${joinedName} joined the Squad!`,
        'Paid ₹99 via UPI ✓ • Only 1 more roommate needed to unlock 5/5.',
        'info'
      );
    }
  };

  const handleShareWhatsApp = (outlet: SurplusOutlet) => {
    const spotsLeft = Math.max(1, outlet.squadTarget - outlet.squadJoined);
    const shareMsg = `🔥 LastCall ${LOCATIONS[location].shortLabel}: ${outlet.dishTitle} from ${outlet.outletName} for ₹99 all-in (was ₹${outlet.originalPrice})! ${outlet.squadJoined}/5 joined — need ${spotsLeft} more for ₹0 Porter delivery. Tap to pay your ₹99 UPI split: https://lastcall.blr/squad/${outlet.id}`;

    navigator.clipboard?.writeText(shareMsg);
    addToast(
      'WhatsApp Squad Invite Ready ✓',
      `"${outlet.dishTitle} @ ₹99 all-in (${outlet.squadJoined}/5 joined) — tap to claim!" copied for hostel group.`,
      'whatsapp'
    );
  };

  const completeOrder = (outlet: SurplusOutlet, mode: 'squad' | 'solo') => {
    if (outlet.boxesLeft <= 0) return;

    const nextSquadJoined =
      mode === 'squad'
        ? Math.min(outlet.squadTarget, outlet.squadJoined + 1)
        : outlet.squadJoined;

    setOutlets((prev) =>
      prev.map((o) => {
        if (o.id !== outlet.id) return o;
        const alreadyHasYou = o.squadMembers.some((m) => m.isDemoUser);
        const updatedMembers =
          mode === 'squad' && !alreadyHasYou && o.squadJoined < o.squadTarget
            ? [
                ...o.squadMembers,
                {
                  id: 'you-demo',
                  name: 'You (Hostel Peer)',
                  initials: 'YO',
                  avatarColor: 'bg-[#FF6B00]/25 text-[#FF6B00] border-[#FF6B00]/50',
                  paidAmount: 99,
                  hostelTag: LOCATIONS[location].shortLabel,
                  isDemoUser: true,
                },
              ]
            : o.squadMembers;

        return {
          ...o,
          boxesLeft: Math.max(0, o.boxesLeft - 1),
          squadJoined: nextSquadJoined,
          squadMembers: updatedMembers,
        };
      })
    );

    const locInfo = LOCATIONS[location];
    const order: ConfirmedOrder = {
      orderId: `LC-${Math.floor(1000 + Math.random() * 9000)}`,
      squadId:
        mode === 'squad'
          ? `LC-${location === 'yelahanka' ? 'BMS' : 'MTP'}-${Math.floor(300 + Math.random() * 699)}`
          : `SOLO-${Math.floor(100 + Math.random() * 899)}`,
      outletId: outlet.id,
      outletName: outlet.outletName,
      dishTitle: outlet.dishTitle,
      locationLabel: locInfo.shortLabel,
      amountPaid: mode === 'squad' ? outlet.squadPrice : outlet.soloPrice,
      mode,
      porterEta: locInfo.porterEta,
      dropPoint: locInfo.dropPoint,
      sealCode: `TS-${Math.floor(1000 + Math.random() * 8999)}-OK`,
      squadCount: nextSquadJoined,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setConfirmedOrder(order);
    setActivePass(order);
    setSelectedOutletId(null);

    addToast(
      `₹${order.amountPaid} UPI Confirmed!`,
      `Reserved 1 tamper-sealed box from ${outlet.outletName}. QR Pickup Pass generated.`,
      'success'
    );
  };

  const handlePublishDrop = (newDrop: {
    outletName: string;
    dishTitle: string;
    category: BoxCategory;
    originalPrice: number;
    boxesCount: number;
    dailyCapacity: number;
    location: LocationId;
    window: DropWindowId;
  }) => {
    const newOutlet: SurplusOutlet = {
      id: `merchant-${Date.now()}`,
      outletName: newDrop.outletName,
      dishTitle: newDrop.dishTitle,
      dishSubtitle: `Closing-hour fresh batch (${newDrop.category}) • Verified max 20% surplus cap`,
      category: newDrop.category,
      location: newDrop.location,
      window: newDrop.window,
      distanceKm: 1.5,
      originalPrice: newDrop.originalPrice,
      soloPrice: 129,
      squadPrice: 99,
      boxesLeft: newDrop.boxesCount,
      maxCapacityCap: Math.max(1, Math.floor(newDrop.dailyCapacity * 0.2)),
      freshnessRating: 4.8,
      reviewsCount: 94,
      fssaiId: 'FSSAI 11224334009911',
      imageUrl: CATEGORY_IMAGES[newDrop.category],
      fallbackGradient: 'from-orange-950 via-amber-900/50 to-slate-900',
      squadJoined: 3,
      squadTarget: 5,
      squadMembers: BASE_SQUAD_MEMBERS,
      pickupWindowLabel: 'Just listed • Sealing now',
      isNewMerchantDrop: true,
    };

    setOutlets((prev) => [newOutlet, ...prev]);
    setLocation(newDrop.location);
    setActiveWindow(newDrop.window);

    addToast(
      'Surplus Drop LIVE on Customer Feed!',
      `${newDrop.boxesCount} boxes of ${newDrop.dishTitle} from ${newDrop.outletName} added to ${LOCATIONS[newDrop.location].shortLabel}.`,
      'success'
    );
  };

  const selectedOutlet = outlets.find((o) => o.id === selectedOutletId) ?? null;
  const recentMerchantDrops = outlets.filter((o) => o.isNewMerchantDrop);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#F9FAFB]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        activePass={activePass}
        onOpenPass={() => {
          if (activePass) {
            setSelectedOutletId(null);
            setConfirmedOrder(activePass);
          }
        }}
      />

      <main>
        {activeTab === 'customer' && (
          <CustomerApp
            outlets={outlets}
            location={location}
            onToggleLocation={handleToggleLocation}
            activeWindow={activeWindow}
            onChangeWindow={handleChangeWindow}
            secondsLeft={secondsLeft}
            onOpenSquadModal={(outlet) => {
              setConfirmedOrder(null);
              setSelectedOutletId(outlet.id);
            }}
            onSoloOrder={(outlet) => completeOrder(outlet, 'solo')}
          />
        )}

        {activeTab === 'partner' && (
          <PartnerPortal
            location={location}
            activeWindow={activeWindow}
            recentMerchantDrops={recentMerchantDrops}
            onPublishDrop={handlePublishDrop}
            onJumpToCustomerFeed={() => setActiveTab('customer')}
          />
        )}

        {activeTab === 'investor' && <InvestorSimulator />}
      </main>

      <SquadDropModal
        outlet={selectedOutlet}
        location={location}
        confirmedOrder={confirmedOrder}
        onClose={() => {
          setSelectedOutletId(null);
          setConfirmedOrder(null);
        }}
        onSimulateJoin={handleSimulateJoin}
        onShareWhatsApp={handleShareWhatsApp}
        onPaySquadUpi={(outlet) => completeOrder(outlet, 'squad')}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
