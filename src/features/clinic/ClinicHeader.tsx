import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ClipboardList, MessageSquare, Stethoscope } from 'lucide-react';
import { CLINIC_SEO, type ClinicTabId } from '../../data/clinicContent.ts';
import { PLANT_DISEASES } from '../../data/plantDiseases.ts';
import { FOCUS, L, MUTED } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';

export const CLINIC_TAB_PATHS = Object.fromEntries(Object.entries(CLINIC_SEO).map(([id, s]) => [id, s.path])) as Record<ClinicTabId, string>;

const TABS = [
  { id: 'studio' as const, icon: Stethoscope },
  { id: 'encyclopedia' as const, icon: BookOpen },
  { id: 'history' as const, icon: ClipboardList },
  { id: 'community' as const, icon: MessageSquare },
];

export const ClinicHeader: React.FC<{ tab: ClinicTabId; active: number }> = ({ tab, active }) => {
  const n = PLANT_DISEASES.length;
  const heading = {
    studio: tx({ vi: 'Cây của bạn đang bị gì?', en: 'What is wrong with your plant?', zh: '您的植物怎么了？' }),
    encyclopedia: tx({ vi: 'Kho bệnh và cách pha', en: 'Problem library and mixes', zh: '病害库与配制' }),
    history: tx({ vi: 'Sổ khám của bạn', en: 'Your health log', zh: '您的植物病历' }),
    community: tx({ vi: 'Hỏi người trồng cây khác', en: 'Ask other growers', zh: '向其他种植者提问' }),
  }[tab];
  const intro = {
    studio: tx({
      vi: `Chọn những dấu hiệu bạn thấy hoặc thêm ảnh lá. Thuật toán chấm điểm ${n} bệnh và lỗi chăm sóc hay gặp ở cây chậu, hỏi thêm vài câu rồi chỉ cách xử lý từng ngày.`,
      en: `Pick the signs you see or add a leaf photo. The algorithm scores ${n} common diseases and care problems of potted plants, asks a few questions, then gives you a day-by-day plan.`,
      zh: `选择您看到的症状或添加叶片照片。算法为 ${n} 种盆栽常见病害和养护问题评分，追问几句后给出逐日处理计划。`,
    }),
    encyclopedia: tx({
      vi: `${n} bệnh, sâu hại, thiếu chất và lỗi chăm sóc, kèm nguồn đối chiếu. Phía dưới là máy tính lượng pha theo bình xịt của bạn.`,
      en: `${n} diseases, pests, deficiencies and care problems, each with sources. Below is a calculator for your sprayer size.`,
      zh: `${n} 种病害、虫害、缺素与养护问题，均附参考来源。下方可按喷壶容量计算用量。`,
    }),
    history: tx({
      vi: 'Các lần khám đã lưu nằm trên máy này. Đánh dấu việc đã làm và ghi lại cây thay đổi thế nào.',
      en: 'Saved checks stay on this device. Tick off what you have done and note how the plant changes.',
      zh: '已保存的检查记录只在本设备上。勾选已完成事项，并记录植株变化。',
    }),
    community: tx({
      vi: 'Chưa chắc cây bị gì thì gửi ảnh và mô tả lên đây. Biết câu trả lời thì giúp người khác một tay.',
      en: 'Not sure what is wrong? Post photos and a description. If you know an answer, help someone out.',
      zh: '不确定问题所在？请发布照片和描述。如果您知道答案，也请帮帮别人。',
    }),
  }[tab];

  return (
    <header className="space-y-6 print:hidden">
      <div className="max-w-3xl space-y-3">
        <h1 className="text-balance font-serif text-3xl font-bold leading-tight text-forest-950 dark:text-cream-50 sm:text-4xl">{heading}</h1>
        <p className={`text-base leading-relaxed sm:text-lg ${MUTED}`}>{intro}</p>
      </div>
      <nav aria-label={tx({ vi: 'Các mục Bác sĩ cây trồng', en: 'Plant doctor sections', zh: '植物医生栏目' })} className="grid grid-cols-2 gap-1 rounded-2xl bg-forest-50 p-1 dark:bg-charcoal-900 lg:flex lg:w-fit">
        {TABS.map(({ id, icon: Icon }) => (
          <Link
            key={id}
            to={CLINIC_TAB_PATHS[id]}
            aria-current={tab === id ? 'page' : undefined}
            className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3 text-sm font-bold transition-colors lg:px-4 ${FOCUS} ${
              tab === id ? 'bg-forest-900 text-white dark:bg-herbal-700' : 'text-forest-900 hover:bg-white dark:text-cream-100 dark:hover:bg-white/10'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden />
            <span>{L(CLINIC_SEO[id].crumb)}</span>
            {id === 'history' && active > 0 && (
              <span className="ml-auto grid h-6 min-w-6 place-items-center rounded-full bg-terracotta-600 px-1.5 text-xs text-white" aria-label={tx({ vi: `${active} cây đang xử lý`, en: `${active} in treatment`, zh: `${active} 株处理中` })}>
                {active}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </header>
  );
};
