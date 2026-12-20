import type { AIVisionDiagnosisResult } from '../../services/apiService.ts';

export type DiseaseCategory =
  | 'pest'
  | 'fungal'
  | 'bacterial_viral'
  | 'nutrient'
  | 'environmental';

export type AffectedPart =
  | 'leaf_upper'
  | 'leaf_lower'
  | 'new_shoot'
  | 'stem_branch'
  | 'root_soil'
  | 'flower_fruit';

export type WateringHabit = 'daily_heavy' | 'moderate' | 'dry' | 'unknown';
export type SunlightLevel = 'harsh_sun' | 'moderate' | 'low_light' | 'unknown';
export type GrowingSpace = 'balcony' | 'rooftop' | 'indoor' | 'garden' | 'unknown';
export type ClinicRegion = 'north' | 'central' | 'south';

export interface RecoveryMilestone {
  dayLabelVi: string;
  dayLabelEn: string;
  actionVi: string;
  actionEn: string;
}

export interface DifferentialDiagnosis {
  diseaseId?: string;
  diseaseName: string;
  scientificName?: string;
  likelihood: number;
  distinguishTip: string;
}

export interface ExtendedDiagnosisResult extends AIVisionDiagnosisResult {
  disease_id?: string;
  scientific_name?: string;
  category?: DiseaseCategory;
  low_confidence_warning?: boolean;
  contagious?: boolean;
  differential_diagnoses?: DifferentialDiagnosis[];
  recovery_timeline?: Array<{ day: string; action: string }>;
  recommended_recipe_ids?: string[];
  clarifying_questions?: string[];
  safety_note?: string;
}

export interface ClinicDiagnosticInput {
  plantName?: string;
  region: ClinicRegion;
  affectedParts: AffectedPart[];
  symptomIds: string[];
  customSymptoms?: string[];
  description?: string;
  wateringHabit?: WateringHabit;
  sunlightLevel?: SunlightLevel;
  growingSpace?: GrowingSpace;
  lang: 'vi' | 'en' | 'zh';
}

export interface ClinicFollowUpMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export type ClinicDiagnosisProvider = 'user_gemini' | 'user_openai' | 'builtin_engine';

export interface ClinicHistoryRecord {
  id: string;
  createdAt: string;
  plantName: string;
  matchedPlantSlug?: string;
  matchedPlantCategory?: string;
  region: ClinicRegion;
  affectedParts: AffectedPart[];
  symptoms: string[];
  description: string;
  imageUrls: string[];
  provider: ClinicDiagnosisProvider;
  diagnosis: ExtendedDiagnosisResult;
  completedMilestones: number[];
  status: 'treating' | 'monitoring' | 'recovered';
  notes?: string;
}

export interface PlantDiseaseEntry {
  id: string;
  slug: string;
  imageUrl: string;
  imageAltVi: string;
  imageAltEn: string;
  imageCredit: string;
  imageLicense: string;
  nameVi: string;
  nameEn: string;
  scientificName: string;
  category: DiseaseCategory;
  severity: 'high' | 'medium' | 'low';
  contagious: boolean;
  affectedParts: AffectedPart[];
  symptomIds: string[];
  keywords: string[];
  commonHosts: string[];
  riskEnvironment: {
    watering?: WateringHabit[];
    sunlight?: SunlightLevel[];
    regions?: ClinicRegion[];
  };
  visualSignsVi: string[];
  visualSignsEn: string[];
  causeVi: string;
  causeEn: string;
  organicProtocolVi: string[];
  organicProtocolEn: string[];
  recoveryTimeline: RecoveryMilestone[];
  recommendedRecipeIds: string[];
  preventionVi: string;
  preventionEn: string;
  safetyNoteVi: string;
  safetyNoteEn: string;
  clarifyingQuestionsVi: string[];
  clarifyingQuestionsEn: string[];
}

export interface OrganicRecipeIngredient {
  nameVi: string;
  nameEn: string;
  amountPerLiter: number;
  unitVi: string;
  unitEn: string;
}

export interface OrganicRecipe {
  id: string;
  slug: string;
  imageUrl: string;
  imageAltVi: string;
  imageAltEn: string;
  imageCredit: string;
  imageLicense: string;
  nameVi: string;
  nameEn: string;
  categoryLabelVi: string;
  categoryLabelEn: string;
  summaryVi: string;
  summaryEn: string;
  ingredients: OrganicRecipeIngredient[];
  prepStepsVi: string[];
  prepStepsEn: string[];
  applicationTimingVi: string;
  applicationTimingEn: string;
  frequencyVi: string;
  frequencyEn: string;
  phiDays: number;
  warningsVi: string;
  warningsEn: string;
  targetDiseaseIds: string[];
}

export interface DosageCalculationIngredient {
  nameVi: string;
  nameEn: string;
  totalAmount: number;
  unitVi: string;
  unitEn: string;
}

export interface DosageCalculationResult {
  recipe: OrganicRecipe;
  volumeLiters: number;
  ingredients: DosageCalculationIngredient[];
}

export interface ClinicSymptomOption {
  id: string;
  labelVi: string;
  labelEn: string;
  category: DiseaseCategory;
}
