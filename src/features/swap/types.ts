import type { SwapOffer, SwapOfferType } from '../../types/index.ts';

export type SwapTabId = 'marketplace' | 'matcher' | 'my_swaps' | 'biosecurity';
export type SwapPlantCategory = 'herb' | 'vegetable' | 'fruit' | 'ornamental' | 'seed' | 'rare';
export type SwapItemFormat = 'cutting' | 'seedling' | 'seed' | 'bulb' | 'potted';
export type SwapDeliveryMethod = 'meetup' | 'postal_ship' | 'both';
export type SwapFulfillmentStatus = 'open' | 'reserved' | 'fulfilled';
export type SwapSortOption = 'newest' | 'most_available' | 'most_interested';
export type SwapRequestStatus = 'pending' | 'accepted' | 'completed' | 'declined' | 'cancelled';

export interface SwapRequest {
  id: string;
  offer_id: string;
  offer_plant_name: string;
  offer_owner_id?: string;
  offer_owner_name: string;
  offer_contact_note?: string;
  requester_id: string;
  requester_name: string;
  requester_contact: string;
  offered_in_return?: string;
  quantity_requested: number;
  delivery_choice: 'meetup' | 'postal_ship';
  message: string;
  status: SwapRequestStatus;
  created_at: string;
  updated_at?: string;
}

export interface SwapFilterState {
  searchQuery: string;
  region: 'all' | 'north' | 'central' | 'south';
  province: string;
  offerType: 'all' | SwapOfferType;
  plantCategory: 'all' | SwapPlantCategory;
  itemFormat: 'all' | SwapItemFormat;
  deliveryMethod: 'all' | SwapDeliveryMethod;
  onlyAvailable: boolean;
  onlyQuarantine: boolean;
  sortBy: SwapSortOption;
}

export interface SwapMatchResult {
  id: string;
  primaryOffer: SwapOffer;
  counterpartOffer: SwapOffer;
  score: number;
  matchType: 'give_to_seek' | 'mutual_exchange' | 'regional_synergy';
  reasonsVi: string[];
  reasonsEn: string[];
}

export interface QuarantineTrackerEntry {
  id: string;
  plant_name: string;
  source_offer_id?: string;
  received_date: string;
  completed_days: number[];
  notes?: string;
}

export interface PackingPlanResult {
  itemFormat: SwapItemFormat;
  distance: 'local' | 'interprovince';
  survivalScore: number;
  transitWindowVi: string;
  transitWindowEn: string;
  materialsVi: string[];
  materialsEn: string[];
  stepsVi: string[];
  stepsEn: string[];
  warningVi: string;
  warningEn: string;
}
