import React from 'react';
import { Cpu } from 'lucide-react';
import type { LeafVisualAnalysis } from './types.ts';
import type { MatchLevel, ScoredDisease } from '../../engines/clinic/diagnosticEngine.ts';
import { PLANT_DISEASES } from '../../data/plantDiseases.ts';
import { tx } from '../../utils/localeUtils.ts';
import { CARD, FOCUS, L, MUTED } from '../calendar/shared.tsx';
import { PART_OPTIONS, SPACE, SUNLIGHT, SYMPTOM_BY_ID, WATERING } from './symptomCatalog.ts';
import { BODY, viewDisease, type ClinicLang } from './TreatmentPlan.tsx';

export const algorithmName = (): string => tx({ vi: 'Thuật toán khám bệnh', en: 'Diagnosis algorithm', zh: '诊断算法' });

const VISUAL_CLUE: Record<string, () => string> = {
  white_patch: () => tx({ vi: 'Ảnh có mảng trắng', en: 'White patches in the photo', zh: '照片中有白斑' }),
  rust_orange: () => tx({ vi: 'Ảnh có đốm màu cam', en: 'Orange spots in the photo', zh: '照片中有橙色斑点' }),
  fine_stippling: () => tx({ vi: 'Ảnh có chấm nhỏ li ti', en: 'Fine speckling in the photo', zh: '照片中有细小斑点' }),
  dark_necrosis: () => tx({ vi: 'Ảnh có đốm nâu, đen', en: 'Brown or black spots in the photo', zh: '照片中有褐黑斑' }),
  edge_scorch: () => tx({ vi: 'Ảnh có mép lá cháy', en: 'Burnt leaf edges in the photo', zh: '照片中叶缘焦枯' }),
  bleached_patch: () => tx({ vi: 'Ảnh có mảng bạc trắng', en: 'Bleached patches in the photo', zh: '照片中有漂白斑块' }),
  chlorosis: () => tx({ vi: 'Ảnh có vùng lá vàng', en: 'Yellow leaf areas in the photo', zh: '照片中叶片发黄' }),
  general_yellowing: () => tx({ vi: 'Ảnh có vùng lá vàng', en: 'Yellow leaf areas in the photo', zh: '照片中叶片发黄' }),
  fungal_lesion: () => tx({ vi: 'Ảnh có vết đốm hoặc mảng trắng', en: 'Spots or white patches in the photo', zh: '照片中有病斑或白斑' }),
  stress_margin: () => tx({ vi: 'Ảnh có mép lá cháy', en: 'Burnt leaf edges in the photo', zh: '照片中叶缘焦枯' }),
};

/** Đổi mã căn cứ của thuật toán thành lời. Từ khóa trong mô tả gộp làm một vì từ khóa gốc chỉ có tiếng Việt và tiếng Anh */
const clueTexts = (r: ScoredDisease): string[] => {
  const option = (list: { value: string; label: Parameters<typeof L>[0] }[], v: string) => list.find((o) => o.value === v)?.label;
  const out = r.matchedClues.map((clue) => {
    const at = clue.indexOf(':');
    const kind = clue.slice(0, at);
    const v = clue.slice(at + 1);
    if (kind === 'symptom') return L(SYMPTOM_BY_ID[v].label);
    if (kind === 'visual') return VISUAL_CLUE[v]?.();
    if (kind === 'kw') return tx({ vi: 'Lời kể của bạn', en: 'Your description', zh: '您的描述' });
    if (kind === 'host') return tx({ vi: 'Cây này hay gặp', en: 'Common on this plant', zh: '该植物常见' });
    const label = kind === 'part' ? PART_OPTIONS.find((p) => p.id === v)?.label : kind === 'watering' ? option(WATERING, v) : kind === 'sunlight' ? option(SUNLIGHT, v) : kind === 'space' ? option(SPACE, v) : undefined;
    return label && L(label);
  });
  return [...new Set(out.filter((x): x is string => Boolean(x)))];
};

const pct = (n: number) => `${Math.round(n * 100)}%`;

const LeafReadings: React.FC<{ photo: LeafVisualAnalysis }> = ({ photo }) => {
  const m = photo.metrics;
  const rows: [string, number][] = [
    [tx({ vi: 'Vàng lá', en: 'Yellowing', zh: '发黄' }), m.chlorosisRatio],
    [tx({ vi: 'Đốm nâu, đen', en: 'Brown or black spots', zh: '褐黑斑' }), m.necrosisRatio],
    [tx({ vi: 'Mảng trắng', en: 'White patches', zh: '白斑' }), m.whitePatchRatio],
    [tx({ vi: 'Đốm màu cam', en: 'Orange spots', zh: '橙色斑' }), m.rustOrangeRatio],
    [tx({ vi: 'Cháy mép lá', en: 'Burnt edges', zh: '叶缘焦枯' }), m.edgeScorchRatio],
  ];
  return (
    <div className="space-y-3">
      <h3 className="text-base font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Đo màu trên ảnh lá', en: 'Color readings from your photo', zh: '叶片照片颜色测量' })}</h3>
      {photo.isLikelyPlant ? (
        <>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-5">
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt className={`text-sm ${MUTED}`}>{label}</dt>
                <dd className="text-xl font-bold tabular-nums text-forest-950 dark:text-cream-50">{pct(value)}</dd>
              </div>
            ))}
          </dl>
          <p className={`text-base leading-relaxed ${MUTED}`}>{tx({ vi: 'Tỷ lệ ước tính trên phần lá trong ảnh. Nền ảnh và ánh sáng có thể làm lệch số đo.', en: 'Estimated share of the leaf area in the photo. Background and lighting can skew it.', zh: '为照片中叶片面积的估算占比，背景和光线可能影响结果。' })}</p>
        </>
      ) : (
        <p className={BODY}>{tx({ vi: 'Thuật toán không thấy rõ lá trong ảnh nên chưa tính ảnh vào điểm. Hãy chụp gần một chiếc lá.', en: 'The algorithm could not make out a leaf, so the photo is not scored. Try a close-up of one leaf.', zh: '算法未能识别出叶片，因此照片未计入评分。请近距离拍摄一片叶子。' })}</p>
      )}
    </div>
  );
};

