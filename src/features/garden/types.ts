import type {
  GardenPlant,
  GardenCareItemType,
  PlantDiaryEntry,
  UserGarden,
  UserProfile
} from '../../types/index.ts';
import type {
  GardenZoneId,
  GardenPlantSortOption,
  GardenPlantStatusFilter
} from '../../engines/garden/gardenStudioEngine.ts';

export type GardenTabId = 'today' | 'plants' | 'tasks' | 'timeline' | 'analytics' | 'nft_gallery';

export type { GardenPlantSortOption, GardenPlantStatusFilter, GardenZoneId };

export interface ConfirmDialogState {
  title: string;
  message: string;
  confirmLabel: string;
  tone?: 'danger' | 'primary';
  onConfirm: () => void;
}

export interface GardenKarmaSummary {
  total_karma: number;
  badge: {
    title: string;
    tier: number;
    icon: string;
    color: string;
  };
  events: unknown[];
}

export type GardenCareActionHandler = (plant: GardenPlant, action: GardenCareItemType) => void;

export type GardenDiarySubmitPayload = Partial<PlantDiaryEntry>;

export interface GardenProfilePatch {
  garden: Partial<UserGarden>;
  region: 'north' | 'central' | 'south';
}

export type GardenUser = UserProfile | null;
