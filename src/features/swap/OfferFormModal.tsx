import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AlertTriangle, ImagePlus, Loader2 } from 'lucide-react';
import type { Plant, SwapOffer, SwapOfferType } from '../../types/index.ts';
import type { SwapDeliveryMethod, SwapItemFormat, SwapOfferDraft, SwapPlantCategory } from './types.ts';
import { PROVINCES } from '../../data/provinces.ts';
import { INVASIVE_SOURCE } from '../../data/invasivePlants.ts';
import { DEFAULT_SWAP_IMAGE, inferPlantCategory, inferPlantMatchFromCatalog, normalizeItemFormat, offerProvince } from '../../engines/swap/swapEngine.ts';
import { findInvasive, isProtectedName } from '../../engines/swap/swapSafety.ts';
import { applyWatermarkAndStripExif } from '../../utils/watermark.ts';
import { uploadPlantImage } from '../../services/apiService.ts';
import { getOfferDraft, getSwapProfile, saveOfferDraft } from '../../services/swapStoreService.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { BTN_PRIMARY, BTN_SECONDARY, FOCUS, MUTED, Segmented } from '../calendar/shared.tsx';
import { INPUT, LABEL, ModalShell } from '../garden/careUi.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { areaOf, CATEGORIES, categoryLabel, formatLabel, FORMATS, provinceName } from './shared.tsx';

interface Props {
  /** Có id là sửa tin, không có là đăng tin mới điền sẵn vài ô */
  start: Partial<SwapOffer>;
  defaultName: string;
  onClose: () => void;
  onSave: (draft: SwapOfferDraft) => Promise<void>;
}

interface Form {
  offer_type: SwapOfferType;
  plant_name: string;
  scientific_name: string;
  linked_plant_slug: string;
  linked_plant_category: string;
  item_format: SwapItemFormat;
  plant_category: SwapPlantCategory;
  quantity_total: number;
  image_url: string;
  province: string;
  area: string;
  delivery_method: SwapDeliveryMethod;
  wanted_in_return: string;
  description: string;
  contact_note: string;
  user_name: string;
  quarantine_pledge: boolean;
}

function initialForm(start: Partial<SwapOffer>, defaultName: string): Form {
  const profile = getSwapProfile();
  const draft = !start.id && !start.plant_name ? (getOfferDraft() as Partial<Form> | null) : null;
  const base: Form = {
    offer_type: start.offer_type || 'giveaway',
    plant_name: start.plant_name || '',
    scientific_name: start.scientific_name || '',
    linked_plant_slug: start.linked_plant_slug || '',
    linked_plant_category: start.linked_plant_category || '',
    item_format: normalizeItemFormat(start.item_type, start.item_format),
    plant_category: inferPlantCategory(start.plant_name || '', start.plant_category, start.linked_plant_category),
    quantity_total: start.quantity_total || 1,
    image_url: start.image_url || DEFAULT_SWAP_IMAGE,
    province: (start.location_name && start.region_zone && offerProvince(start as SwapOffer)?.en) || '',
    area: start.location_name ? areaOf(start.location_name) || (start.id ? start.location_name : '') : '',
    delivery_method: start.delivery_method || 'both',
    wanted_in_return: start.wanted_in_return || '',
    description: start.description || '',
    contact_note: start.contact_note || profile.contact,
    user_name: start.user_name || profile.name || defaultName,
    quarantine_pledge: start.quarantine_pledge ?? false,
  };
  return draft ? { ...base, ...draft, ...(start.offer_type ? { offer_type: start.offer_type } : {}) } : base;
}

