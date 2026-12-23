import React, { Suspense, lazy } from 'react';
import type { GardenCareItemType, GardenPlant } from '../../types/index.ts';
import { DailyGardenQuestsHud, GamifiedPlantCard, GardenInventoryBar, type DailyQuestsState } from '../../components/garden/index.ts';
import { BTN_SECONDARY, CARD, MUTED } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { formatNumber } from './careUi.tsx';

const BotanicalNftGallery = lazy(() => import('../../components/BotanicalNftGallery.tsx').then((m) => ({ default: m.BotanicalNftGallery })));

interface Props {
  plants: GardenPlant[];
  diariesByPlantId: Record<string, number>;
  inventory: Record<GardenCareItemType, number>;
  hearts: number;
  exp: number;
  quests: DailyQuestsState;
  matureCount: number;
  zoneOf: (plant: GardenPlant) => string;
  currentUserId: string;
  userEmail?: string;
  isEn: boolean;
  onClaimDew: () => void;
  onClaimBonus: () => void;
  onOpenShop: () => void;
  onCare: (plant: GardenPlant, action: GardenCareItemType) => void;
  onBatchCare: (action: 'water' | 'sunlight' | 'fertilizer') => void;
  onBatchHarvest: () => void;
  onHarvest: (plant: GardenPlant) => void;
  onAddDiary: (plantId: string) => void;
  onCompare: (plant: GardenPlant) => void;
  onPrint: (plantId: string) => void;
  onEdit: (plant: GardenPlant) => void;
  onDelete: (plantId: string, name: string) => void;
  onMint: (plant: GardenPlant) => void;
  onOpenSandbox: () => void;
  onNotify: (msg: string) => void;
}

const H2 = 'font-serif text-2xl font-bold text-forest-950 dark:text-cream-50';

export const GardenPlayTab: React.FC<Props> = (p) => (
  <div className="space-y-6">
    <div className="space-y-2">
      <h2 className={H2}>{tx({ vi: 'Góc chơi', en: 'Play corner', zh: '游戏角' })}</h2>
      <p className={`max-w-3xl text-base leading-relaxed ${MUTED}`}>
        {tx({
          vi: 'Chăm cây ảo để tích Tim, điểm và hạt giống. Các chỉ số ở đây là trò chơi, không phải số đo của chậu thật và không làm thay đổi lịch chăm ở tab Hôm nay.',
          en: 'Care for virtual plants to earn Hearts, points and seeds. The numbers here are a game, not readings from your real pots, and they do not change your schedule in the Today tab.',
          zh: '照料虚拟植物，赚取爱心、积分和种子。这里的数值只是游戏，并非真实花盆的测量值，也不会改变“今天”页的养护计划。',
        })}{' '}
        <strong>{tx({ vi: `Tổng điểm: ${formatNumber(p.exp)} EXP.`, en: `Total: ${formatNumber(p.exp)} EXP.`, zh: `总积分：${formatNumber(p.exp)} EXP。` })}</strong>
      </p>
    </div>

    <GardenInventoryBar isEn={p.isEn} totalHearts={p.hearts} inventory={p.inventory} onOpenShop={p.onOpenShop} onClaimDailyDew={p.onClaimDew} hasClaimedDailyDew={p.quests.dewClaimed} />
    <DailyGardenQuestsHud isEn={p.isEn} questsState={p.quests} onClaimDailyDew={p.onClaimDew} onClaimBonusReward={p.onClaimBonus} />

    {p.plants.length > 0 && (
      <section aria-label={tx({ vi: 'Cây ảo', en: 'Virtual plants', zh: '虚拟植物' })} className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => p.onBatchCare('water')} className={BTN_SECONDARY}>{tx({ vi: 'Dùng nước cho cả vườn', en: 'Use water on all', zh: '全部用水' })}</button>
          <button type="button" onClick={() => p.onBatchCare('fertilizer')} className={BTN_SECONDARY}>{tx({ vi: 'Dùng phân cho cả vườn', en: 'Use compost on all', zh: '全部用肥' })}</button>
          <button type="button" onClick={() => p.onBatchCare('sunlight')} className={BTN_SECONDARY}>{tx({ vi: 'Dùng nắng cho cả vườn', en: 'Use sun on all', zh: '全部用阳光' })}</button>
          {p.matureCount > 0 && <button type="button" onClick={p.onBatchHarvest} className={BTN_SECONDARY}>{tx({ vi: `Nhận thưởng ${p.matureCount} cây chín`, en: `Collect ${p.matureCount} ripe rewards`, zh: `领取${p.matureCount}株成熟奖励` })}</button>}
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {p.plants.map((plant) => (
            <GamifiedPlantCard
              key={plant.id}
              plant={plant}
              diariesCount={p.diariesByPlantId[plant.id] || 0}
              inventory={p.inventory}
              zoneLabel={p.zoneOf(plant)}
              onCareAction={p.onCare}
              onOpenAddDiary={p.onAddDiary}
              onComparePlant={p.onCompare}
              onOpenPrintBook={p.onPrint}
              onEditPlant={p.onEdit}
              onDeletePlant={p.onDelete}
              onHarvestCrop={p.onHarvest}
              onMintNft={p.onMint}
              onOpenShop={p.onOpenShop}
              onNotify={p.onNotify}
            />
          ))}
        </div>
      </section>
    )}

    <Suspense fallback={<div className={`${CARD} h-48 animate-pulse`} />}>
      <BotanicalNftGallery currentUserId={p.currentUserId} userEmail={p.userEmail} isEn={p.isEn} onNavigateToMint={p.onOpenSandbox} />
    </Suspense>
  </div>
);
