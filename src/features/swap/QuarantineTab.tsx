import React, { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ExternalLink, Search, Trash2 } from 'lucide-react';
import type { QuarantineTrackerEntry, SwapItemFormat } from './types.ts';
import { INVASIVE_PLANTS, INVASIVE_SOURCE } from '../../data/invasivePlants.ts';
import { PACKING_GUIDES } from '../../data/swapPacking.ts';
import { QUARANTINE_DAYS, quarantineStatus } from '../../engines/swap/quarantine.ts';
import { findInvasive, isProtectedName } from '../../engines/swap/swapSafety.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, L, MUTED, Section, Segmented } from '../calendar/shared.tsx';
import { formatDay, INPUT, LABEL } from '../garden/careUi.tsx';
import { addDays, dayKey } from '../../utils/dayKey.ts';
import { tx } from '../../utils/localeUtils.ts';
import { formatLabel, FORMATS } from './shared.tsx';

interface Props {
  entries: QuarantineTrackerEntry[];
  onAdd: (name: string, receivedDate: string, targetDays: number) => void;
  onCheck: (id: string, clean: boolean) => void;
  onRemove: (id: string) => void;
}

const EXTENSION_LINKS = [
  { name: 'University of Illinois Extension', url: 'https://extension.illinois.edu/houseplants/get-started' },
  { name: 'WSU Extension', url: 'https://extension.wsu.edu/pnw-gardeners-handbook/chapter-14-houseplants/' },
];

