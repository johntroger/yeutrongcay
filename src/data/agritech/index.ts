import { AgritechCompany } from '../../types/agritech.ts';
import { agritechCategories } from './categories.ts';
import { batch1HighTechFarmsAndIoT } from './batch1HighTechFarmsAndIoT.ts';
import { batch2GreenhouseDroneMachinery } from './batch2GreenhouseDroneMachinery.ts';
import { batch3BiotechAiTraceability } from './batch3BiotechAiTraceability.ts';
import { batch4SupplyChainPostHarvestAqua } from './batch4SupplyChainPostHarvestAqua.ts';

export { agritechCategories };

export const agritechCompanies: AgritechCompany[] = [
  ...batch1HighTechFarmsAndIoT,
  ...batch2GreenhouseDroneMachinery,
  ...batch3BiotechAiTraceability,
  ...batch4SupplyChainPostHarvestAqua,
];

export function getAgritechCompanyBySlug(slug: string): AgritechCompany | undefined {
  return agritechCompanies.find((c) => c.slug === slug);
}
