import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.tsx';
import { MicroFarmingRoiCalculator } from './MicroFarmingRoiCalculator.tsx';
import { MonetizationHeader } from '../features/monetization/MonetizationHeader.tsx';
import { SiloOverviewTab } from '../features/monetization/SiloOverviewTab.tsx';
import { ModelMatcherTab } from '../features/monetization/ModelMatcherTab.tsx';
import { ToolsLabTab } from '../features/monetization/ToolsLabTab.tsx';
import { GuideLibraryTab } from '../features/monetization/GuideLibraryTab.tsx';
import { loadHubMetadata } from '../features/monetization/HubMetadataLoader.ts';
import type {
  HubMetadataSnapshot,
  MonetizationHubTabId
} from '../features/monetization/types.ts';
import {
  GREEN_ECONOMY_MODELS,
  GreenModelId,
  LinkedEngineId
} from '../engines/monetization/greenEconomyHubEngine.ts';
import { getSavedScenarios } from '../services/greenEconomyStoreService.ts';

function parseTabParam(raw: string | null): MonetizationHubTabId {
  if (
    raw === 'matcher' ||
    raw === 'simulator' ||
    raw === 'tools' ||
    raw === 'library'
  ) {
    return raw;
  }
  return 'overview';
}

export const MonetizationSection: React.FC = () => {
  const { isEn } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState<MonetizationHubTabId>(() =>
    parseTabParam(searchParams.get('tab'))
  );
  const [metadata, setMetadata] = useState<HubMetadataSnapshot | null>(null);
  const [savedScenariosCount, setSavedScenariosCount] = useState<number>(
    () => getSavedScenarios().length
  );

  const [simulatorSeed, setSimulatorSeed] = useState<{
    modelId?: GreenModelId;
    areaSqm?: number;
    hoursPerWeek?: number;
    unitCount?: number;
  }>({});
  const [selectedTool, setSelectedTool] = useState<LinkedEngineId>('substrate-mixer');
  const [libraryCategoryFilter, setLibraryCategoryFilter] = useState<string>('all');

  useEffect(() => {
    const paramTab = parseTabParam(searchParams.get('tab'));
    setActiveTab(paramTab);
  }, [searchParams]);

  useEffect(() => {
    let mounted = true;
    loadHubMetadata()
      .then((snap) => {
        if (mounted) setMetadata(snap);
      })
      .catch(() => {
        // Fallback smoothly if metadata chunk fails to load
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleTabChange = (nextTab: MonetizationHubTabId) => {
    setActiveTab(nextTab);
    const nextParams = new URLSearchParams(searchParams);
    if (nextTab === 'overview') {
      nextParams.delete('tab');
    } else {
      nextParams.set('tab', nextTab);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleSimulateModel = (
    modelId: GreenModelId,
    areaSqm?: number,
    hoursPerWeek?: number,
    unitCount?: number
  ) => {
    setSimulatorSeed({ modelId, areaSqm, hoursPerWeek, unitCount });
    handleTabChange('simulator');
  };

  const handleOpenToolForModel = (modelId: GreenModelId) => {
    const linked = GREEN_ECONOMY_MODELS[modelId]?.linkedEngineId || 'substrate-mixer';
    setSelectedTool(linked);
    handleTabChange('tools');
  };

  const handleBrowseCategoryLibrary = (categorySlug: string) => {
    setLibraryCategoryFilter(categorySlug);
    handleTabChange('library');
  };

  return (
    <section
      id="monetization"
      className="py-6 sm:py-8 bg-cream-100 dark:bg-charcoal-950 transition-colors"
    >
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8">
        <MonetizationHeader
          activeTab={activeTab}
          onTabChange={handleTabChange}
          totalArticles={metadata?.totalArticles ?? 144}
          savedScenariosCount={savedScenariosCount}
          isEn={isEn}
        />

        {activeTab === 'overview' && (
          <SiloOverviewTab
            metadata={metadata}
            isEn={isEn}
            onSimulateModel={(modelId) => handleSimulateModel(modelId)}
            onOpenToolForModel={handleOpenToolForModel}
            onBrowseCategoryLibrary={handleBrowseCategoryLibrary}
          />
        )}

        {activeTab === 'matcher' && (
          <ModelMatcherTab
            isEn={isEn}
            onSimulateRecommendation={(modelId, areaSqm, hoursPerWeek, suggestedUnits) =>
              handleSimulateModel(modelId, areaSqm, hoursPerWeek, suggestedUnits)
            }
          />
        )}

        {activeTab === 'simulator' && (
          <MicroFarmingRoiCalculator
            initialModelId={simulatorSeed.modelId}
            initialAreaSqm={simulatorSeed.areaSqm}
            initialHoursPerWeek={simulatorSeed.hoursPerWeek}
            initialUnitCount={simulatorSeed.unitCount}
            onScenariosChanged={setSavedScenariosCount}
            onOpenToolsForModel={handleOpenToolForModel}
          />
        )}

        {activeTab === 'tools' && (
          <ToolsLabTab
            selectedTool={selectedTool}
            onSelectTool={setSelectedTool}
            isEn={isEn}
          />
        )}

        {activeTab === 'library' && (
          <GuideLibraryTab
            metadata={metadata}
            initialCategorySlug={libraryCategoryFilter}
            isEn={isEn}
          />
        )}
      </div>
    </section>
  );
};
