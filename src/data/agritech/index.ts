import { AgritechCompany } from '../../types/agritech.ts';
import { agritechCategories } from './categories.ts';
import { batch1HighTechFarmsAndIoT } from './batch1HighTechFarmsAndIoT.ts';
import { batch2GreenhouseDroneMachinery } from './batch2GreenhouseDroneMachinery.ts';
import { batch3BiotechAiTraceability } from './batch3BiotechAiTraceability.ts';
import { batch4SupplyChainPostHarvestAqua } from './batch4SupplyChainPostHarvestAqua.ts';
import { batch5HighTechFarmsProducers } from './batch5HighTechFarmsProducers.ts';
import { batch6IoTSmartFarmingAndAI } from './batch6IoTSmartFarmingAndAI.ts';
import { batch7GreenhouseIrrigationHydroponics } from './batch7GreenhouseIrrigationHydroponics.ts';
import { batch8DroneRoboticsMachinery } from './batch8DroneRoboticsMachinery.ts';
import { batch9BiotechSeedsFertilizers } from './batch9BiotechSeedsFertilizers.ts';
import { batch10SupplyChainB2BAndExport } from './batch10SupplyChainB2BAndExport.ts';
import { batch11PostHarvestColdChainProcessing } from './batch11PostHarvestColdChainProcessing.ts';
import { batch12AquaTechAndLivestockTech } from './batch12AquaTechAndLivestockTech.ts';

export { agritechCategories };

export const agritechCompanies: AgritechCompany[] = [
  ...batch1HighTechFarmsAndIoT,
  ...batch2GreenhouseDroneMachinery,
  ...batch3BiotechAiTraceability,
  ...batch4SupplyChainPostHarvestAqua,
  ...batch5HighTechFarmsProducers,
  ...batch6IoTSmartFarmingAndAI,
  ...batch7GreenhouseIrrigationHydroponics,
  ...batch8DroneRoboticsMachinery,
  ...batch9BiotechSeedsFertilizers,
  ...batch10SupplyChainB2BAndExport,
  ...batch11PostHarvestColdChainProcessing,
  ...batch12AquaTechAndLivestockTech,
];

export function getAgritechCompanyBySlug(slug: string): AgritechCompany | undefined {
  return agritechCompanies.find((c) => c.slug === slug);
}
