import type { L10n } from '../../data/cropCalendar.ts';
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
  /** Người đang xem gửi hay nhận yêu cầu này. Bản lưu cũ trên máy không có */
  role?: 'sent' | 'received';
  age_seconds?: number;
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
  sortBy: SwapSortOption;
}

export interface SwapMatchResult {
  id: string;
  offer: SwapOffer;
  other: SwapOffer;
  score: number;
  reasons: L10n[];
}

/** Sổ cách ly lưu trên máy. completed_days là dữ liệu của bản cũ (sổ 7 ngày), chỉ đọc để không mất */
export interface QuarantineTrackerEntry {
  id: string;
  plant_name: string;
  source_offer_id?: string;
  received_date: string;
  completed_days: number[];
  target_days?: number;
  /** Ngày bắt đầu đếm lại sau khi thấy sâu bệnh */
  restarted_on?: string;
  checks?: { date: string; clean: boolean }[];
  notes?: string;
}

export interface SwapOfferDraft {
  id?: string;
  plant_name: string;
  scientific_name: string;
  offer_type: SwapOfferType;
  item_format: SwapItemFormat;
  plant_category: SwapPlantCategory;
  delivery_method: SwapDeliveryMethod;
  quantity_total: number;
  wanted_in_return: string;
  linked_plant_slug: string;
  linked_plant_category: string;
  region_zone: 'north' | 'central' | 'south';
  location_name: string;
  description: string;
  contact_note: string;
  user_name: string;
  image_url: string;
  quarantine_pledge: boolean;
}