export const AlgorithmReport: React.FC<{
  top: ScoredDisease[];
  level: MatchLevel;
  conflict: boolean;
  photo?: LeafVisualAnalysis;
  shownId?: string;
  lang: ClinicLang;
  levelBadge: React.ReactNode;
  onPick: (id: string) => void;
}> = ({ top, level, conflict, photo, shownId, lang, levelBadge, onPick }) => {
  const first = top[0] && viewDisease(top[0].entry, lang);
  const max = top[0]?.totalScore || 1;
  return (
    <section className={`${CARD} space-y-6 p-5 sm:p-7`}>
      <div className="space-y-2">
        <p className="flex items-center gap-2 text-base font-bold text-herbal-700 dark:text-herbal-500">
          <Cpu className="h-5 w-5" aria-hidden />
          {algorithmName()}
        </p>
        <h2 className="text-balance font-serif text-2xl font-bold text-forest-950 dark:text-cream-50 sm:text-3xl">
          {!first
            ? tx({ vi: 'Chưa có bệnh nào khớp', en: 'Nothing matches yet', zh: '暂无匹配结果' })
            : level === 'unclear'
              ? tx({ vi: 'Chưa đủ dấu hiệu để kết luận', en: 'Not enough signs to decide', zh: '症状不足，暂无法判断' })
              : first.name}
        </h2>
        {level !== 'unclear' && <div>{levelBadge}</div>}
        <p className={BODY}>
          {tx({
            vi: `Đã so với ${PLANT_DISEASES.length} hồ sơ bệnh. Điểm dùng để xếp hạng các bệnh với nhau, không phải xác suất.`,
            en: `Compared with ${PLANT_DISEASES.length} problem profiles. Points rank the problems against each other and are not a probability.`,
            zh: `已与 ${PLANT_DISEASES.length} 份病害档案比对。分数仅用于排序，并非概率。`,
          })}
        </p>
      </div>

      {conflict && (
        <p className="rounded-2xl bg-amber-100 p-4 text-base leading-relaxed text-amber-950 dark:bg-amber-900/40 dark:text-amber-100">
          {tx({ vi: 'Ảnh và dấu hiệu bạn chọn chỉ về hai hướng khác nhau. Hãy xem lại cây, hoặc chụp gần đúng chỗ bệnh.', en: 'Your photo and the signs you picked point in different directions. Check the plant again, or take a closer photo of the affected spot.', zh: '照片与所选症状指向不同。请再次检查植株，或近距离拍摄病部。' })}
        </p>
      )}

      {top.length > 0 && (
        <ol className="divide-y divide-forest-100 border-y border-forest-100 dark:divide-white/10 dark:border-white/10">
          {top.map((r) => {
            const v = viewDisease(r.entry, lang);
            const clues = clueTexts(r);
            const on = shownId === v.id;
            return (
              <li key={v.id}>
                <button type="button" aria-pressed={on} onClick={() => onPick(v.id)} className={`grid w-full gap-x-6 gap-y-2 px-2 py-4 text-left hover:bg-forest-50 dark:hover:bg-white/5 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-center ${on ? 'bg-forest-50 dark:bg-white/10' : ''} ${FOCUS}`}>
                  <span className="min-w-0">
                    <span className="block text-base font-bold leading-snug text-forest-950 dark:text-cream-50">{v.name}</span>
                    {clues.length > 0 && <span className={`block text-base leading-relaxed ${MUTED}`}>{tx({ vi: 'Căn cứ: ', en: 'Based on: ', zh: '依据：' })}{clues.join(tx({ vi: '; ', en: '; ', zh: '；' }))}</span>}
                  </span>
                  <span className="flex items-center gap-3">
                    <span aria-hidden className="h-2.5 flex-1 overflow-hidden rounded-full bg-forest-100 dark:bg-white/10">
                      <span className="block h-full rounded-full bg-herbal-600" style={{ width: pct(r.totalScore / max) }} />
                    </span>
                    <span className="w-20 text-right text-base font-bold tabular-nums text-forest-950 dark:text-cream-50">
                      {Math.round(r.totalScore * 100)} {tx({ vi: 'điểm', en: 'pts', zh: '分' })}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      )}

      {photo && <LeafReadings photo={photo} />}
    </section>
  );
};
