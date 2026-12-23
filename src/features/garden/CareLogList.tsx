import React from 'react';
import { Trash2 } from 'lucide-react';
import type { GardenCareLog } from '../../types/index.ts';
import { FOCUS, MUTED } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { CARE_UI, formatDay, logSummary } from './careUi.tsx';

export const CareLogList: React.FC<{ logs: GardenCareLog[]; showPlant?: boolean; onDelete: (log: GardenCareLog) => void }> = ({ logs, showPlant, onDelete }) => (
  <ul className="divide-y divide-forest-100 dark:divide-white/10">
    {logs.map((l) => {
      const { icon: Icon, tone } = CARE_UI[l.care_type];
      return (
        <li key={l.id} className="flex items-center gap-3 py-2">
          <Icon className={`h-5 w-5 shrink-0 ${tone}`} aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="text-base text-forest-950 dark:text-cream-50">
              {showPlant && <strong>{l.plant_name}: </strong>}
              {logSummary(l)}
            </p>
            <p className={`text-sm break-words ${MUTED}`}>
              {formatDay(l.date)}
              {l.note && ` · ${l.note}`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onDelete(l)}
            aria-label={tx({ vi: `Xóa dòng ${logSummary(l)}, ${l.plant_name}`, en: `Delete ${logSummary(l)}, ${l.plant_name}`, zh: `删除 ${logSummary(l)}，${l.plant_name}` })}
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-gray-500 hover:bg-forest-50 hover:text-terracotta-700 dark:text-gray-400 dark:hover:bg-white/10 ${FOCUS}`}
          >
            <Trash2 className="h-4 w-4" aria-hidden />
          </button>
        </li>
      );
    })}
  </ul>
);
