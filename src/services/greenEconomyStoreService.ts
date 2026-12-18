import type {
  GreenModelId,
  GrowerProfileInput,
  ScenarioPreset
} from '../engines/monetization/greenEconomyHubEngine.ts';

const SCENARIOS_STORAGE_KEY = 'ytc_green_economy_scenarios_v1';
const CHECKLIST_STORAGE_KEY = 'ytc_green_economy_checklist_v1';
const PROFILE_STORAGE_KEY = 'ytc_green_economy_profile_v1';
const MAX_SAVED_SCENARIOS = 8;

export interface SavedEconomicScenario {
  id: string;
  label: string;
  modelId: GreenModelId;
  areaSqm: number;
  unitCount: number;
  scenarioPreset: ScenarioPreset;
  lossRatePct: number;
  useCircularCompost: boolean;
  includePackagingDelivery: boolean;
  hoursPerWeek: number;
  capexVnd: number;
  monthlyNetVnd: number;
  paybackMonths: number | null;
  createdAt: string;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function getSavedScenarios(): SavedEconomicScenario[] {
  const data = readJson<SavedEconomicScenario[]>(SCENARIOS_STORAGE_KEY, []);
  return Array.isArray(data) ? data : [];
}

export function saveScenario(scenario: SavedEconomicScenario): SavedEconomicScenario[] {
  const current = getSavedScenarios().filter((item) => item.id !== scenario.id);
  const next = [scenario, ...current].slice(0, MAX_SAVED_SCENARIOS);
  writeJson(SCENARIOS_STORAGE_KEY, next);
  return next;
}

export function deleteScenario(id: string): SavedEconomicScenario[] {
  const next = getSavedScenarios().filter((item) => item.id !== id);
  writeJson(SCENARIOS_STORAGE_KEY, next);
  return next;
}

export function getPilotChecklistState(): Record<string, boolean> {
  const data = readJson<Record<string, boolean>>(CHECKLIST_STORAGE_KEY, {});
  return data && typeof data === 'object' ? data : {};
}

export function togglePilotChecklistItem(itemKey: string): Record<string, boolean> {
  const current = getPilotChecklistState();
  const next = {
    ...current,
    [itemKey]: !current[itemKey]
  };
  writeJson(CHECKLIST_STORAGE_KEY, next);
  return next;
}

export function getSavedGrowerProfile(): GrowerProfileInput | null {
  const data = readJson<GrowerProfileInput | null>(PROFILE_STORAGE_KEY, null);
  return data && typeof data === 'object' ? data : null;
}

export function saveGrowerProfile(profile: GrowerProfileInput): void {
  writeJson(PROFILE_STORAGE_KEY, profile);
}
