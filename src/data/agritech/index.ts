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
import { batch13CoffeeTeaCacaoProducers } from './batch13CoffeeTeaCacaoProducers.ts';
import { batch14RiceFruitsVegetablesFarms } from './batch14RiceFruitsVegetablesFarms.ts';
import { batch15CashewPepperSpicesRubber } from './batch15CashewPepperSpicesRubber.ts';
import { batch16SmartAgriIoTAIAndGIS } from './batch16SmartAgriIoTAIAndGIS.ts';
import { batch17GreenhouseIrrigationUrbanAgri } from './batch17GreenhouseIrrigationUrbanAgri.ts';
import { batch18MachineryDronesMechanization } from './batch18MachineryDronesMechanization.ts';
import { batch19SeedsGeneticsNurseries } from './batch19SeedsGeneticsNurseries.ts';
import { batch20FertilizersBiotechCropCare } from './batch20FertilizersBiotechCropCare.ts';
import { batch21SupplyChainEcommerceRetailFintech } from './batch21SupplyChainEcommerceRetailFintech.ts';
import { batch22PostHarvestColdChainPackaging } from './batch22PostHarvestColdChainPackaging.ts';
import { batch23AquacultureSeafoodTech } from './batch23AquacultureSeafoodTech.ts';
import { batch24LivestockFeedBiogasDairyTech } from './batch24LivestockFeedBiogasDairyTech.ts';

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
  ...batch13CoffeeTeaCacaoProducers,
  ...batch14RiceFruitsVegetablesFarms,
  ...batch15CashewPepperSpicesRubber,
  ...batch16SmartAgriIoTAIAndGIS,
  ...batch17GreenhouseIrrigationUrbanAgri,
  ...batch18MachineryDronesMechanization,
  ...batch19SeedsGeneticsNurseries,
  ...batch20FertilizersBiotechCropCare,
  ...batch21SupplyChainEcommerceRetailFintech,
  ...batch22PostHarvestColdChainPackaging,
  ...batch23AquacultureSeafoodTech,
  ...batch24LivestockFeedBiogasDairyTech,
];

export function getAgritechCompanyBySlug(slug: string): AgritechCompany | undefined {
  return agritechCompanies.find((c) => c.slug === slug);
}
