export type TabId = 'customer' | 'partner' | 'investor';

export type LocationId = 'yelahanka' | 'manyata';

export type DropWindowId = 'bakery-4pm' | 'night-1030pm';

export type BoxCategory = 'Non-Veg' | 'Veg' | 'Bakery' | 'High-Protein';

export type FilterCategory = 'All' | BoxCategory;

export interface SquadMember {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  paidAmount: number;
  hostelTag: string;
  isDemoUser?: boolean;
}

export interface SurplusOutlet {
  id: string;
  outletName: string;
  dishTitle: string;
  dishSubtitle: string;
  category: BoxCategory;
  secondaryTag?: BoxCategory;
  location: LocationId;
  window: DropWindowId;
  distanceKm: number;
  originalPrice: number;
  soloPrice: number;
  squadPrice: number;
  boxesLeft: number;
  maxCapacityCap: number;
  freshnessRating: number;
  reviewsCount: number;
  fssaiId: string;
  imageUrl: string;
  fallbackGradient: string;
  squadJoined: number;
  squadTarget: number;
  squadMembers: SquadMember[];
  pickupWindowLabel: string;
  isNewMerchantDrop?: boolean;
}

export interface ConfirmedOrder {
  orderId: string;
  squadId: string;
  outletId: string;
  outletName: string;
  dishTitle: string;
  locationLabel: string;
  amountPaid: number;
  mode: 'squad' | 'solo';
  porterEta: string;
  dropPoint: string;
  sealCode: string;
  squadCount: number;
  createdAt: string;
}

export interface ToastItem {
  id: string;
  title: string;
  description: string;
  variant: 'success' | 'info' | 'whatsapp' | 'warning';
}
