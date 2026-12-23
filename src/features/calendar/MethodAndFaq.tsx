import React from 'react';
import { CROP_SOURCES, GENERAL_SOURCES } from '../../data/cropCalendar.ts';
import { CALENDAR_FAQS } from '../../data/cropCalendarContent.ts';
import { tx } from '../../utils/localeUtils.ts';
import { CARD, FOCUS, L, MUTED, Section } from './shared.tsx';

export const MethodAndFaq: React.FC = () => (
  <>
    <Section id="hoi-dap" title={tx({ vi: 'Câu hỏi thường gặp', en: 'Frequently asked questions', zh: '常见问题' })}>
      <div className={`${CARD} divide-y divide-forest-100 px-5 dark:divide-white/10 sm:px-7`}>
        {CALENDAR_FAQS.map((f) => (
          <details key={f.q.en}>
            <summary className={`cursor-pointer py-4 text-base font-bold text-forest-950 dark:text-cream-50 ${FOCUS}`}>{L(f.q)}</summary>
            <p className="max-w-3xl pb-5 text-base leading-relaxed text-gray-700 dark:text-gray-300">{L(f.a)}</p>
          </details>
        ))}
      </div>
    </Section>

    <Section
      id="nguon"
      title={tx({ vi: 'Cách lập lịch và nguồn', en: 'Method and sources', zh: '编制方法与来源' })}
      intro={tx({
        vi: 'Cây nào có khung gieo đã công bố cho đúng miền thì lịch theo nguồn đó. Phần còn lại do ban biên tập ước lượng từ nhu cầu nhiệt của cây và khí hậu nhiều năm, và ghi rõ trong từng cây. Thời tiết mỗi năm có thể làm lệch 2 đến 3 tuần.',
        en: 'Where a sowing window has been published for a region, the calendar follows it. The rest are editorial estimates from crop heat needs and long-term climate, labelled on each crop. Weather can shift timing by 2 to 3 weeks in any year.',
        zh: '已有公开播种期的作物和地区，日历以该来源为准。其余为编辑部根据作物温度需求和多年气候估算，并在每种作物中注明。每年天气可能使时间相差2至3周。',
      })}
    >
      <ol className={`list-decimal space-y-2 pl-7 text-sm leading-relaxed ${MUTED}`}>
        {[...Object.values(CROP_SOURCES), ...GENERAL_SOURCES].map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-2 hover:text-forest-900 dark:hover:text-cream-100 ${FOCUS}`}>
              {tx({ vi: s.title, en: s.titleEn, zh: s.titleEn })}
            </a>
            . {tx({ vi: s.source, en: s.sourceEn, zh: s.sourceEn })}
          </li>
        ))}
      </ol>
    </Section>
  </>
);