export const OfferFormModal: React.FC<Props> = ({ start, defaultName, onClose, onSave }) => {
  const { language } = useLanguage();
  const editing = Boolean(start.id);
  const [f, setF] = useState<Form>(() => initialForm(start, defaultName));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [plants, setPlants] = useState<Plant[]>([]);
  const [suggest, setSuggest] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const id = useId();
  const file = useRef<HTMLInputElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const set = (patch: Partial<Form>) => {
    setF((cur) => ({ ...cur, ...patch }));
    setErrors((cur) => Object.fromEntries(Object.entries(cur).filter(([k]) => !(k in patch))));
  };

  useEffect(() => {
    void import('../../data/plants.ts').then((m) => setPlants(m.SEED_PLANTS)).catch(() => undefined);
  }, []);
  // Đóng nhầm hộp thoại thì lần sau mở lại vẫn còn chữ đã gõ
  useEffect(() => {
    if (!editing && (f.plant_name || f.description)) saveOfferDraft(f as unknown as Partial<SwapOfferDraft>);
  }, [f, editing]);

  const seek = f.offer_type === 'seek';
  const invasive = useMemo(() => findInvasive(`${f.plant_name} | ${f.scientific_name}`) || findInvasive(f.wanted_in_return), [f.plant_name, f.scientific_name, f.wanted_in_return]);
  const guarded = isProtectedName(`${f.plant_name} | ${f.scientific_name}`);
  const matches = useMemo(() => (language === 'vi' && suggest ? inferPlantMatchFromCatalog(f.plant_name, plants, 4).filter((m) => m.common_name !== f.plant_name) : []), [f.plant_name, plants, suggest, language]);

  const required = tx({ vi: 'Vui lòng điền ô này.', en: 'Please fill this in.', zh: '请填写此项。' });
  const check = (s: number): Record<string, string> => {
    const e: Record<string, string> = {};
    if (s === 0 && !f.plant_name.trim()) e.plant_name = required;
    if (s === 1 && !f.province) e.province = tx({ vi: 'Vui lòng chọn tỉnh, thành phố.', en: 'Please choose a province or city.', zh: '请选择省市。' });
    if (s === 1 && f.offer_type === 'exchange' && !f.wanted_in_return.trim()) e.wanted_in_return = tx({ vi: 'Ghi cây bạn muốn đổi lấy, để người khác biết.', en: 'Say what you would like in return.', zh: '请写明您想换什么。' });
    if (s === 2 && !f.description.trim()) e.description = required;
    if (s === 2 && !f.contact_note.trim()) e.contact_note = tx({ vi: 'Cần một cách liên hệ để hẹn trao cây.', en: 'A contact is needed to arrange the handover.', zh: '需要联系方式以便约定交接。' });
    if (s === 2 && !seek && !f.quarantine_pledge) e.quarantine_pledge = tx({ vi: 'Vui lòng xác nhận cây khỏe trước khi đăng.', en: 'Please confirm the plant is healthy before posting.', zh: '发布前请确认植株健康。' });
    return e;
  };
  const go = (next: number) => {
    setStep(next);
    top.current?.scrollIntoView({ block: 'nearest' });
  };
  const fail = (e: Record<string, string>) => {
    setErrors(e);
    requestAnimationFrame(() => document.getElementById(`${id}-${Object.keys(e)[0]}`)?.focus());
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = check(step);
    if (Object.keys(e).length) return fail(e);
    if (invasive?.certain) return;
    if (step < 2) return go(step + 1);
    const province = PROVINCES.find((p) => p.en === f.province)!;
    setSaving(true);
    setSaveError('');
    try {
      const { province: _p, area, ...rest } = f;
      await onSave({
        ...rest,
        plant_name: f.plant_name.trim(),
        region_zone: province.region,
        location_name: area.trim() ? `${province.vi} - ${area.trim()}` : province.vi,
        wanted_in_return: f.offer_type === 'giveaway' ? '' : f.wanted_in_return.trim(),
      });
      if (!editing) saveOfferDraft(null);
    } catch (err) {
      setSaveError((err as Error).message);
      setSaving(false);
    }
  };

  const pickImage = async (picked: File | undefined) => {
    if (!picked) return;
    if (picked.size > 10 * 1024 * 1024) return setUploadError(tx({ vi: 'Ảnh lớn hơn 10 MB. Vui lòng chọn ảnh nhỏ hơn.', en: 'The photo is over 10 MB. Please choose a smaller one.', zh: '照片超过 10 MB，请选择较小的图片。' }));
    setUploadError('');
    setUploading(true);
    try {
      const ready = await applyWatermarkAndStripExif(picked, { authorName: f.user_name, brandText: 'yeutrongcay.com' });
      const res = await uploadPlantImage(ready);
      if (!res.success || !res.url) throw new Error();
      set({ image_url: res.url });
    } catch {
      setUploadError(tx({ vi: 'Chưa tải được ảnh. Bạn có thể thử lại hoặc đăng tin không kèm ảnh.', en: 'The photo could not be uploaded. Try again or post without one.', zh: '照片上传失败，可重试或不带照片发布。' }));
    } finally {
      setUploading(false);
    }
  };

  const err = (key: string) =>
    errors[key] && (
      <p id={`${id}-${key}-err`} className="mt-1.5 text-sm font-semibold text-terracotta-700 dark:text-terracotta-500">
        {errors[key]}
      </p>
    );
  const field = (key: string) => ({ id: `${id}-${key}`, 'aria-invalid': Boolean(errors[key]) || undefined, 'aria-describedby': errors[key] ? `${id}-${key}-err` : undefined });
  const label = (key: string, text: string, optional = false) => (
    <label htmlFor={`${id}-${key}`} className={LABEL}>
      {text}
      {optional && <span className={`font-normal ${MUTED}`}> ({tx({ vi: 'không bắt buộc', en: 'optional', zh: '选填' })})</span>}
    </label>
  );
  const steps = [tx({ vi: 'Cây gì', en: 'The plant', zh: '植物' }), tx({ vi: 'Ở đâu, đổi gì', en: 'Where and what for', zh: '地点与交换' }), tx({ vi: 'Mô tả, liên hệ', en: 'Details and contact', zh: '说明与联系' })];
  const title = editing ? tx({ vi: 'Sửa tin', en: 'Edit listing', zh: '编辑信息' }) : tx({ vi: 'Đăng tin trao đổi', en: 'Post a listing', zh: '发布信息' });

  return (
    <ModalShell title={title} label={title} onClose={onClose}>
      <form onSubmit={submit} noValidate className="space-y-5">
        <div ref={top} className="scroll-mt-20">
          <p className={`text-sm font-semibold ${MUTED}`}>
            {tx({ vi: `Bước ${step + 1} trên 3: ${steps[step]}`, en: `Step ${step + 1} of 3: ${steps[step]}`, zh: `第 ${step + 1} 步，共 3 步：${steps[step]}` })}
          </p>
          <div className="mt-2 flex gap-1.5" aria-hidden>
            {steps.map((s, i) => (
              <span key={s} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-forest-900 dark:bg-herbal-600' : 'bg-forest-100 dark:bg-white/15'}`} />
            ))}
          </div>
        </div>

        {(invasive || guarded) && (
          <div role="alert" className="flex gap-3 rounded-2xl bg-terracotta-50 p-4 text-base text-forest-950 dark:bg-terracotta-700/30 dark:text-cream-50">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-700 dark:text-terracotta-500" aria-hidden />
            <p className="leading-relaxed">
              {invasive?.certain
                ? tx({
                    vi: `${invasive.plant.vi} (${invasive.plant.sci}) nằm trong danh mục loài ngoại lai xâm hại, trang không nhận tặng, đổi hay tìm loài này.`,
                    en: `${invasive.plant.en} (${invasive.plant.sci}) is on Vietnam’s list of invasive alien species and cannot be offered or requested here.`,
                    zh: `${invasive.plant.zh}（${invasive.plant.sci}）属于越南外来入侵物种名录，本站不接受赠送、交换或求购。`,
                  })
                : invasive
                ? tx({
                    vi: `Tên này đôi khi chỉ ${invasive.plant.sci}, một loài ngoại lai xâm hại. Nếu cây của bạn là loài khác thì cứ tiếp tục và ghi rõ trong mô tả.`,
                    en: `This name is sometimes used for ${invasive.plant.sci}, an invasive species. If yours is a different plant, carry on and say so in the description.`,
                    zh: `此名称有时指入侵物种 ${invasive.plant.sci}。如果您的植物是其他种类，请继续并在说明中注明。`,
                  })
                : tx({
                    vi: 'Nhóm lan, sâm này hay bị khai thác từ rừng. Tin sẽ được quản trị viên xem trước. Chỉ đăng cây nhân giống có nguồn gốc rõ ràng.',
                    en: 'These orchids and ginsengs are often taken from the wild, so a moderator will review the post first. Only list nursery-raised plants with a clear origin.',
                    zh: '这类兰花和人参常被从野外采挖，信息需经管理员审核。请仅发布来源清楚的人工繁育植株。',
                  })}{' '}
              {invasive && (
                <a href={INVASIVE_SOURCE.url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">
                  {tx({ vi: `Xem ${INVASIVE_SOURCE.name}`, en: 'See Circular 47/2026/TT-BNNMT', zh: '查看第 47/2026/TT-BNNMT 号通知' })}
                </a>
              )}
            </p>
          </div>
        )}

        {step === 0 && (
          <>
            <div>
              <span className={LABEL}>{tx({ vi: 'Bạn muốn', en: 'You want to', zh: '您想' })}</span>
              <Segmented
                label={tx({ vi: 'Loại tin', en: 'Listing type', zh: '信息类型' })}
                value={f.offer_type}
                onChange={(offer_type) => set({ offer_type })}
                options={[
                  { value: 'giveaway', label: tx({ vi: 'Tặng cây', en: 'Give away', zh: '赠送' }) },
                  { value: 'exchange', label: tx({ vi: 'Đổi cây', en: 'Swap', zh: '交换' }) },
                  { value: 'seek', label: tx({ vi: 'Tìm cây', en: 'Find a plant', zh: '求购' }) },
                ]}
              />
            </div>
            <div>
              {label('plant_name', seek ? tx({ vi: 'Tên cây cần tìm', en: 'Plant you are looking for', zh: '想找的植物' }) : tx({ vi: 'Tên cây', en: 'Plant name', zh: '植物名称' }))}
              <input
                {...field('plant_name')}
                value={f.plant_name}
                maxLength={120}
                autoComplete="off"
                onFocus={() => setSuggest(true)}
                onChange={(e) => {
                  setSuggest(true);
                  set({ plant_name: e.target.value, linked_plant_slug: '', linked_plant_category: '', scientific_name: f.linked_plant_slug ? '' : f.scientific_name });
                }}
                className={INPUT}
              />
              {err('plant_name')}
              {matches.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {matches.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        set({ plant_name: m.common_name, scientific_name: m.scientific_name, linked_plant_slug: m.slug, linked_plant_category: m.category, plant_category: inferPlantCategory(m.common_name, undefined, m.category) });
                        setSuggest(false);
                      }}
                      className={`min-h-[40px] rounded-xl bg-forest-50 px-3 text-left text-sm font-semibold text-forest-900 hover:bg-forest-100 dark:bg-white/10 dark:text-cream-50 ${FOCUS}`}
                    >
                      {m.common_name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                {label('item_format', tx({ vi: 'Dạng giống', en: 'Form', zh: '形态' }))}
                <select {...field('item_format')} value={f.item_format} onChange={(e) => set({ item_format: e.target.value as SwapItemFormat })} className={INPUT}>
                  {FORMATS.map((x) => (
                    <option key={x} value={x}>
                      {formatLabel(x)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                {label('quantity_total', seek ? tx({ vi: 'Cần mấy suất', en: 'How many do you need', zh: '需要几份' }) : tx({ vi: 'Có mấy suất', en: 'How many to share', zh: '可分几份' }))}
                <input {...field('quantity_total')} type="number" inputMode="numeric" min={1} max={100} value={f.quantity_total || ''} onChange={(e) => set({ quantity_total: Math.min(100, Math.max(0, Math.round(Number(e.target.value)))) })} onBlur={() => f.quantity_total < 1 && set({ quantity_total: 1 })} className={INPUT} />
              </div>
              <div className="sm:col-span-2">
                {label('plant_category', tx({ vi: 'Nhóm cây', en: 'Plant group', zh: '植物类别' }))}
                <select {...field('plant_category')} value={f.plant_category} onChange={(e) => set({ plant_category: e.target.value as SwapPlantCategory })} className={INPUT}>
                  {CATEGORIES.map((x) => (
                    <option key={x} value={x}>
                      {categoryLabel(x)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {!seek && (
              <div>
                <span className={LABEL}>
                  {tx({ vi: 'Ảnh cây', en: 'Photo', zh: '照片' })} <span className={`font-normal ${MUTED}`}>({tx({ vi: 'không bắt buộc', en: 'optional', zh: '选填' })})</span>
                </span>
                <input ref={file} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => { void pickImage(e.target.files?.[0]); e.target.value = ''; }} />
                <div className="flex flex-wrap items-center gap-3">
                  {f.image_url !== DEFAULT_SWAP_IMAGE && <img src={f.image_url} alt="" className="h-20 w-20 rounded-2xl object-cover" />}
                  <button type="button" disabled={uploading} onClick={() => file.current?.click()} className={BTN_SECONDARY}>
                    {uploading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ImagePlus className="h-4 w-4" aria-hidden />}
                    {uploading ? tx({ vi: 'Đang tải ảnh', en: 'Uploading', zh: '正在上传' }) : f.image_url !== DEFAULT_SWAP_IMAGE ? tx({ vi: 'Đổi ảnh', en: 'Change photo', zh: '更换照片' }) : tx({ vi: 'Chọn ảnh', en: 'Choose a photo', zh: '选择照片' })}
                  </button>
                  {f.image_url !== DEFAULT_SWAP_IMAGE && (
                    <button type="button" onClick={() => set({ image_url: DEFAULT_SWAP_IMAGE })} className={`min-h-[44px] rounded-xl px-2 text-sm font-bold underline underline-offset-4 text-forest-900 dark:text-cream-100 ${FOCUS}`}>
                      {tx({ vi: 'Bỏ ảnh', en: 'Remove', zh: '移除' })}
                    </button>
                  )}
                </div>
                <p className={`mt-2 text-sm ${MUTED}`}>{tx({ vi: 'Vị trí GPS trong ảnh được xóa trên máy bạn trước khi gửi.', en: 'GPS data in the photo is removed on your device before upload.', zh: '照片中的 GPS 信息会在上传前于您的设备上清除。' })}</p>
                {uploadError && <p role="alert" className="mt-1.5 text-sm font-semibold text-terracotta-700 dark:text-terracotta-500">{uploadError}</p>}
              </div>
            )}
          </>
        )}

        {step === 1 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                {label('province', tx({ vi: 'Tỉnh, thành phố', en: 'Province or city', zh: '省市' }))}
                <select {...field('province')} value={f.province} onChange={(e) => set({ province: e.target.value })} className={INPUT}>
                  <option value="">{tx({ vi: 'Chọn nơi trao cây', en: 'Choose a place', zh: '请选择' })}</option>
                  {PROVINCES.map((p) => (
                    <option key={p.en} value={p.en}>
                      {provinceName(p)}
                    </option>
                  ))}
                </select>
                {err('province')}
              </div>
              <div>
                {label('area', tx({ vi: 'Khu vực', en: 'Area', zh: '区域' }), true)}
                <input {...field('area')} value={f.area} maxLength={80} onChange={(e) => set({ area: e.target.value })} placeholder={tx({ vi: 'Gò Vấp, Đà Lạt...', en: 'Go Vap, Da Lat...', zh: 'Go Vap、Da Lat……' })} className={INPUT} />
              </div>
            </div>
            <p className={`-mt-2 text-sm ${MUTED}`}>{tx({ vi: 'Phần này ai cũng xem được. Đừng ghi số nhà.', en: 'Everyone can see this. Leave out your street address.', zh: '所有人都能看到此项，请勿填写门牌号。' })}</p>
            <div>
              {label('delivery_method', tx({ vi: 'Cách trao cây', en: 'Handover', zh: '交接方式' }))}
              <select {...field('delivery_method')} value={f.delivery_method} onChange={(e) => set({ delivery_method: e.target.value as SwapDeliveryMethod })} className={INPUT}>
                <option value="both">{tx({ vi: 'Gặp nhau hoặc gửi bưu điện', en: 'Meet up or post', zh: '当面或邮寄' })}</option>
                <option value="meetup">{tx({ vi: 'Chỉ gặp nhau', en: 'Meet up only', zh: '仅当面' })}</option>
                <option value="postal_ship">{tx({ vi: 'Chỉ gửi bưu điện', en: 'Post only', zh: '仅邮寄' })}</option>
              </select>
            </div>
            {f.offer_type !== 'giveaway' && (
              <div>
                {label('wanted_in_return', seek ? tx({ vi: 'Bạn có gì để đổi lại', en: 'What you can offer', zh: '您可提供什么' }) : tx({ vi: 'Muốn đổi lấy cây gì', en: 'What you would like in return', zh: '想换什么植物' }), seek)}
                <input {...field('wanted_in_return')} value={f.wanted_in_return} maxLength={200} onChange={(e) => set({ wanted_in_return: e.target.value })} placeholder={tx({ vi: 'Tía tô, hoặc hạt cà chua bi', en: 'Perilla, or cherry tomato seeds', zh: '紫苏，或樱桃番茄种子' })} className={INPUT} />
                {err('wanted_in_return')}
              </div>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <div>
              {label('description', tx({ vi: 'Mô tả', en: 'Description', zh: '说明' }))}
              <textarea
                {...field('description')}
                rows={4}
                maxLength={1500}
                value={f.description}
                onChange={(e) => set({ description: e.target.value })}
                placeholder={seek ? tx({ vi: 'Bạn định trồng ở đâu, cần cành giâm hay cây con', en: 'Where you will grow it, cuttings or seedlings', zh: '打算种在哪里，要插条还是幼苗' }) : tx({ vi: 'Cây cao bao nhiêu, đã ra rễ chưa, có đang bị sâu bệnh không', en: 'Size, whether it has rooted, any pests or disease', zh: '大小、是否已生根、有无病虫害' })}
                className={`${INPUT} py-3`}
              />
              {err('description')}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                {label('user_name', tx({ vi: 'Tên hiển thị', en: 'Display name', zh: '显示名称' }), true)}
                <input {...field('user_name')} value={f.user_name} maxLength={80} autoComplete="nickname" onChange={(e) => set({ user_name: e.target.value })} className={INPUT} />
              </div>
              <div>
                {label('contact_note', tx({ vi: 'Zalo, điện thoại hoặc email', en: 'Zalo, phone or email', zh: 'Zalo、电话或邮箱' }))}
                <input {...field('contact_note')} value={f.contact_note} maxLength={200} onChange={(e) => set({ contact_note: e.target.value })} className={INPUT} />
                {err('contact_note')}
              </div>
            </div>
            <p className={`-mt-2 text-sm ${MUTED}`}>{tx({ vi: 'Liên hệ không hiện trên bảng tin. Ai gửi yêu cầu cho tin này sẽ thấy ngay.', en: 'Your contact is not shown on the board. Anyone who sends a request for this listing sees it straight away.', zh: '联系方式不会公开显示，但向此信息发送申请的人会立即看到。' })}</p>
            {!seek && (
              <div>
                <label className="flex items-start gap-3 text-base text-forest-950 dark:text-cream-50">
                  <input {...field('quarantine_pledge')} type="checkbox" checked={f.quarantine_pledge} onChange={(e) => set({ quarantine_pledge: e.target.checked })} className="mt-1 h-5 w-5 shrink-0 accent-forest-900 dark:accent-herbal-600" />
                  <span>{tx({ vi: 'Tôi đã soi lá, thân và mặt đất, không thấy sâu bệnh. Cây không lấy từ rừng tự nhiên.', en: 'I have checked the leaves, stems and soil and found no pests or disease. The plant was not taken from the wild.', zh: '我已检查叶片、茎和土面，未发现病虫害；植株并非采自野外。' })}</span>
                </label>
                {err('quarantine_pledge')}
              </div>
            )}
          </>
        )}

        {saveError && (
          <p role="alert" className="rounded-2xl bg-terracotta-50 p-4 text-base font-semibold text-terracotta-700 dark:bg-terracotta-700/30 dark:text-cream-50">
            {saveError}
          </p>
        )}

        <div className="flex gap-3 border-t border-forest-100 pt-4 dark:border-white/10">
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)} className={BTN_SECONDARY}>
              {tx({ vi: 'Quay lại', en: 'Back', zh: '返回' })}
            </button>
          )}
          <button type="submit" disabled={saving || uploading || invasive?.certain} className={`${BTN_PRIMARY} ml-auto px-6 disabled:cursor-not-allowed disabled:opacity-50`}>
            {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {step < 2 ? tx({ vi: 'Tiếp tục', en: 'Continue', zh: '继续' }) : editing ? tx({ vi: 'Lưu thay đổi', en: 'Save changes', zh: '保存修改' }) : tx({ vi: 'Đăng tin', en: 'Post listing', zh: '发布' })}
          </button>
        </div>
      </form>
    </ModalShell>
  );
};
