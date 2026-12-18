/**
 * LOCAL STORAGE STORE FOR DIGITAL GARDEN STUDIO
 * Safe in SSR/Node environments where localStorage is absent.
 */

import type { GardenZoneId, HarvestLogRecord } from '../engines/garden/gardenStudioEngine.ts';
import { GARDEN_ZONES } from '../engines/garden/gardenStudioEngine.ts';

const ZONES_STORAGE_KEY = 'ytc_garden_zones_v1';
const HARVEST_LOGS_KEY = 'ytc_garden_harvest_logs_v1';
const UI_PREFS_KEY = 'ytc_garden_ui_prefs_v1';
const MAX_HARVEST_LOGS = 50;

export interface GardenUiPrefs {
  ecoPanelOpen: boolean;
  viewMode: 'compact' | 'detailed';
}

const DEFAULT_UI_PREFS: GardenUiPrefs = {
  ecoPanelOpen: true,
  viewMode: 'compact'
};

export function getPlantZonesMap(): Record<string, GardenZoneId> {
  if (typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(ZONES_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const clean: Record<string, GardenZoneId> = {};
    for (const [key, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof val === 'string' && val in GARDEN_ZONES) {
        clean[key] = val as GardenZoneId;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function savePlantZonesMap(map: Record<string, GardenZoneId>): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(ZONES_STORAGE_KEY, JSON.stringify(map));
  } catch (err) {
    console.warn('Unable to save garden zones map:', err);
  }
}

export function setPlantZone(plantId: string, zone: GardenZoneId): Record<string, GardenZoneId> {
  const next = { ...getPlantZonesMap(), [plantId]: zone };
  savePlantZonesMap(next);
  return next;
}

export function getHarvestLogs(): HarvestLogRecord[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(HARVEST_LOGS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as HarvestLogRecord[];
  } catch {
    return [];
  }
}

export function saveHarvestLogs(logs: HarvestLogRecord[]): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(HARVEST_LOGS_KEY, JSON.stringify(logs.slice(0, MAX_HARVEST_LOGS)));
  } catch (err) {
    console.warn('Unable to save harvest logs:', err);
  }
}

export function appendHarvestLog(record: HarvestLogRecord): HarvestLogRecord[] {
  const existing = getHarvestLogs().filter((item) => item.id !== record.id);
  const next = [record, ...existing].slice(0, MAX_HARVEST_LOGS);
  saveHarvestLogs(next);
  return next;
}

export function getGardenUiPrefs(): GardenUiPrefs {
  if (typeof localStorage === 'undefined') return { ...DEFAULT_UI_PREFS };
  try {
    const legacyView = localStorage.getItem('ytc_garden_view_mode');
    const raw = localStorage.getItem(UI_PREFS_KEY);
    if (!raw) {
      return {
        ecoPanelOpen: true,
        viewMode: legacyView === 'detailed' ? 'detailed' : 'compact'
      };
    }
    const parsed = JSON.parse(raw) as Partial<GardenUiPrefs>;
    return {
      ecoPanelOpen: typeof parsed.ecoPanelOpen === 'boolean' ? parsed.ecoPanelOpen : true,
      viewMode: parsed.viewMode === 'detailed' || legacyView === 'detailed' ? 'detailed' : 'compact'
    };
  } catch {
    return { ...DEFAULT_UI_PREFS };
  }
}

export function saveGardenUiPrefs(prefs: GardenUiPrefs): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(UI_PREFS_KEY, JSON.stringify(prefs));
    localStorage.setItem('ytc_garden_view_mode', prefs.viewMode);
  } catch {
    // ignore storage quota errors
  }
}
