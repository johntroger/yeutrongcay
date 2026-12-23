import React from 'react';
import { Plus, Search } from 'lucide-react';
import type { GardenPlant, GardenType } from '../../types/index.ts';
import {
  GARDEN_ZONES,
  inferPlantZone,
  zoneShort,
  type GardenZoneId,
  type GardenPlantSortOption,
  type GardenPlantStatusFilter,
} from '../../engines/garden/gardenStudioEngine.ts';
import { CompactPlantCard } from '../../components/garden/index.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, MUTED, Segmented } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { INPUT } from './careUi.tsx';

interface Props {
  plants: GardenPlant[];
  filteredPlants: GardenPlant[];
  zonesMap: Record<string, GardenZoneId>;
  gardenType?: GardenType;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: GardenPlantStatusFilter;
  onStatusFilterChange: (status: GardenPlantStatusFilter) => void;
  zoneFilter: 'all' | GardenZoneId;
  onZoneFilterChange: (zone: 'all' | GardenZoneId) => void;
  sortBy: GardenPlantSortOption;
  onSortByChange: (sort: GardenPlantSortOption) => void;
  dueWater: number;
  dueFertilize: number;
  recovering: number;
  onOpenAddPlant: () => void;
  onOpenPlant: (plant: GardenPlant) => void;
  onWatered: (plant: GardenPlant) => void;
}

export const GardenPlantsTab: React.FC<Props> = (props) => {
  const { plants, filteredPlants, statusFilter, zoneFilter, sortBy } = props;

  if (plants.length === 0) {
    return (
      <div className={`${CARD} space-y-4 p-8 text-center sm:p-12`}>
        <h2 className="font-serif text-2xl font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Vườn chưa có cây nào', en: 'No plants yet', zh: '花园里还没有植物' })}</h2>
        <p className={`mx-auto max-w-md text-base leading-relaxed ${MUTED}`}>
          {tx({ vi: 'Chọn cây có sẵn trong từ điển hoặc tự đặt tên cho chậu của bạn.', en: 'Pick one from the plant library or name your own pot.', zh: '可从植物词典中选择，或为您的盆栽自行命名。' })}
        </p>
        <button type="button" onClick={props.onOpenAddPlant} className={BTN_PRIMARY}>
          <Plus className="h-4 w-4" aria-hidden />
          {tx({ vi: 'Thêm cây', en: 'Add a plant', zh: '添加植物' })}
        </button>
      </div>
    );
  }

  const filters: { value: GardenPlantStatusFilter; label: string }[] = [
    { value: 'all', label: `${tx({ vi: 'Tất cả', en: 'All', zh: '全部' })} ${plants.length}` },
    { value: 'thirsty', label: `${tx({ vi: 'Cần tưới', en: 'To water', zh: '待浇水' })} ${props.dueWater}` },
    { value: 'hungry', label: `${tx({ vi: 'Cần bón', en: 'To feed', zh: '待施肥' })} ${props.dueFertilize}` },
    { value: 'recovering', label: `${tx({ vi: 'Đang phục hồi', en: 'Recovering', zh: '恢复中' })} ${props.recovering}` },
  ];
  const select = `${INPUT} !w-auto max-w-full !text-sm font-bold`;

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <div className="relative flex-1 sm:min-w-[260px]">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" aria-hidden />
            <input
              type="search"
              value={props.searchQuery}
              onChange={(e) => props.onSearchChange(e.target.value)}
              aria-label={tx({ vi: 'Tìm cây trong vườn', en: 'Search your plants', zh: '搜索花园植物' })}
              placeholder={tx({ vi: 'Tìm theo tên cây, loại chậu', en: 'Search by plant or pot', zh: '按植物或花盆搜索' })}
              className={`${INPUT} !pl-10`}
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <select value={zoneFilter} onChange={(e) => props.onZoneFilterChange(e.target.value as 'all' | GardenZoneId)} aria-label={tx({ vi: 'Lọc theo vị trí', en: 'Filter by spot', zh: '按位置筛选' })} className={select}>
              <option value="all">{tx({ vi: 'Mọi vị trí', en: 'All spots', zh: '所有位置' })}</option>
              {Object.values(GARDEN_ZONES).map((z) => <option key={z.id} value={z.id}>{zoneShort(z)}</option>)}
            </select>
            <select value={sortBy} onChange={(e) => props.onSortByChange(e.target.value as GardenPlantSortOption)} aria-label={tx({ vi: 'Sắp xếp', en: 'Sort', zh: '排序' })} className={select}>
              <option value="urgency">{tx({ vi: 'Cần chăm trước', en: 'Needs care first', zh: '优先需养护' })}</option>
              <option value="newest">{tx({ vi: 'Mới trồng trước', en: 'Newest first', zh: '最新种植' })}</option>
              <option value="name_asc">{tx({ vi: 'Tên A đến Z', en: 'Name A to Z', zh: '名称排序' })}</option>
            </select>
          </div>
        </div>
        <Segmented label={tx({ vi: 'Lọc theo tình trạng', en: 'Filter by status', zh: '按状态筛选' })} options={filters} value={statusFilter} onChange={props.onStatusFilterChange} />
      </div>

      {filteredPlants.length === 0 ? (
        <div className={`${CARD} space-y-4 p-8 text-center`}>
          <p className="text-base text-forest-950 dark:text-cream-50">{tx({ vi: 'Không có chậu nào khớp bộ lọc.', en: 'No plants match these filters.', zh: '没有符合筛选条件的植物。' })}</p>
          <button
            type="button"
            onClick={() => {
              props.onSearchChange('');
              props.onStatusFilterChange('all');
              props.onZoneFilterChange('all');
            }}
            className={BTN_SECONDARY}
          >
            {tx({ vi: 'Xóa bộ lọc', en: 'Clear filters', zh: '清除筛选' })}
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {filteredPlants.map((plant) => (
            <li key={plant.id}>
              <CompactPlantCard
                plant={plant}
                zoneLabel={zoneShort(GARDEN_ZONES[inferPlantZone(plant, props.gardenType, props.zonesMap)])}
                onOpen={props.onOpenPlant}
                onWatered={props.onWatered}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