const Entry: React.FC<{ entry: QuarantineTrackerEntry; onCheck: Props['onCheck']; onRemove: Props['onRemove'] }> = ({ entry, onCheck, onRemove }) => {
  const today = dayKey();
  const s = quarantineStatus(entry, today);
  const sick = entry.checks?.some((c) => c.date === today && !c.clean);
  return (
    <li className={`${CARD} space-y-4 p-5`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-lg font-bold text-forest-950 dark:text-cream-50">{entry.plant_name}</h3>
          <p className={`text-base ${MUTED}`}>
            {s.finished
              ? tx({ vi: `Đã đủ ${s.target} ngày`, en: `${s.target} days are up`, zh: `已满 ${s.target} 天` })
              : tx({ vi: `Ngày ${s.day} trên ${s.target}, xong vào ${formatDay(s.endDate).toLowerCase()}`, en: `Day ${s.day} of ${s.target}, ends ${formatDay(s.endDate)}`, zh: `第 ${s.day} 天，共 ${s.target} 天，${formatDay(s.endDate)}结束` })}
          </p>
        </div>
        <button type="button" onClick={() => onRemove(entry.id)} aria-label={tx({ vi: `Xóa ${entry.plant_name} khỏi sổ`, en: `Remove ${entry.plant_name}`, zh: `移除 ${entry.plant_name}` })} className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-gray-600 hover:bg-forest-50 dark:text-gray-400 dark:hover:bg-white/10 ${FOCUS}`}>
          <Trash2 className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-forest-100 dark:bg-white/15" aria-hidden>
        <div className="h-full rounded-full bg-herbal-600" style={{ width: `${Math.min(100, ((s.day - 1) / s.target) * 100)}%` }} />
      </div>
      {sick ? (
        <p className="text-base leading-relaxed text-forest-950 dark:text-cream-50">
          {tx({ vi: 'Đã đếm lại từ hôm nay. Để cây xa hơn, rửa tay sau khi chạm vào và', en: 'The count restarts today. Move the plant further away, wash your hands after touching it and', zh: '已从今天重新计算。请把植株移远，接触后洗手，并' })}{' '}
          <Link to="/bac-si-cay-trong" className="font-bold underline underline-offset-4">
            {tx({ vi: 'hỏi Bác sĩ cây trồng', en: 'ask the Plant Doctor', zh: '咨询植物医生' })}
          </Link>
          .
        </p>
      ) : s.finished ? (
        <p className="text-base leading-relaxed text-forest-950 dark:text-cream-50">{tx({ vi: 'Soi lại lần cuối. Nếu sạch thì đưa cây vào vườn và xóa khỏi sổ.', en: 'Check it one last time. If it is clean, move it into the garden and remove it from the log.', zh: '最后再检查一次，若干净即可移入花园并从记录中移除。' })}</p>
      ) : s.overdue ? (
        <p className="text-base font-semibold text-terracotta-700 dark:text-terracotta-500">{tx({ vi: 'Đã hơn 3 ngày chưa soi cây.', en: 'Not checked for more than 3 days.', zh: '已超过 3 天未检查。' })}</p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={s.checkedToday && !sick} onClick={() => onCheck(entry.id, true)} className={s.checkedToday && !sick ? BTN_SECONDARY : BTN_PRIMARY}>
          <Check className="h-4 w-4" aria-hidden />
          {s.checkedToday && !sick ? tx({ vi: 'Hôm nay sạch', en: 'Clean today', zh: '今天正常' }) : tx({ vi: 'Đã soi, không thấy sâu bệnh', en: 'Checked, no pests', zh: '已检查，无病虫害' })}
        </button>
        {!sick && (
          <button type="button" onClick={() => onCheck(entry.id, false)} className={BTN_SECONDARY}>
            {tx({ vi: 'Thấy sâu bệnh', en: 'Found a problem', zh: '发现病虫害' })}
          </button>
        )}
      </div>
    </li>
  );
};

export const QuarantineTab: React.FC<Props> = ({ entries, onAdd, onCheck, onRemove }) => {
  const id = useId();
  const [name, setName] = useState('');
  const [date, setDate] = useState(dayKey());
  const [days, setDays] = useState<'14' | '21'>('21');
  const [format, setFormat] = useState<SwapItemFormat>('cutting');
  const [query, setQuery] = useState('');
  const guide = PACKING_GUIDES[format];
  const hit = useMemo(() => findInvasive(query), [query]);
  const guarded = isProtectedName(query);

  return (
    <div className="space-y-14">
      <Section
        id="so-cach-ly"
        title={tx({ vi: 'Sổ cách ly', en: 'Quarantine log', zh: '隔离记录' })}
        intro={
          <>
            {tx({ vi: 'Các trung tâm khuyến nông đại học khuyên để cây mới riêng khoảng hai đến ba tuần:', en: 'University extension services suggest keeping a new plant apart for around two to three weeks:', zh: '大学农业推广机构建议新植物单独放置约两到三周：' })}{' '}
            {EXTENSION_LINKS.map((l, i) => (
              <React.Fragment key={l.url}>
                {i > 0 && ', '}
                <a href={l.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                  {l.name}
                </a>
              </React.Fragment>
            ))}
            .
          </>
        }
      >
        <div className="grid items-start gap-6 lg:grid-cols-[22rem_1fr]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim() || !date) return;
              onAdd(name.trim(), date, Number(days));
              setName('');
            }}
            className={`${CARD} space-y-4 p-5`}
          >
            <div>
              <label htmlFor={`${id}-name`} className={LABEL}>{tx({ vi: 'Cây mới về', en: 'New plant', zh: '新到的植物' })}</label>
              <input id={`${id}-name`} required value={name} maxLength={120} onChange={(e) => setName(e.target.value)} className={INPUT} />
            </div>
            <div>
              <label htmlFor={`${id}-date`} className={LABEL}>{tx({ vi: 'Ngày nhận', en: 'Received on', zh: '收到日期' })}</label>
              <input id={`${id}-date`} type="date" required value={date} min={addDays(dayKey(), -60)} max={dayKey()} onChange={(e) => setDate(e.target.value)} className={INPUT} />
            </div>
            <div>
              <span className={LABEL}>{tx({ vi: 'Để riêng trong', en: 'Keep apart for', zh: '隔离时长' })}</span>
              <Segmented label={tx({ vi: 'Số ngày cách ly', en: 'Quarantine length', zh: '隔离天数' })} value={days} onChange={setDays} options={QUARANTINE_DAYS.map((d) => ({ value: String(d) as '14' | '21', label: tx({ vi: `${d} ngày`, en: `${d} days`, zh: `${d} 天` }) }))} />
            </div>
            <button type="submit" className={`${BTN_PRIMARY} w-full`}>
              {tx({ vi: 'Thêm vào sổ', en: 'Add to log', zh: '加入记录' })}
            </button>
            <p className={`text-sm ${MUTED}`}>{tx({ vi: 'Sổ lưu trên máy này.', en: 'The log is kept on this device.', zh: '记录保存在此设备上。' })}</p>
          </form>
          <div className="space-y-6">
            {entries.length > 0 && (
              <ul className="grid gap-5 xl:grid-cols-2">
                {entries.map((e) => (
                  <Entry key={e.id} entry={e} onCheck={onCheck} onRemove={onRemove} />
                ))}
              </ul>
            )}
            <div>
              <h3 className="font-serif text-xl font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Mỗi lần soi, nhìn những chỗ này', en: 'Where to look each time', zh: '每次检查这些部位' })}</h3>
              <ul className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {[
                  [tx({ vi: 'Mặt dưới lá', en: 'Under the leaves', zh: '叶背' }), tx({ vi: 'Nhện đỏ, rệp, bọ phấn trắng và trứng thường nằm ở đây.', en: 'Spider mites, aphids, whitefly and eggs usually sit here.', zh: '红蜘蛛、蚜虫、粉虱和虫卵多在此处。' })],
                  [tx({ vi: 'Nách lá và thân', en: 'Leaf joints and stems', zh: '叶腋与茎' }), tx({ vi: 'Tìm đốm trắng như bông hoặc vảy nâu bám chặt.', en: 'Look for white cottony spots or brown bumps that cling on.', zh: '查看白色棉絮状斑点或紧贴的褐色硬壳。' })],
                  [tx({ vi: 'Mặt đất', en: 'Soil surface', zh: '土面' }), tx({ vi: 'Lay nhẹ chậu xem có ruồi nhỏ bay lên, có mốc trắng không.', en: 'Shake the pot gently and watch for tiny flies or white mould.', zh: '轻晃花盆，看是否有小飞虫或白霉。' })],
                  [tx({ vi: 'Lỗ thoát nước', en: 'Drainage holes', zh: '排水孔' }), tx({ vi: 'Nhấc chậu lên xem có sên, kiến hoặc rễ thâm đen.', en: 'Lift the pot and check for slugs, ants or blackened roots.', zh: '抬起花盆，看有无蛞蝓、蚂蚁或发黑的根。' })],
                ].map(([title, text]) => (
                  <li key={title}>
                    <p className="font-bold text-forest-950 dark:text-cream-50">{title}</p>
                    <p className={`text-base leading-relaxed ${MUTED}`}>{text}</p>
                  </li>
                ))}
              </ul>
              <p className={`mt-4 text-base leading-relaxed ${MUTED}`}>{tx({ vi: 'Tưới và tỉa cây mới sau cùng, dùng kéo riêng hoặc lau sạch kéo trước khi sang cây khác.', en: 'Water and prune the new plant last, and use separate scissors or wipe them before moving on.', zh: '最后再给新植物浇水修剪，剪刀单独使用或擦净后再用于其他植物。' })}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="dong-goi"
        title={tx({ vi: 'Đóng gói gửi xa', en: 'Packing for the post', zh: '打包邮寄' })}
        aside={<Segmented label={tx({ vi: 'Dạng giống', en: 'Form', zh: '形态' })} value={format} onChange={setFormat} options={FORMATS.map((value) => ({ value, label: formatLabel(value) }))} />}
      >
        <div className={`${CARD} grid gap-8 p-5 sm:p-7 lg:grid-cols-[1fr_1.4fr]`}>
          <div className="space-y-5">
            <p className="text-lg leading-relaxed text-forest-950 dark:text-cream-50">{L(guide.far)}</p>
            <div>
              <h3 className="font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Cần chuẩn bị', en: 'You will need', zh: '准备材料' })}</h3>
              <ul className={`mt-2 list-disc space-y-1 pl-5 text-base ${MUTED}`}>
                {guide.materials.map((m) => <li key={m.en}>{L(m)}</li>)}
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <ol className="space-y-3">
              {guide.steps.map((s, i) => (
                <li key={s.en} className="flex gap-3 text-base leading-relaxed text-forest-950 dark:text-cream-50">
                  <span className="font-serif text-xl font-bold leading-snug text-herbal-700 dark:text-herbal-500">{i + 1}</span>
                  {L(s)}
                </li>
              ))}
            </ol>
            <p className="rounded-2xl bg-terracotta-50 px-4 py-3 text-base text-forest-950 dark:bg-terracotta-700/30 dark:text-cream-50">{L(guide.avoid)}</p>
          </div>
        </div>
      </Section>

      <Section
        id="loai-khong-trao-doi"
        title={tx({ vi: 'Loài không nên cho đi', en: 'Plants not to pass on', zh: '不应赠送的物种' })}
        intro={tx({
          vi: 'Vài cây quen thuộc như lược vàng hay bông ổi nằm trong danh mục 28 loài thực vật ngoại lai xâm hại, áp dụng từ 15/12/2026.',
          en: 'Some familiar plants, such as Callisia fragrans and Lantana camara, are among the 28 plants on Vietnam’s invasive alien species list in force since 15 December 2026.',
          zh: '一些常见植物（如香锦竹草和马缨丹）属于 2026 年 12 月 15 日起施行的 28 种外来入侵植物名录。',
        })}
      >
        <div className="max-w-2xl space-y-3">
          <label htmlFor={`${id}-species`} className={LABEL}>{tx({ vi: 'Tra tên cây trước khi đăng tin', en: 'Check a plant name before posting', zh: '发布前查询植物名称' })}</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" aria-hidden />
            <input id={`${id}-species`} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tx({ vi: 'Tên thường gọi hoặc tên khoa học', en: 'Common or scientific name', zh: '俗名或学名' })} className={`${INPUT} pl-11`} />
          </div>
          {query.trim().length > 1 && (
            <p role="status" className={`rounded-2xl px-4 py-3 text-base leading-relaxed text-forest-950 dark:text-cream-50 ${hit || guarded ? 'bg-terracotta-50 dark:bg-terracotta-700/30' : 'bg-herbal-50 dark:bg-herbal-500/10'}`}>
              {hit?.certain
                ? tx({ vi: `${hit.plant.vi} (${hit.plant.sci}) nằm trong danh mục. Đừng nhân giống hay cho người khác.`, en: `${hit.plant.en} (${hit.plant.sci}) is on the list. Do not propagate it or pass it on.`, zh: `${hit.plant.zh}（${hit.plant.sci}）在名录中，请勿繁殖或转赠。` })
                : hit
                ? tx({ vi: `Tên này có thể chỉ ${hit.plant.sci}, loài nằm trong danh mục, nhưng cũng dùng cho cây khác. Hãy so tên khoa học.`, en: `This name may mean ${hit.plant.sci}, which is on the list, but it is also used for other plants. Compare the scientific name.`, zh: `此名称可能指名录中的 ${hit.plant.sci}，但也用于其他植物，请核对学名。` })
                : guarded
                ? tx({ vi: 'Nhóm lan, sâm này hay bị lấy từ rừng. Chỉ trao đổi cây nhân giống có nguồn gốc rõ ràng.', en: 'These orchids and ginsengs are often taken from the wild. Only swap nursery-raised plants with a clear origin.', zh: '这类兰花和人参常被从野外采挖，只交换来源清楚的人工繁育植株。' })
                : tx({ vi: 'Không thấy tên này trong danh mục. Cây có nhiều tên gọi, nên thử thêm tên khoa học.', en: 'This name is not on the list. Plants have many names, so try the scientific name as well.', zh: '名录中没有此名称。植物别名较多，建议再用学名查询。' })}
            </p>
          )}
        </div>
        <details>
          <summary className={`w-fit cursor-pointer rounded-xl py-2 text-base font-bold text-forest-950 dark:text-cream-50 ${FOCUS}`}>{tx({ vi: 'Xem cả 28 loài', en: 'See all 28 species', zh: '查看全部 28 种' })}</summary>
          <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {INVASIVE_PLANTS.map((x) => (
              <li key={x.sci} className="border-t border-forest-100 pt-2 text-base dark:border-white/10">
                <span className="font-semibold text-forest-950 dark:text-cream-50">{tx({ vi: x.vi, en: x.en, zh: x.zh })}</span> <span className={`italic ${MUTED}`}>{x.sci}</span>
              </li>
            ))}
          </ul>
        </details>
        <p className={`text-base ${MUTED}`}>
          <a href={INVASIVE_SOURCE.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-4">
            {tx({ vi: `Phụ lục VI, ${INVASIVE_SOURCE.name}`, en: 'Appendix VI, Circular 47/2026/TT-BNNMT (in Vietnamese)', zh: '第 47/2026/TT-BNNMT 号通知附录六（越南语）' })}
            <ExternalLink className="h-4 w-4" aria-hidden />
          </a>
        </p>
      </Section>
    </div>
  );
};
