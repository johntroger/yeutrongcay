/**
 * LOCAL STORAGE STORE FOR DIGITAL GARDEN STUDIO
 * Safe in SSR/Node environments where localStorage is absent.
 */

import type { GardenZoneId, HarvestLogRecord } from '../engines/garden/gardenStudioEngine.ts';
import { GARDEN_ZONES } from '../engines/garden/gardenStudioEngine.ts';

const ZONES_STORAGE_KEY = 'ytc_garden_zones_v1';
const HARVEST_LOGS_KEY = 'ytc_garden_harvest_logs_v1';
const MAX_HARVEST_LOGS = 50;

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
