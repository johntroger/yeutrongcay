import fs from 'node:fs/promises';
import path from 'node:path';
import { REPO_ROOT } from './lib/loadEditorialData.mjs';

/**
 * Sinh nội dung HTML đầy đủ cho api/og_render.php, để công cụ tìm kiếm đọc được đúng bài viết
 * mà người dùng thấy (không chỉ tiêu đề và mô tả). Thư mục này được tạo lại ở mỗi lần build, không commit.
 */
export const BOT_CONTENT_DIR = path.join(REPO_ROOT, 'api', 'bot_content');

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const inline = (text) =>
  escapeHtml(text)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');

/** Markdown rút gọn đúng với những gì bài viết trong repo dùng: tiêu đề, danh sách, đậm, nghiêng, liên kết */
export function markdownToHtml(markdown) {
  const out = [];
  let list = null;
  const closeList = () => {
    if (list) out.push(`</${list}>`);
    list = null;
  };
  for (const raw of String(markdown ?? '').split('\n')) {
    const line = raw.trim();
    if (!line) {
      closeList();
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    const bullet = line.match(/^[*-]\s+(.*)$/);
    const numbered = line.match(/^\d+\.\s+(.*)$/);
    if (heading) {
      closeList();
      const level = Math.min(Math.max(heading[1].length, 2), 4);
      out.push(`<h${level}>${inline(heading[2])}</h${level}>`);
    } else if (bullet || numbered) {
      const tag = bullet ? 'ul' : 'ol';
      if (list !== tag) {
        closeList();
        out.push(`<${tag}>`);
        list = tag;
      }
      out.push(`<li>${inline((bullet || numbered)[1])}</li>`);
    } else {
      closeList();
      out.push(`<p>${inline(line)}</p>`);
    }
  }
  closeList();
  return out.join('\n');
}

const LABELS = {
  Vi: { metrics: 'Số liệu chính', steps: 'Các bước thực hiện', faq: 'Câu hỏi thường gặp', refs: 'Nguồn tham khảo', signs: 'Dấu hiệu nhận biết', cause: 'Nguyên nhân', protocol: 'Cách xử lý', prevention: 'Phòng ngừa', safety: 'Lưu ý an toàn', solutions: 'Giải pháp', strengths: 'Điểm mạnh', website: 'Website chính thức', articles: 'Bài viết trong chuyên mục', legal: 'Lưu ý pháp lý' },
  En: { metrics: 'Key figures', steps: 'Step by step', faq: 'Frequently asked questions', refs: 'References', signs: 'Visual signs', cause: 'Cause', protocol: 'What to do', prevention: 'Prevention', safety: 'Safety note', solutions: 'Solutions', strengths: 'Strengths', website: 'Official website', articles: 'Articles in this category', legal: 'Legal note' },
};

const p = (text) => (text ? `<p>${inline(text)}</p>` : '');
const section = (title, body) => (body ? `<h2>${escapeHtml(title)}</h2>\n${body}` : '');
const list = (items) => (items?.length ? `<ul>${items.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>` : '');
const paragraphs = (value) => (Array.isArray(value) ? list(value) : p(value));

const metrics = (items, s) =>
  items?.length
    ? `<ul>${items.map((m) => `<li><strong>${escapeHtml(m[`label${s}`])}:</strong> ${escapeHtml(m.value)}${m.unit ? ` ${escapeHtml(m.unit)}` : ''}${m[`note${s}`] ? `. ${escapeHtml(m[`note${s}`])}` : ''}</li>`).join('')}</ul>`
    : '';

const table = (t, s) => {
  const headers = t?.[`headers${s}`];
  const rows = t?.[`rows${s}`];
  if (!headers?.length || !rows?.length) return '';
  return `<table><thead><tr>${headers.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;
};

const steps = (items) =>
  items?.length
    ? `<ol>${items
        .map((i) => `<li><strong>${inline(i.title)}</strong> ${inline([i.description, i.proTip, i.caution].filter(Boolean).join(' '))}</li>`)
        .join('')}</ol>`
    : '';

const faqs = (items) =>
  items?.length ? items.map((f) => `<h3>${inline(f.question)}</h3>\n${p(f.answer)}`).join('\n') : '';

const references = (items) =>
  items?.length
    ? `<ol>${items
        .map((r) => {
          const label = escapeHtml([r.title, r.source].filter(Boolean).join('. '));
          return `<li>${/^https?:\/\//.test(r.url || '') ? `<a href="${escapeHtml(r.url)}">${label}</a>` : label}</li>`;
        })
        .join('')}</ol>`
    : '';

const join = (...parts) => parts.filter(Boolean).join('\n');

function monetizationBody(a, s) {
  const L = LABELS[s];
  return join(
    p(a[`subtitle${s}`]),
    p(a[`directAnswerSnippet${s}`]),
    section(L.metrics, join(metrics(a.scientificData?.keyMetrics, s), table(a.scientificData?.comparisonTable, s))),
    section(L.steps, steps(a[`sopSteps${s}`])),
    markdownToHtml(a[`deepContent${s}`]),
    section(L.safety, p(a[`urbanSafetyNotice${s}`])),
    section(L.faq, faqs(a[`faqs${s}`])),
    section(L.refs, references(a.references)),
  );
}

function estateBody(a, s) {
  const L = LABELS[s];
  return join(
    p(a[`subtitle${s}`]),
    p(a[`executiveSummary${s}`]),
    section(L.metrics, join(metrics(a.keyMetrics, s), table(a.comparisonTable, s))),
    section(L.steps, steps(a[`steps${s}`])),
    markdownToHtml(a[`deepAnalysis${s}`]),
    section(L.legal, p(a[`legalNote${s}`])),
    section(L.faq, faqs(a[`faqs${s}`])),
    section(L.refs, references(a.references)),
  );
}

function diseaseBody(d, s, clinic) {
  const L = LABELS[s];
  const outcome = clinic.OUTCOME_TEXT[clinic.getDiseaseOutcome(d.id)];
  const lang = s.toLowerCase();
  return join(
    p(`${outcome.label[lang]}. ${outcome.detail[lang]}`),
    section(L.signs, paragraphs(d[`visualSigns${s}`])),
    section(L.cause, paragraphs(d[`cause${s}`])),
    section(L.protocol, paragraphs(d[`organicProtocol${s}`])),
    section(L.prevention, paragraphs(d[`prevention${s}`])),
    section(L.safety, paragraphs(d[`safetyNote${s}`])),
    section(L.refs, references(clinic.DISEASE_SOURCES[d.id].map((x) => ({ title: x.title, source: x.publisher, url: x.url })))),
  );
}

function clinicBody(diseases, clinic, s, prefix, withFaq) {
  const lang = s.toLowerCase();
  const vi = s === 'Vi';
  const groups = [
    ['pest', 'Sâu, rệp, côn trùng', 'Pests'],
    ['fungal', 'Nấm bệnh', 'Fungal diseases'],
    ['bacterial_viral', 'Vi khuẩn, virus', 'Bacteria and viruses'],
    ['nutrient', 'Thiếu chất', 'Nutrient problems'],
    ['environmental', 'Nước, nắng, chăm sóc', 'Water, sun and care'],
  ];
  return join(
    p(clinic.CLINIC_SEO[withFaq ? 'studio' : 'encyclopedia'].description[lang]),
    ...groups.map(([id, nameVi, nameEn]) =>
      section(
        vi ? nameVi : nameEn,
        `<ul>${diseases
          .filter((d) => d.category === id)
          .map((d) => `<li><a href="${prefix}/bac-si-cay-trong/${d.slug}">${escapeHtml(d[`name${s}`])}</a>: ${escapeHtml(d[`visualSigns${s}`][0])}</li>`)
          .join('')}</ul>`,
      ),
    ),
    withFaq ? section(LABELS[s].faq, faqs(clinic.CLINIC_FAQS.map((f) => ({ question: f.q[lang], answer: f.a[lang] })))) : '',
  );
}

function companyBody(c, s) {
  const L = LABELS[s];
  const k = (name) => (s === 'En' ? c[`${name}En`] || c[name] : c[name]);
  return join(
    p(k('tagline')),
    p(k('description')),
    section(L.solutions, list(k('solutions'))),
    section(L.strengths, list(k('strengths'))),
    c.officialUrl ? `<p>${L.website}: <a href="${escapeHtml(c.officialUrl)}" rel="nofollow">${escapeHtml(c.officialUrl)}</a></p>` : '',
  );
}

/** Giá của bản tin mới nhất có trong mã nguồn, ghi rõ ngày. Giá mới hơn xem trên trang web */
function marketPriceBody(m, s, prefix) {
  const lang = s.toLowerCase();
  const vi = s === 'Vi';
  const day = m.days.at(-1);
  if (!day) return '';
  const date = day.date.split('-').reverse().join('/');
  const num = (n) => n.toLocaleString(vi ? 'vi-VN' : 'en-US');
  return join(
    ...m.MARKET_CROPS.map((crop) =>
      section(
        vi ? `Giá ${crop.name.vi.toLowerCase()} ngày ${date}` : `${crop.name.en} prices on ${day.date}`,
        table(
          {
            [`headers${s}`]: vi ? ['Vùng hoặc loại', 'Giá (đồng/kg)'] : ['Region or grade', 'Price (VND/kg)'],
            [`rows${s}`]: crop.series.filter((x) => day.prices[x.key]).map((x) => [x.label[lang], [...new Set(day.prices[x.key])].map(num).join(' - ')]),
          },
          s,
        ),
      ),
    ),
    section(LABELS[s].faq, faqs(m.PRICE_FAQS.map((f) => ({ question: f.q[lang], answer: f.a[lang] })))),
    section(LABELS[s].refs, references([{ title: m.PRICE_SOURCE[lang], source: date, url: m.BULLETIN_BASE + day.path }])),
    linkList([['thi-truong/canh-bao-du-cung', m.MARKET_TABS.oversupply[lang]]], prefix),
  );
}

/** Bảng giá thế giới của tháng mới nhất có trong mã nguồn */
function worldTable(m, items, s) {
  const lang = s.toLowerCase();
  const vi = s === 'Vi';
  const last = m.world.months.length - 1;
  if (last < 0) return '';
  const month = m.world.months[last].split('-').reverse().join('/');
  const num = (n) => n.toLocaleString(vi ? 'vi-VN' : 'en-US', { maximumFractionDigits: 2 });
  return section(
    vi ? `Giá thế giới trung bình tháng ${month}` : `World average prices, ${m.world.months[last]}`,
    table(
      {
        [`headers${s}`]: vi ? ['Mặt hàng', 'Loại', 'Giá', 'Đơn vị'] : ['Commodity', 'Specification', 'Price', 'Unit'],
        [`rows${s}`]: items.filter((x) => m.world.series[x.key]?.[last]).map((x) => [x.name[lang], x.spec[lang], num(m.world.series[x.key][last]), m.WORLD_UNITS[x.unit][lang]]),
      },
      s,
    ),
  );
}

const marketFaqs = (list, s) => section(LABELS[s].faq, faqs(list.map((f) => ({ question: f.q[s.toLowerCase()], answer: f.a[s.toLowerCase()] }))));

function worldBody(m, s, prefix) {
  const lang = s.toLowerCase();
  return join(
    worldTable(m, m.WORLD_CROPS, s),
    marketFaqs(m.WORLD_FAQS, s),
    section(LABELS[s].refs, references([{ title: m.WORLD_SOURCE.name[lang], source: m.world.updated, url: m.WORLD_SOURCE.url }])),
    linkList(['prices', 'fertilizer'].map((k) => [m.MARKET_PATHS[k].slice(1), m.MARKET_TABS[k][lang]]), prefix),
  );
}

function fertilizerBody(m, s, prefix) {
  const lang = s.toLowerCase();
  const vi = s === 'Vi';
  const num = (n) => n.toLocaleString(vi ? 'vi-VN' : 'en-US');
  return join(
    section(
      vi ? `Giá phân bón tham khảo trong nước ngày ${m.FERTILIZER_REF_DATE.split('-').reverse().join('/')}` : `Reference fertilizer prices in Vietnam, ${m.FERTILIZER_REF_DATE}`,
      table(
        {
          [`headers${s}`]: vi ? ['Loại phân', 'Giá (đồng/bao 50 kg)'] : ['Fertilizer', 'Price (VND per 50 kg bag)'],
          [`rows${s}`]: m.FERTILIZER_REFS.map((r) => [`${r.name[lang]} (${r.brands[lang]})`, [...new Set([r.lo, r.hi])].map(num).join(' - ')]),
        },
        s,
      ),
    ),
    worldTable(m, m.WORLD_FERTILIZERS, s),
    marketFaqs(m.FERTILIZER_FAQS, s),
    section(LABELS[s].refs, references([m.FERTILIZER_REF_SOURCE, m.FERTILIZER_OUTLOOK_SOURCE, m.WORLD_SOURCE].map((r) => ({ title: r.name[lang], url: r.url })))),
    linkList(['world', 'prices'].map((k) => [m.MARKET_PATHS[k].slice(1), m.MARKET_TABS[k][lang]]), prefix),
  );
}

function breakEvenBody(b, m, s, prefix) {
  const lang = s.toLowerCase();
  const num = (n) => Math.round(n).toLocaleString(s === 'Vi' ? 'vi-VN' : 'en-US');
  const T = {
    vi: ['Chi phí và giá hòa vốn tham khảo cho 1 ha', ['Cây', 'Chi phí (đồng)', 'Sản lượng (kg)', 'Giá hòa vốn (đồng/kg)']],
    en: ['Reference costs and break-even prices for 1 hectare', ['Crop', 'Cost (VND)', 'Harvest (kg)', 'Break-even price (VND/kg)']],
    zh: ['每公顷参考成本与保本价', ['作物', '成本（越南盾）', '产量（公斤）', '保本价（越南盾/公斤）']],
  }[lang];
  return join(
    section(T[0], join(table({ [`headers${s}`]: T[1], [`rows${s}`]: b.PRESETS.map((c) => [`${c.name[lang]} (${c.sold[lang]})`, num(c.cost), num(c.kg), num(c.cost / c.kg)]) }, s), list(b.PRESETS.map((c) => `${c.name[lang]}: ${c.note[lang]}`)))),
    marketFaqs(b.BREAKEVEN_FAQS, s),
    section(LABELS[s].refs, references(b.PRESETS.flatMap((c) => c.sources).map((r) => ({ title: r.name[lang], url: r.url })))),
    linkList([['mo-phong/cung-cau-gia', b.SIM_TABS.supply[lang]], ['mo-phong/thoi-tiet-nang-suat', b.SIM_TABS.weather[lang]], ['mo-phong/bao-hiem-nong-nghiep', b.SIM_TABS.insurance[lang]], ['mo-phong/da-dang-hoa-rai-vu', b.SIM_TABS.diversify[lang]], ['thi-truong', m.MARKET_TABS.prices[lang]]], prefix),
  );
}

function supplyBody(b, s, prefix) {
  const lang = s.toLowerCase();
  const num = (n) => n.toLocaleString(s === 'Vi' ? 'vi-VN' : 'en-US');
  const T = {
    vi: ['Nguồn cung sắp tới', 'Giá nhạy với nguồn cung ra sao', 'Chuyện đã xảy ra với hồ tiêu', ['Giai đoạn', 'Diện tích (ha)', 'Giá (đồng/kg)']],
    en: ['Supply on its way', 'How price reacts to supply', 'What happened to black pepper', ['Period', 'Area (ha)', 'Price (VND/kg)']],
    zh: ['即将上市的供应', '价格如何随供应变化', '胡椒的经历', ['时期', '面积（公顷）', '价格（越南盾/公斤）']],
  }[lang];
  const sources = [...b.SUPPLY_PRESETS.flatMap((x) => x.sources), ...Object.values(b.SENSITIVITY_SOURCES), ...new Map(b.PEPPER_STORY.map((r) => [r.source.url, r.source])).values()];
  return join(
    section(T[0], list(b.SUPPLY_PRESETS.map((x) => `${b.PRESETS.find((c) => c.id === x.id).name[lang]}: ${x.note[lang]}`))),
    section(T[1], list(Object.values(b.SENSITIVITY_LABELS).map((x) => `${x.name[lang]}: ${x.note[lang]}`))),
    section(T[2], table({ [`headers${s}`]: T[3], [`rows${s}`]: b.PEPPER_STORY.map((r) => [`${r.when[lang]}: ${r.what[lang]}`, num(r.area), r.price[lang]]) }, s)),
    marketFaqs(b.SUPPLY_FAQS, s),
    section(LABELS[s].refs, references(sources.map((r) => ({ title: r.name[lang], url: r.url })))),
    linkList([['mo-phong', b.SIM_TABS.breakeven[lang]], ['mo-phong/thoi-tiet-nang-suat', b.SIM_TABS.weather[lang]], ['mo-phong/bao-hiem-nong-nghiep', b.SIM_TABS.insurance[lang]], ['mo-phong/da-dang-hoa-rai-vu', b.SIM_TABS.diversify[lang]]], prefix),
  );
}

function weatherBody(b, s, prefix) {
  const lang = s.toLowerCase();
  const T = {
    vi: ['Thời tiết xấu làm mất bao nhiêu sản lượng', 'Mùa khô 2026-2027', ['Vùng', 'Nhận định', 'Nên chuẩn bị']],
    en: ['How much harvest bad weather can take', 'The 2026-2027 dry season', ['Region', 'Outlook', 'What to prepare']],
    zh: ['恶劣天气会造成多少减产', '2026-2027年旱季', ['地区', '展望', '应做准备']],
  }[lang];
  return join(
    section(T[0], list(b.WEATHER_PRESETS.map((x) => `${b.PRESETS.find((c) => c.id === x.id).name[lang]} (-${x.lossPct}%): ${x.note[lang]}`))),
    section(T[1], table({ [`headers${s}`]: T[2], [`rows${s}`]: b.SEASON_OUTLOOK.map((r) => [r.where[lang], r.forecast[lang], r.prepare[lang]]) }, s)),
    marketFaqs(b.WEATHER_FAQS, s),
    section(LABELS[s].refs, references([...b.WEATHER_PRESETS.flatMap((x) => x.sources), ...b.OUTLOOK_SOURCES].map((r) => ({ title: r.name[lang], url: r.url })))),
    linkList([['mo-phong', b.SIM_TABS.breakeven[lang]], ['mo-phong/cung-cau-gia', b.SIM_TABS.supply[lang]], ['mo-phong/bao-hiem-nong-nghiep', b.SIM_TABS.insurance[lang]], ['mo-phong/da-dang-hoa-rai-vu', b.SIM_TABS.diversify[lang]]], prefix),
  );
}

function insuranceBody(b, s, prefix) {
  const lang = s.toLowerCase();
  const T = {
    vi: ['Mức phí đã công bố', 'Hai kiểu hợp đồng', 'Nhà nước hỗ trợ tối đa bao nhiêu phí', ['Đối tượng', 'Mức tối đa'], 'Trước khi mua nên hỏi'],
    en: ['Published premiums', 'Two kinds of contract', 'Maximum state support for premiums', ['Who', 'Maximum'], 'What to ask before buying'],
    zh: ['已公布的保费', '两类合同', '国家保费补贴上限', ['对象', '上限'], '购买前应询问'],
  }[lang];
  const priced = b.INSURANCE_PRESETS.filter((x) => x.premium);
  return join(
    section(T[0], list(priced.map((x) => `${b.PRESETS.find((c) => c.id === x.id).name[lang]}: ${x.note[lang]}`))),
    section(T[1], list(b.CONTRACT_TYPES.map((x) => [x.name, x.how, x.watch, x.example].map((v) => v[lang]).join(lang === 'zh' ? '：' : '. ').replace(/\.\. /g, '. ')))),
    section(T[2], table({ [`headers${s}`]: T[3], [`rows${s}`]: b.SUPPORT_LEVELS.map((r) => [r.who[lang], `${r.pct}%`]) }, s)),
    section(T[4], list(b.ASK_BEFORE_BUYING.map((x) => x[lang]))),
    marketFaqs(b.INSURANCE_FAQS, s),
    section(LABELS[s].refs, references([...priced.flatMap((x) => x.sources), b.CONTRACT_TYPES[1].source, ...b.SUPPORT_SOURCES].map((r) => ({ title: r.name[lang], url: r.url })))),
    linkList([['mo-phong', b.SIM_TABS.breakeven[lang]], ['mo-phong/thoi-tiet-nang-suat', b.SIM_TABS.weather[lang]], ['mo-phong/da-dang-hoa-rai-vu', b.SIM_TABS.diversify[lang]]], prefix),
  );
}

function diversifyBody(b, s, prefix) {
  const lang = s.toLowerCase();
  const T = {
    vi: ['Ví dụ rải vụ sầu riêng', 'Thực tế ở Tây Nguyên', 'Một vườn xen ở Đắk Lắk thu quanh năm', ['Thời gian', 'Cây'], 'Chọn cây thứ hai thế nào'],
    en: ['Example: off-season durian', 'What the Central Highlands shows', 'A mixed farm in Dak Lak harvests through the year', ['When', 'Crop'], 'How to choose the second crop'],
    zh: ['示例：反季节榴莲', '西原地区的实际情况', '多乐省一处间作园全年采收', ['时间', '作物'], '如何选择第二种作物'],
  }[lang];
  const sep = lang === 'zh' ? '：' : ': ';
  return join(
    section(T[0], list([b.STAGGER_SAMPLE.note[lang]])),
    section(T[1], list(b.EVIDENCE.map((x) => `${x.title[lang]}${sep}${x.text[lang]}`))),
    section(T[2], table({ [`headers${s}`]: T[3], [`rows${s}`]: b.HARVEST_CALENDAR.map((r) => [r.when[lang], r.crop[lang]]) }, s)),
    section(T[4], list(b.SECOND_CROP_TIPS.map((x) => `${x.title[lang]}${sep}${x.text[lang]}`))),
    marketFaqs(b.DIVERSIFY_FAQS, s),
    section(LABELS[s].refs, references([...b.STAGGER_SAMPLE.sources, ...b.EVIDENCE.map((x) => x.source), b.CALENDAR_SOURCE].map((r) => ({ title: r.name[lang], url: r.url })))),
    linkList([['mo-phong', b.SIM_TABS.breakeven[lang]], ['mo-phong/cung-cau-gia', b.SIM_TABS.supply[lang]], ['mo-phong/bao-hiem-nong-nghiep', b.SIM_TABS.insurance[lang]]], prefix),
  );
}

function oversupplyBody(m, s, prefix) {
  const lang = s.toLowerCase();
  const vi = s === 'Vi';
  return join(
    ...m.OVERSUPPLY_CASES.map((c) => section(`${c.name[lang]}: ${c.when[lang]}`, join(p(c.price[lang]), p(c.why[lang])))),
    section(vi ? 'Tự kiểm tra trước khi trồng' : 'Check yourself before planting', list(m.RISK_QUESTIONS.map((q) => `${q.q[lang]} ${q.tip[lang]}`))),
    section(LABELS[s].refs, references(Object.values(m.NEWS_SOURCES).map((n) => ({ title: n.name[lang], url: n.url })))),
    linkList([['thi-truong', m.MARKET_TABS.prices[lang]]], prefix),
  );
}

/** Lịch gieo trồng: mỗi miền một bảng cây x tháng chính, đọc từ cùng dữ liệu với trang web */
function calendarBody(c, s) {
  const lang = s.toLowerCase();
  const vi = s === 'Vi';
  const months = (sow, level) => [...sow].flatMap((v, i) => (Number(v) === level ? [i + 1] : [])).join(', ') || '-';
  const sources = [...Object.values(c.CROP_SOURCES), ...c.GENERAL_SOURCES].map((r) => ({
    title: vi ? r.title : r.titleEn,
    source: vi ? r.source : r.sourceEn,
    url: r.url,
  }));
  return join(
    ...Object.entries(c.REGION_LABELS).map(([region, label]) =>
      section(
        vi ? `Lịch gieo trồng ${label.vi.toLowerCase()} theo tháng` : `Planting calendar for ${label.en}`,
        table(
          {
            [`headers${s}`]: vi
              ? ['Cây', 'Tháng chính', 'Gieo được, cần chăm kỹ', 'Ngày tới lứa thu đầu']
              : ['Crop', 'Prime months', 'Possible with care', 'Days to first harvest'],
            [`rows${s}`]: c.CROPS.map((crop) => [crop.name[lang], months(crop.sow[region], 2), months(crop.sow[region], 1), crop.days.join('-')]),
          },
          s,
        ),
      ),
    ),
    section(LABELS[s].faq, faqs(c.CALENDAR_FAQS.map((f) => ({ question: f.q[lang], answer: f.a[lang] })))),
    section(LABELS[s].refs, references(sources)),
  );
}

function aboutBody(a, s, prefix) {
  const lang = s.toLowerCase();
  const vi = s === 'Vi';
  return join(
    p(a.ABOUT_HERO.intro[lang]),
    ...a.SITE_GROUPS.map((g) =>
      section(
        g.title[lang],
        join(p(g.intro[lang]), `<ul>${g.links.map((l) => `<li><a href="${prefix}${l.to}">${escapeHtml(l.name[lang])}</a>: ${escapeHtml(l.desc[lang])}</li>`).join('')}</ul>`),
      ),
    ),
    section(
      vi ? 'Số liệu lấy từ đâu?' : 'Where does the data come from?',
      table(
        {
          [`headers${s}`]: vi ? ['Nội dung', 'Nguồn', 'Cập nhật'] : ['Content', 'Source', 'Updated'],
          [`rows${s}`]: a.DATA_SOURCES.map((d) => [d.what[lang], d.source[lang], d.freshness[lang]]),
        },
        s,
      ),
    ),
    section(a.ABOUT_STORY.title[lang], a.ABOUT_STORY.body.map((b) => p(b[lang])).join('')),
    ...a.PRINCIPLES.map((x) => section(x.title[lang], p(x.body[lang]))),
    section(LABELS[s].faq, faqs(a.ABOUT_FAQS.map((f) => ({ question: f.q[lang], answer: f.a[lang] })))),
  );
}

function priorityMedicinalBody(pm, s) {
  const lang = s.toLowerCase();
  const vi = s === 'Vi';
  const items = pm?.PRIORITY_MEDICINAL_PLANTS || [];
  const faqsList = pm?.PRIORITY_MEDICINAL_FAQS || [];
  const policy = pm?.PRIORITY_MEDICINAL_POLICY;
  return join(
    p(pm?.PRIORITY_MEDICINAL_SEO?.description?.[lang]),
    section(
      vi
        ? 'Phụ lục 100 cây dược liệu có giá trị y tế và kinh tế cao giai đoạn 2026-2030 (QĐ 4009/QĐ-BYT)'
        : 'Annex of 100 Priority Medicinal Plants 2026-2030 (Decision 4009/QD-BYT)',
      table(
        {
          [`headers${s}`]: vi
            ? ['STT', 'Tên cây dược liệu', 'Tên khoa học', 'Họ thực vật']
            : ['No.', 'Medicinal Plant', 'Scientific Name', 'Botanical Family'],
          [`rows${s}`]: items.map((item) => [
            String(item.stt),
            vi ? item.nameVi : item.nameEn,
            item.scientificName,
            item.family,
          ]),
        },
        s,
      ),
    ),
    section(LABELS[s].faq, faqs(faqsList.map((f) => ({ question: f.q[lang], answer: f.a[lang] })))),
    policy
      ? section(
          LABELS[s].refs,
          references([
            {
              title: vi
                ? `Quyết định số ${policy.decisionNumber} ngày 23/12/2026 của Bộ trưởng Bộ Y tế`
                : `Decision No. ${policy.decisionNumberEn} (Dec 23, 2026), Ministry of Health of Vietnam`,
              source: policy.sourceName[lang],
              url: policy.officialUrl,
            },
          ]),
        )
      : '',
  );
}

const linkList = (links, prefix) =>
  links.length ? `<ul>${links.map(([href, label]) => `<li><a href="${prefix}/${href}">${escapeHtml(label)}</a></li>`).join('')}</ul>` : '';

export async function generateBotContent(data) {
  const { estateArticles, monetizationCategories, monetizationArticles, agritechCompanies, clinicDiseases, clinic, agritechNewsItems, cropCalendar, market, simulation, about, priorityMedicinal } = data;
  const pages = new Map();
  const add = (route, build) => pages.set(route, { vi: build('Vi', ''), en: build('En', '/en') });

  for (const a of monetizationArticles) add(`${a.categorySlug}/${a.slug}`, (s) => monetizationBody(a, s));
  for (const a of estateArticles) add(`bds-da-dung/${a.slug}`, (s) => estateBody(a, s));
  for (const d of clinicDiseases) if (d?.slug) add(`bac-si-cay-trong/${d.slug}`, (s) => diseaseBody(d, s, clinic));
  for (const c of agritechCompanies) add(`san-agritech/${c.slug}`, (s) => companyBody(c, s));

  // Trang danh mục: liên kết thật tới từng bài để công cụ tìm kiếm đi tiếp được
  for (const cat of monetizationCategories) {
    const items = monetizationArticles.filter((a) => a.categorySlug === cat.slug);
    add(cat.slug, (s, prefix) =>
      join(p(cat[`description${s}`]), section(LABELS[s].articles, linkList(items.map((a) => [`${a.categorySlug}/${a.slug}`, a[`title${s}`]]), prefix))),
    );
  }
  add('about', (s, prefix) => aboutBody(about, s, prefix));
  add('duoc-lieu-trong-diem-2026-2030', (s) => priorityMedicinalBody(priorityMedicinal, s));
  add('thi-truong', (s, prefix) => marketPriceBody(market, s, prefix));
  add('thi-truong/gia-the-gioi', (s, prefix) => worldBody(market, s, prefix));
  add('thi-truong/gia-phan-bon', (s, prefix) => fertilizerBody(market, s, prefix));
  add('thi-truong/canh-bao-du-cung', (s, prefix) => oversupplyBody(market, s, prefix));
  add('mo-phong', (s, prefix) => breakEvenBody(simulation, market, s, prefix));
  add('mo-phong/cung-cau-gia', (s, prefix) => supplyBody(simulation, s, prefix));
  add('mo-phong/thoi-tiet-nang-suat', (s, prefix) => weatherBody(simulation, s, prefix));
  add('mo-phong/bao-hiem-nong-nghiep', (s, prefix) => insuranceBody(simulation, s, prefix));
  add('mo-phong/da-dang-hoa-rai-vu', (s, prefix) => diversifyBody(simulation, s, prefix));
  add('lich-nong-vu', (s) => calendarBody(cropCalendar, s));
  add('kiem-tien-tu-vuon', (s, prefix) => linkList(monetizationCategories.map((c) => [c.slug, c[`title${s}`]]), prefix));
  add('bds-da-dung', (s, prefix) =>
    section(LABELS[s].articles, linkList(estateArticles.map((a) => [`bds-da-dung/${a.slug}`, a[`title${s}`]]), prefix)),
  );
  add('bac-si-cay-trong', (s, prefix) => clinicBody(clinicDiseases, clinic, s, prefix, true));
  add('bac-si-cay-trong/kho-benh-pha-che', (s, prefix) => clinicBody(clinicDiseases, clinic, s, prefix, false));
  add('san-agritech', (s, prefix) => linkList(agritechCompanies.map((c) => [`san-agritech/${c.slug}`, c.name]), prefix));

  const newsLinks = { Vi: [], En: [] };
  for (const item of agritechNewsItems) {
    if (!item?.slug) continue;
    newsLinks.Vi.push([`tin-nong-nghiep-cnc/${item.slug}`, item.vi?.title || item.slug]);
    newsLinks.En.push([`tin-nong-nghiep-cnc/${item.slug}`, item.en?.title || item.vi?.title || item.slug]);
    try {
      const file = path.join(REPO_ROOT, 'public', 'agritech-news-content', `${path.basename(item.slug)}.json`);
      const body = JSON.parse(await fs.readFile(file, 'utf8'));
      add(`tin-nong-nghiep-cnc/${item.slug}`, (s) => {
        const block = body[s.toLowerCase()] || body.vi || {};
        return join(block.body_html, section(LABELS[s].faq, faqs(block.faq)));
      });
    } catch {
      // Tin chưa có file nội dung: trang vẫn có tiêu đề và mô tả
    }
  }
  add('tin-nong-nghiep-cnc', (s, prefix) => linkList(newsLinks[s], prefix));

  await fs.rm(BOT_CONTENT_DIR, { recursive: true, force: true });
  await fs.mkdir(BOT_CONTENT_DIR, { recursive: true });
  await Promise.all(
    [...pages].map(([route, content]) =>
      fs.writeFile(path.join(BOT_CONTENT_DIR, `${route.replace(/\//g, '__')}.json`), JSON.stringify(content), 'utf8'),
    ),
  );
  return pages.size;
}
