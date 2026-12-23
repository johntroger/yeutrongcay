import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookmarkPlus, CalendarPlus, Check, ChevronDown, Cpu, HelpCircle, Loader2, MessageSquare, Printer, RotateCcw, Share2, Sparkles, X } from 'lucide-react';
import type { GardenPlant, UserProfile } from '../../types/index.ts';
import type { AffectedPart, ClinicCloudflareQuota, ClinicDiagnosisProvider, ClinicDiagnosticInput, ClinicFollowUpMessage, ClinicRegion, ExtendedDiagnosisResult, GrowingSpace, LeafVisualAnalysis, SunlightLevel, WateringHabit } from './types.ts';
import { SEED_PLANTS } from '../../data/plants.ts';
import { pickNextQuestion, runClinicAlgorithm, runRuleBasedDiagnosis, type MatchLevel, type ScoredDisease } from '../../engines/clinic/diagnosticEngine.ts';
import { analyzeLeafImages } from '../../engines/clinic/leafVisionAnalyzer.ts';
import { addPlantDiaryEntry, getGardenData, isSamplePlant, uploadPlantImage } from '../../services/apiService.ts';
import { askFollowUpPlantDoctor, diagnoseWithUserAI, fetchCloudflareClinicQuota, getUserAIConfig } from '../../services/userAIService.ts';
import { notifySaveError, saveErrorText } from '../../services/authFetch.ts';
import { saveClinicRecord } from '../../services/clinicHistoryService.ts';
import { localizePlant } from '../../i18n/plantTranslationsLazy.ts';
import { AIKeyModal } from '../../components/AIKeyModal.tsx';
import { ShareModal } from '../../components/ShareModal.tsx';
import { applyWatermarkAndStripExif, stripExifCleanWebp } from '../../utils/watermark.ts';
import { dayKey } from '../../utils/dayKey.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, L, MUTED, Segmented } from '../calendar/shared.tsx';
import { INPUT, LABEL } from '../garden/careUi.tsx';
import { CLINIC_TAB_PATHS } from './ClinicHeader.tsx';
import { AlgorithmReport, algorithmName } from './AlgorithmReport.tsx';
import { PhotoPicker } from './PhotoPicker.tsx';
import { SymptomArt } from './SymptomArt.tsx';
import { PART_OPTIONS, REGION, SPACE, SUNLIGHT, SYMPTOMS, SYMPTOM_BY_ID, WATERING } from './symptomCatalog.ts';
import { BODY, CopyButton, HEADING, HostPlants, LINK, TreatmentPlan, clinicLang, downloadReminders, findDisease, planToText, viewDisease, type ClinicLang, type DiseaseView } from './TreatmentPlan.tsx';
import { setQuestionDraft } from './questionDraft.ts';

const HINT_KEY = 'ytc_clinic_hint';
const DESC_KEY = 'ytc_clinic_desc';
const store = (key: string, value: string) => {
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } catch {
    // Trình duyệt chặn lưu trữ thì vẫn khám bình thường
  }
};
const stored = (key: string): string => {
  try {
    return localStorage.getItem(key) || '';
  } catch {
    return '';
  }
};

const LEVEL_TEXT: Record<MatchLevel, () => string> = {
  strong: () => tx({ vi: 'Khớp nhiều dấu hiệu', en: 'Strong match', zh: '症状高度吻合' }),
  likely: () => tx({ vi: 'Khớp vừa phải', en: 'Fair match', zh: '症状较为吻合' }),
  unclear: () => tx({ vi: 'Chưa đủ dấu hiệu', en: 'Not enough signs yet', zh: '症状信息不足' }),
};
const LEVEL_STYLE: Record<MatchLevel, string> = {
  strong: 'bg-forest-900 text-white dark:bg-herbal-700',
  likely: 'bg-herbal-100 text-forest-950 dark:bg-white/15 dark:text-cream-50',
  unclear: 'bg-amber-100 text-amber-950 dark:bg-amber-900/40 dark:text-amber-100',
};
const Level: React.FC<{ level: MatchLevel }> = ({ level }) => (
  <span className={`inline-block rounded-full px-3 py-1 text-sm font-bold ${LEVEL_STYLE[level]}`}>{LEVEL_TEXT[level]()}</span>
);

const Step: React.FC<{ n: number; title: string; note?: string; children: React.ReactNode }> = ({ n, title, note, children }) => (
  <section className={`${CARD} space-y-4 p-5 sm:p-7`}>
    <div className="space-y-1">
      <h2 className={HEADING}>
        {n}. {title}
      </h2>
      {note && <p className={`text-base leading-relaxed ${MUTED}`}>{note}</p>}
    </div>
    {children}
  </section>
);

type AiState = { diagnosis: ExtendedDiagnosisResult; provider: ClinicDiagnosisProvider } | null;

export const ClinicStudio: React.FC<{ currentUser?: UserProfile | null; onSaved: () => void }> = ({ currentUser, onSaved }) => {
  const { language, zhContentRev } = useLanguage();
  const lang = language as ClinicLang;
  const navigate = useNavigate();
  const { search } = useLocation();
  const uid = useId();
  const planRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLElement>(null);
  const start = useMemo(() => new Date(), []);

  // ?plant= từ trang chi tiết cây, ?dau-hieu= từ nút "Khám lại" trong sổ khám
  const initial = useMemo(() => {
    const p = new URLSearchParams(search);
    return { plant: p.get('plant') ?? '', signs: (p.get('dau-hieu') ?? '').split(',').filter((id) => id in SYMPTOM_BY_ID) };
  }, []);
  const [plantName, setPlantName] = useState(initial.plant || stored(HINT_KEY));
  const [note, setNote] = useState(stored(DESC_KEY));
  const [files, setFiles] = useState<File[]>([]);
  const [photo, setPhoto] = useState<LeafVisualAnalysis>();
  const [photoNote, setPhotoNote] = useState('');
  const [needInput, setNeedInput] = useState(false);
  const [parts, setParts] = useState<AffectedPart[]>([]);
  const [signs, setSigns] = useState<string[]>(initial.signs);
  const [absent, setAbsent] = useState<string[]>([]);
  const [skipped, setSkipped] = useState<string[]>([]);
  const [watering, setWatering] = useState<WateringHabit>('unknown');
  const [sunlight, setSunlight] = useState<SunlightLevel>('unknown');
  const [space, setSpace] = useState<GrowingSpace>('unknown');
  const [region, setRegion] = useState<ClinicRegion>('south');
  const [chosen, setChosen] = useState<string | null>(null);
  const [ai, setAi] = useState<AiState>(null);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiError, setAiError] = useState('');
  const [quota, setQuota] = useState<ClinicCloudflareQuota | null>(null);
  const [config, setConfig] = useState(getUserAIConfig);
  const [keyOpen, setKeyOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchCloudflareClinicQuota(currentUser?.id).then(setQuota, () => {});
  }, [currentUser?.id]);

  useEffect(() => {
    let live = true;
    setPhotoNote('');
    setPhoto(undefined);
    if (files.length)
      analyzeLeafImages(files).then(
        (r) => {
          if (!live || !r) return;
          setPhoto(r);
          if (r.isTooDark) setPhotoNote(tx({ vi: 'Ảnh hơi tối. Chụp gần cửa sổ hoặc ngoài trời râm sẽ rõ hơn.', en: 'The photo is a little dark. Try near a window or in open shade.', zh: '照片偏暗，请在窗边或室外阴凉处重拍。' }));
          else if (r.isBlurry) setPhotoNote(tx({ vi: 'Ảnh hơi mờ. Đưa máy gần chỗ bệnh và chạm vào màn hình để lấy nét.', en: 'The photo is a little blurry. Move closer and tap the screen to focus.', zh: '照片有些模糊，请靠近病部并点按屏幕对焦。' }));
          else if (r.isOverexposed) setPhotoNote(tx({ vi: 'Ảnh bị chói. Che bớt nắng rồi chụp lại.', en: 'The photo is overexposed. Shade the plant and retake it.', zh: '照片过曝，请遮光后重拍。' }));
        },
        () => {}
      );
    return () => {
      live = false;
    };
  }, [files, language]);

  const input = useMemo<ClinicDiagnosticInput>(
    () => ({ plantName, region, affectedParts: parts, symptomIds: signs, absentSymptomIds: absent, description: note, wateringHabit: watering, sunlightLevel: sunlight, growingSpace: space, visualAnalysis: photo, lang }),
    [plantName, region, parts, signs, absent, note, watering, sunlight, space, photo, lang]
  );
  // Đổi dữ kiện nào thì kết quả cũ của AI và lựa chọn tay không còn đúng nữa
  useEffect(() => {
    setChosen(null);
    setAi(null);
    setAiError('');
    setSaved(false);
  }, [input.plantName, parts, signs, absent, note, watering, sunlight, space, region, files]);

  const started = signs.length > 0 || note.trim().length > 5 || Boolean(photo?.isLikelyPlant);
  const { ranked, level, conflict } = useMemo(() => (started ? runClinicAlgorithm(input) : { ranked: [], level: 'unclear' as MatchLevel, conflict: false }), [input, started]);
  const question = started ? pickNextQuestion(ranked, input, skipped) : null;
  const top = ranked.slice(0, 3).filter((r, i) => r.totalScore > 0 && (i === 0 || r.totalScore >= ranked[0].totalScore * 0.35));
  const aiId = ai?.diagnosis.disease_id;
  const shownId = chosen ?? aiId ?? (level !== 'unclear' ? top[0]?.entry.id : undefined);
  const view = useMemo(() => findDisease(shownId, lang), [shownId, lang, zhContentRev]);
  /** AI gọi tên một vấn đề nằm ngoài kho bệnh của trang */
  const aiOnly = ai && !aiId && !chosen ? ai.diagnosis : null;

  const toResult = () => setTimeout(() => planRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  const runAlgorithm = () => {
    setNeedInput(!started);
    if (!started) return;
    setAi(null);
    setChosen(null);
    toResult();
  };
  const toggleSign = (id: string) => {
    setAbsent((a) => a.filter((x) => x !== id));
    setSigns((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };
  const answer = (id: string, value: 'yes' | 'no' | 'skip') => {
    if (value === 'yes') setSigns((s) => [...s, id]);
    else if (value === 'no') setAbsent((a) => [...a, id]);
    else setSkipped((a) => [...a, id]);
  };
  const reset = () => {
    setPlantName('');
    setNote('');
    store(HINT_KEY, '');
    store(DESC_KEY, '');
    setFiles([]);
    setParts([]);
    setSigns([]);
    setAbsent([]);
    setSkipped([]);
    setWatering('unknown');
    setSunlight('unknown');
    setSpace('unknown');
  };

  const plantNames = useMemo(() => [...new Set(SEED_PLANTS.map((p) => localizePlant(p, lang).common_name))], [lang, zhContentRev]);
  const grid = SYMPTOMS.filter((s) => !s.detail && (parts.length === 0 || s.parts.some((p) => parts.includes(p)) || signs.includes(s.id)));

  const memberAi = Boolean(quota?.eligible && quota.remainingToday > 0);
  const ownKey = config.provider !== 'offline' && Boolean(config.apiKey);
  const runAi = async (mode: 'cloudflare' | 'byok') => {
    setAiBusy(true);
    setAiError('');
    try {
      const res = await diagnoseWithUserAI({ ...input, symptoms: signs.map((id) => L(SYMPTOM_BY_ID[id].label)), files, scanMode: mode, userId: currentUser?.id });
      if (res.quota) setQuota(res.quota);
      if (res.diagnosis && res.usedProvider !== 'builtin_engine') {
        setAi({ diagnosis: res.diagnosis, provider: res.usedProvider });
        setChosen(null);
        setSaved(false);
        setTimeout(() => planRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
      } else setAiError(res.providerError || tx({ vi: 'AI chưa trả lời được. Hãy thử lại sau.', en: 'The AI could not answer. Please try again later.', zh: 'AI 未能回答，请稍后再试。' }));
    } catch {
      setAiError(tx({ vi: 'AI trả lời không đọc được. Hãy thử lại.', en: 'The AI answer could not be read. Please try again.', zh: '无法读取 AI 的回答，请重试。' }));
    } finally {
      setAiBusy(false);
    }
  };

  /** Bản ghi kết quả đang xem, để lưu sổ, hỏi thêm và gửi cộng đồng */
  const diagnosis = (): ExtendedDiagnosisResult => {
    if (aiOnly) return { ...aiOnly, evidence_pack: undefined };
    const base = runRuleBasedDiagnosis(input);
    if (!view) return { ...base, evidence_pack: undefined };
    return {
      ...base,
      disease_id: view.id,
      disease_name: view.name,
      scientific_name: view.entry.scientificName,
      category: view.entry.category,
      severity: view.entry.severity,
      contagious: view.entry.contagious,
      symptoms_identified: view.signs,
      primary_cause: view.cause,
      organic_prescription: view.steps,
      recovery_timeline: view.milestones.map((m) => ({ day: m.label, action: m.action })),
      recommended_recipe_ids: view.entry.recommendedRecipeIds,
      clarifying_questions: view.checks,
      safety_note: view.safety,
      prevention: view.prevention,
      match_level: ai || shownId !== top[0]?.entry.id ? undefined : level,
      verification_note: ai?.diagnosis.verification_note,
      evidence_pack: undefined,
    };
  };

  const save = async () => {
    const thumbs = await Promise.all(files.map((f) => stripExifCleanWebp(f, 360, 0.7).then(toDataUrl).catch(() => '')));
    saveClinicRecord({
      id: `rec-${Date.now()}`,
      createdAt: new Date().toISOString(),
      plantName: plantName.trim() || tx({ vi: 'Cây chưa đặt tên', en: 'Unnamed plant', zh: '未命名植物' }),
      region,
      affectedParts: parts,
      symptoms: signs.map((id) => L(SYMPTOM_BY_ID[id].label)),
      symptomIds: signs,
      description: note,
      imageUrls: thumbs.filter(Boolean),
      provider: ai?.provider ?? 'builtin_engine',
      diagnosis: diagnosis(),
      completedMilestones: [],
      status: 'treating',
    });
    setSaved(true);
    onSaved();
  };

  const askCommunity = () => {
    setQuestionDraft({
      plantName,
      region,
      symptomIds: signs,
      description: note,
      files,
      diagnosis: view || aiOnly ? `${view?.name ?? aiOnly?.disease_name}: ${view?.cause ?? aiOnly?.primary_cause}` : undefined,
    });
    navigate(CLINIC_TAB_PATHS.community);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="space-y-10">
      <datalist id={`${uid}-plants`}>
        {plantNames.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start print:hidden">
        <div className="space-y-6">
          <Step n={1} title={tx({ vi: 'Cây gì, trông thế nào?', en: 'Which plant, and how does it look?', zh: '是什么植物？看起来怎样？' })}>
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-name`} className={LABEL}>
                  {tx({ vi: 'Tên cây (không bắt buộc)', en: 'Plant name (optional)', zh: '植物名称（可选）' })}
                </label>
                <input
                  id={`${uid}-name`}
                  list={`${uid}-plants`}
                  value={plantName}
                  maxLength={80}
                  placeholder={tx({ vi: 'Ví dụ: ớt, hoa hồng, trầu bà', en: 'For example: chilli, rose, pothos', zh: '例如：辣椒、月季、绿萝' })}
                  onChange={(e) => {
                    setPlantName(e.target.value);
                    store(HINT_KEY, e.target.value);
                  }}
                  className={INPUT}
                />
              </div>
              <div>
                <p className={LABEL}>{tx({ vi: 'Ảnh (không bắt buộc)', en: 'Photos (optional)', zh: '照片（可选）' })}</p>
                <PhotoPicker files={files} onChange={setFiles} hint={photoNote || tx({ vi: 'Ảnh ở lại trên máy bạn cho đến khi bạn nhờ AI đọc hoặc gửi câu hỏi.', en: 'Photos stay on your device until you ask the AI or post a question.', zh: '在您请 AI 识图或发布提问之前，照片只留在您的设备上。' })} />
              </div>
            </div>
          </Step>

          <Step
            n={2}
            title={tx({ vi: 'Chọn những dấu hiệu bạn thấy', en: 'Pick the signs you can see', zh: '选择您看到的症状' })}
            note={tx({ vi: 'Lật cả mặt dưới lá để xem, nhiều loại sâu bệnh trốn ở đó. Chọn được càng nhiều dấu hiệu càng tốt.', en: 'Check under the leaves too, where many pests hide. The more signs you pick, the better.', zh: '也请翻看叶背，许多害虫藏在那里。选得越多越准确。' })}
          >
            <div role="group" aria-label={tx({ vi: 'Lọc theo chỗ bất thường', en: 'Filter by affected part', zh: '按异常部位筛选' })} className="flex flex-wrap gap-2">
              {PART_OPTIONS.map((p) => {
                const on = parts.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setParts((v) => (on ? v.filter((x) => x !== p.id) : [...v, p.id]))}
                    className={`min-h-[44px] rounded-full border px-4 text-base font-semibold transition-colors ${FOCUS} ${on ? 'border-forest-900 bg-forest-900 text-white dark:border-herbal-700 dark:bg-herbal-700' : 'border-forest-900/20 text-forest-900 hover:bg-forest-50 dark:border-white/20 dark:text-cream-100 dark:hover:bg-white/5'}`}
                  >
                    {L(p.label)}
                  </button>
                );
              })}
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {grid.map((s) => {
                const on = signs.includes(s.id);
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleSign(s.id)}
                      className={`relative flex h-full w-full flex-col items-center gap-2 rounded-2xl border-2 p-3 text-center transition-colors ${FOCUS} ${on ? 'border-forest-900 bg-forest-50 dark:border-herbal-500 dark:bg-white/10' : 'border-transparent bg-cream-50 hover:border-forest-900/25 dark:bg-charcoal-900 dark:hover:border-white/25'}`}
                    >
                      <SymptomArt id={s.id} className="h-20 w-20" />
                      <span className="text-base font-semibold leading-snug text-forest-950 dark:text-cream-50">{L(s.label)}</span>
                      {on && (
                        <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-forest-900 text-white dark:bg-herbal-600">
                          <Check className="h-4 w-4" aria-hidden />
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Step>

          <Step
            n={3}
            title={tx({ vi: 'Bạn chăm cây thế nào?', en: 'How do you care for it?', zh: '平时怎么养护？' })}
            note={tx({ vi: 'Bỏ qua cũng được, nhưng nước và nắng giúp phân biệt nhiều bệnh trông giống nhau.', en: 'You can skip this, but water and sun help tell similar problems apart.', zh: '可以跳过，但浇水和光照有助于区分相似的问题。' })}
          >
            <div className="grid gap-5 xl:grid-cols-2">
              <Choice label={tx({ vi: 'Tưới nước', en: 'Watering', zh: '浇水' })} options={WATERING} value={watering} onChange={setWatering} />
              <Choice label={tx({ vi: 'Nắng', en: 'Sun', zh: '光照' })} options={SUNLIGHT} value={sunlight} onChange={setSunlight} />
              <Choice label={tx({ vi: 'Chỗ trồng', en: 'Where it grows', zh: '种植位置' })} options={SPACE} value={space} onChange={setSpace} />
              <Choice label={tx({ vi: 'Vùng', en: 'Region of Vietnam', zh: '越南地区' })} options={REGION} value={region} onChange={setRegion} />
            </div>
            <div>
              <label htmlFor={`${uid}-note`} className={LABEL}>
                {tx({ vi: 'Kể thêm (không bắt buộc)', en: 'Anything else (optional)', zh: '补充说明（可选）' })}
              </label>
              <textarea
                id={`${uid}-note`}
                rows={3}
                maxLength={1500}
                value={note}
                placeholder={tx({ vi: 'Ví dụ: vừa thay chậu tuần trước, lá vàng dần từ dưới lên', en: 'For example: repotted last week, leaves yellowing from the bottom up', zh: '例如：上周刚换盆，叶子从下往上变黄' })}
                onChange={(e) => {
                  setNote(e.target.value);
                  store(DESC_KEY, e.target.value);
                }}
                className={`${INPUT} py-3`}
              />
            </div>
          </Step>

          <Step
            n={4}
            title={tx({ vi: 'Khám bệnh', en: 'Get the diagnosis', zh: '开始诊断' })}
          >
            <div className="space-y-4 rounded-2xl bg-forest-50 p-5 dark:bg-white/5">
              <div className="space-y-1">
                <p className="flex items-center gap-2 text-lg font-bold text-forest-950 dark:text-cream-50">
                  <Cpu className="h-5 w-5 text-herbal-700 dark:text-herbal-500" aria-hidden />
                  {algorithmName()}
                </p>
                <p className={BODY}>
                  {tx({
                    vi: 'Chấm điểm từng bệnh theo dấu hiệu, cách chăm và màu lá trong ảnh. Miễn phí, không giới hạn, không cần đăng nhập. Ảnh được đọc ngay trên máy bạn.',
                    en: 'Scores every problem on your signs, care habits and the leaf colors in your photo. Free, unlimited, no sign-in. Photos are read on your device.',
                    zh: '根据症状、养护习惯和照片中的叶色为每种病害评分。免费、不限次数、无需登录。照片仅在您的设备上分析。',
                  })}
                </p>
              </div>
              <button type="button" onClick={runAlgorithm} className={`${BTN_PRIMARY} w-full sm:w-auto`}>
                <Cpu className="h-5 w-5" aria-hidden />
                {tx({ vi: 'Khám bằng thuật toán', en: 'Diagnose with the algorithm', zh: '用算法诊断' })}
              </button>
              {needInput && !started && <p role="alert" className="text-base leading-relaxed text-red-700 dark:text-red-300">{tx({ vi: 'Hãy chọn ít nhất một dấu hiệu ở bước 2, hoặc thêm ảnh lá ở bước 1.', en: 'Pick at least one sign in step 2, or add a leaf photo in step 1.', zh: '请在第 2 步至少选择一个症状，或在第 1 步添加叶片照片。' })}</p>}
            </div>
            <div className="space-y-3">
              <p className="text-base font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Muốn thêm ý kiến thứ hai: nhờ AI đọc ảnh', en: 'Want a second opinion? Have an AI read the photos', zh: '需要第二意见？请 AI 识图' })}</p>
              {files.length === 0 && <p className={BODY}>{tx({ vi: 'Thêm ảnh ở bước 1 để dùng phần này.', en: 'Add a photo in step 1 to use this.', zh: '请先在第 1 步添加照片。' })}</p>}
              {memberAi && (
                <button type="button" disabled={aiBusy || files.length === 0} onClick={() => void runAi('cloudflare')} className={`${BTN_PRIMARY} w-full disabled:opacity-60`}>
                  {aiBusy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Sparkles className="h-5 w-5" aria-hidden />}
                  {tx({ vi: `Dùng lượt miễn phí (còn ${quota!.remainingToday})`, en: `Use a free reading (${quota!.remainingToday} left)`, zh: `使用免费次数（剩 ${quota!.remainingToday} 次）` })}
                </button>
              )}
              {ownKey && (
                <button type="button" disabled={aiBusy || files.length === 0} onClick={() => void runAi('byok')} className={`${memberAi ? BTN_SECONDARY : BTN_PRIMARY} w-full disabled:opacity-60`}>
                  {aiBusy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Sparkles className="h-5 w-5" aria-hidden />}
                  {tx({ vi: 'Đọc bằng khóa AI của tôi', en: 'Read with my AI key', zh: '使用我的 AI 密钥' })}
                </button>
              )}
              {!ownKey && (
                <p className={BODY}>
                  {memberAi ? null : tx({ vi: 'Cần một khóa Gemini (có gói miễn phí) hoặc OpenAI của bạn. Ảnh gửi thẳng tới hãng đó. ', en: 'This needs your own Gemini key (free tier available) or OpenAI key. Photos go straight to that provider. ', zh: '需要您自己的 Gemini（有免费额度）或 OpenAI 密钥，照片直接发送给该服务商。' })}
                  <button type="button" onClick={() => setKeyOpen(true)} className={LINK}>
                    {tx({ vi: 'Thêm khóa AI', en: 'Add an AI key', zh: '添加 AI 密钥' })}
                  </button>
                </p>
              )}
              {ownKey && (
                <button type="button" onClick={() => setKeyOpen(true)} className={`min-h-[44px] text-base ${LINK}`}>
                  {tx({ vi: 'Đổi hoặc xóa khóa', en: 'Change or remove key', zh: '更换或删除密钥' })}
                </button>
              )}
              {aiError && <p role="alert" className="text-base leading-relaxed text-red-700 dark:text-red-300">{aiError}</p>}
            </div>
          </Step>
        </div>

        <aside ref={resultRef} aria-label={tx({ vi: 'Kết quả tạm', en: 'Result so far', zh: '初步结果' })} className="scroll-mt-28 space-y-4 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
          <div className={`${CARD} space-y-5 p-5`}>
            {!started ? (
              <div className="space-y-2">
                <h2 className={HEADING}>{algorithmName()}</h2>
                <p className={BODY}>
                  {tx({
                    vi: 'Chọn một dấu hiệu hoặc thêm ảnh lá để bắt đầu. Kết quả đổi theo mỗi lần bạn chọn, và trang sẽ hỏi thêm để loại dần bệnh dễ nhầm.',
                    en: 'Pick a sign or add a leaf photo to begin. The result updates as you go, and we ask a few questions to rule out look-alikes.',
                    zh: '选择一个症状或添加叶片照片即可开始。结果会随选择更新，并通过追问排除相似问题。',
                  })}
                </p>
              </div>
            ) : (
              <LivePanel top={top} level={level} shownId={shownId} lang={lang} signs={signs} absent={absent} onPick={(id) => setChosen(id)} onRemove={(id) => (signs.includes(id) ? toggleSign(id) : setAbsent((a) => a.filter((x) => x !== id)))} onOpen={() => planRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })} rev={zhContentRev} />
            )}
          </div>

          {question && (
            <div className={`${CARD} space-y-3 p-5`} aria-live="polite">
              <p className="flex items-center gap-2 text-sm font-bold text-forest-950 dark:text-cream-100">
                <HelpCircle className="h-5 w-5 text-herbal-700 dark:text-herbal-500" aria-hidden />
                {tx({ vi: 'Để chắc hơn, bạn có thấy', en: 'To be surer, do you see', zh: '为了更确定，您是否看到' })}
              </p>
              <p className="text-lg font-bold leading-snug text-forest-950 dark:text-cream-50">{L(SYMPTOM_BY_ID[question].label)}?</p>
              {SYMPTOM_BY_ID[question].how && <p className={BODY}>{L(SYMPTOM_BY_ID[question].how!)}</p>}
              <div className="grid grid-cols-3 gap-2">
                <button type="button" onClick={() => answer(question, 'yes')} className={BTN_SECONDARY}>{tx({ vi: 'Có', en: 'Yes', zh: '有' })}</button>
                <button type="button" onClick={() => answer(question, 'no')} className={BTN_SECONDARY}>{tx({ vi: 'Không', en: 'No', zh: '没有' })}</button>
                <button type="button" onClick={() => answer(question, 'skip')} className={`${BTN_SECONDARY} px-2`}>{tx({ vi: 'Chưa rõ', en: 'Not sure', zh: '不确定' })}</button>
              </div>
            </div>
          )}

          {(started || plantName || files.length > 0) && (
            <button type="button" onClick={reset} className={`${BTN_SECONDARY} w-full`}>
              <RotateCcw className="h-4 w-4" aria-hidden />
              {tx({ vi: 'Khám cây khác', en: 'Start over', zh: '重新开始' })}
            </button>
          )}
        </aside>
      </div>

      {/* Trên điện thoại, kết quả nằm dưới lưới hình nên cần thanh nhắc luôn thấy được */}
      {started && (
        <div className="sticky bottom-[72px] z-30 md:bottom-4 lg:hidden print:hidden">
          <button type="button" onClick={toResult} className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl bg-forest-900 px-4 py-2 text-left text-white shadow-lg dark:bg-herbal-700 ${FOCUS}`}>
            <span className="min-w-0">
              <span className="block text-sm">{ai ? tx({ vi: 'AI đọc ảnh', en: 'AI photo reading', zh: 'AI 识图' }) : `${algorithmName()}: ${LEVEL_TEXT[level]()}`}</span>
              <span className="block truncate text-base font-bold">{view?.name ?? aiOnly?.disease_name ?? tx({ vi: 'Trả lời thêm vài câu', en: 'Answer a few more questions', zh: '再回答几个问题' })}</span>
            </span>
            <ChevronDown className="h-5 w-5 shrink-0" aria-hidden />
          </button>
        </div>
      )}

      <div ref={planRef} className="scroll-mt-28 space-y-8">
        {started && !ai && (
          <AlgorithmReport top={top} level={level} conflict={conflict} photo={photo} shownId={shownId} lang={lang} levelBadge={<Level level={level} />} onPick={setChosen} />
        )}
        {ai && (
          <section className={`${CARD} space-y-3 p-5 sm:p-7`}>
            <h2 className={HEADING}>{tx({ vi: `AI đọc ảnh: ${ai.diagnosis.disease_name}`, en: `AI photo reading: ${ai.diagnosis.disease_name}`, zh: `AI 识图：${ai.diagnosis.disease_name}` })}</h2>
            {ai.diagnosis.verification_note && <p className={BODY}>{ai.diagnosis.verification_note}</p>}
            <p className={`text-base ${MUTED}`}>
              {ai.diagnosis.low_confidence_warning
                ? tx({ vi: 'AI cho biết chưa chắc chắn. Hãy chụp gần hơn hoặc trả lời thêm câu hỏi ở trên.', en: 'The AI says it is unsure. Take a closer photo or answer more questions above.', zh: 'AI 表示不确定。请拍近一些，或回答上方更多问题。' })
                : tx({ vi: 'AI có thể nhầm. Hãy đối chiếu dấu hiệu trên cây trước khi làm theo.', en: 'An AI can be wrong. Check the signs on the plant before acting.', zh: 'AI 可能出错，处理前请对照植株症状。' })}
            </p>
          </section>
        )}
        {view && (
          <ResultPlan view={view} start={start} plantName={plantName}>
            <Actions view={view} plantName={plantName} start={start} saved={saved} onSave={() => void save()} onShare={() => setShareOpen(true)} onAsk={askCommunity} />
            <GardenDiary key={view.id} view={view} files={files} currentUser={currentUser} />
          </ResultPlan>
        )}
        {aiOnly && (
          <section className={`${CARD} space-y-5 p-5 sm:p-7`}>
            <p className={BODY}>{aiOnly.primary_cause}</p>
            <ol className={`list-decimal space-y-2 pl-5 ${BODY}`}>
              {aiOnly.organic_prescription.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className={`text-base ${MUTED}`}>{tx({ vi: 'Vấn đề này nằm ngoài kho bệnh của trang nên cách xử lý trên là lời của AI, chưa được đối chiếu nguồn.', en: 'This problem is not in our library, so the steps above are the AI’s own and have not been checked against sources.', zh: '该问题不在本站病害库中，以上步骤为 AI 自行给出，未经来源核对。' })}</p>
            <div className="flex flex-wrap gap-3 print:hidden">
              <button type="button" disabled={saved} onClick={() => void save()} className={BTN_PRIMARY}>{saved ? tx({ vi: 'Đã lưu vào sổ', en: 'Saved to log', zh: '已保存' }) : tx({ vi: 'Lưu vào sổ khám', en: 'Save to log', zh: '保存到病历' })}</button>
              <button type="button" onClick={askCommunity} className={BTN_SECONDARY}>{tx({ vi: 'Hỏi cộng đồng', en: 'Ask the community', zh: '向社区提问' })}</button>
            </div>
          </section>
        )}
        {(view || aiOnly) && <FollowUp key={shownId ?? 'ai'} getDiagnosis={diagnosis} plantName={plantName} region={region} hasKey={ownKey} />}
      </div>

      <AIKeyModal isOpen={keyOpen} onClose={() => setKeyOpen(false)} onConfigSaved={(c) => setConfig(c)} />
      {shareOpen && view && <ShareModal isOpen onClose={() => setShareOpen(false)} title={view.name} text={view.cause} url={`https://yeutrongcay.com/bac-si-cay-trong/${view.slug}`} imageUrl={view.entry.imageUrl} badge={tx({ vi: 'Bác sĩ cây trồng', en: 'Plant doctor', zh: '植物医生' })} />}
    </div>
  );
};

const toDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: { value: T; label: { vi: string; en: string; zh: string } }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="space-y-1.5">
      <p className={LABEL}>{label}</p>
      <Segmented label={label} options={options.map((o) => ({ value: o.value, label: L(o.label) }))} value={value} onChange={onChange} />
    </div>
  );
}

const LivePanel: React.FC<{
  top: ScoredDisease[];
  level: MatchLevel;
  shownId?: string;
  lang: ClinicLang;
  signs: string[];
  absent: string[];
  rev: number;
  onPick: (id: string) => void;
  onRemove: (id: string) => void;
  onOpen: () => void;
}> = ({ top, level, shownId, lang, signs, absent, rev, onPick, onRemove, onOpen }) => {
  const views = useMemo(() => top.map((r) => viewDisease(r.entry, lang)), [top, lang, rev]);
  return (
    <div className="space-y-4">
      <div className="space-y-2" aria-live="polite">
        <p className="flex items-center gap-2 text-base font-bold text-herbal-700 dark:text-herbal-500">
          <Cpu className="h-5 w-5" aria-hidden />
          {algorithmName()}
        </p>
        <Level level={level} />
        <h2 className={HEADING}>
          {level === 'unclear'
            ? tx({ vi: 'Có thể là một trong số này', en: 'It could be one of these', zh: '可能是以下之一' })
            : tx({ vi: `Nhiều khả năng là ${views[0].name}`, en: `Most likely ${views[0].name}`, zh: `很可能是${views[0].name}` })}
        </h2>
      </div>
      <ul className="space-y-2">
        {views.map((v, i) => {
          const others = new Set(top.filter((_, n) => n !== i).flatMap((r) => r.entry.symptomIds));
          const own = v.entry.symptomIds.find((s) => !others.has(s) && !signs.includes(s));
          return (
            <li key={v.id}>
              <button
                type="button"
                aria-pressed={shownId === v.id}
                onClick={() => {
                  onPick(v.id);
                  setTimeout(onOpen, 50);
                }}
                className={`flex w-full items-center gap-3 rounded-2xl border-2 p-2 text-left ${FOCUS} ${shownId === v.id ? 'border-forest-900 bg-forest-50 dark:border-herbal-500 dark:bg-white/10' : 'border-forest-100 hover:border-forest-900/30 dark:border-white/10 dark:hover:border-white/30'}`}
              >
                <img src={v.entry.imageUrl} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                <span className="min-w-0">
                  <span className="block text-base font-bold leading-snug text-forest-950 dark:text-cream-50">{v.name}</span>
                  {own && <span className={`block text-sm leading-snug ${MUTED}`}>{tx({ vi: 'Nhận ra nhờ: ', en: 'Tell it by: ', zh: '识别要点：' })}{L(SYMPTOM_BY_ID[own].label)}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {(signs.length > 0 || absent.length > 0) && (
        <div className="space-y-2">
          <p className="text-sm font-bold text-forest-950 dark:text-cream-100">{tx({ vi: 'Bạn đã trả lời', en: 'Your answers', zh: '您的回答' })}</p>
          <ul className="flex flex-wrap gap-2">
            {[...signs, ...absent].map((id) => {
              const label = L(SYMPTOM_BY_ID[id].label);
              const no = absent.includes(id);
              return (
                <li key={id}>
                  <button type="button" onClick={() => onRemove(id)} aria-label={tx({ vi: `Bỏ: ${label}`, en: `Remove: ${label}`, zh: `移除：${label}` })} className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-forest-50 px-3 py-1 text-left text-sm font-semibold text-forest-950 hover:bg-forest-100 dark:bg-white/10 dark:text-cream-100 dark:hover:bg-white/15 ${FOCUS}`}>
                    <span>{no ? tx({ vi: `Không: ${label}`, en: `No: ${label}`, zh: `无：${label}` }) : label}</span>
                    <X className="h-4 w-4 shrink-0" aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

const ResultPlan: React.FC<{ view: DiseaseView; start: Date; plantName: string; children: React.ReactNode }> = ({ view, start, plantName, children }) => (
  <section className="space-y-6">
    <div className="grid gap-5 sm:grid-cols-[240px_minmax(0,1fr)] sm:items-start">
      <img src={view.entry.imageUrl} alt={view.alt} className="aspect-[4/3] w-full rounded-3xl object-cover" />
      <div className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-forest-950 dark:text-cream-50 sm:text-3xl text-balance">{plantName ? `${view.name} (${plantName})` : view.name}</h2>
        <p className={BODY}>{view.cause}</p>
        <Link to={`/bac-si-cay-trong/${view.slug}`} className={`inline-flex min-h-[44px] items-center text-base print:hidden ${LINK}`}>
          {tx({ vi: 'Xem đầy đủ dấu hiệu nhận biết', en: 'See all the identifying signs', zh: '查看完整识别特征' })}
        </Link>
      </div>
    </div>
    {children}
    <TreatmentPlan view={view} start={start} />
    <section className="space-y-3 print:hidden">
      <h3 className={HEADING}>{tx({ vi: 'Cây hay gặp bệnh này', en: 'Plants that often get it', zh: '常见受害植物' })}</h3>
      <HostPlants entry={view.entry} />
    </section>
  </section>
);

const Actions: React.FC<{ view: DiseaseView; plantName: string; start: Date; saved: boolean; onSave: () => void; onShare: () => void; onAsk: () => void }> = ({ view, plantName, start, saved, onSave, onShare, onAsk }) => (
  <div className="flex flex-wrap items-center gap-3 print:hidden">
    <button type="button" onClick={onSave} disabled={saved} className={BTN_PRIMARY}>
      {saved ? <Check className="h-5 w-5" aria-hidden /> : <BookmarkPlus className="h-5 w-5" aria-hidden />}
      {saved ? tx({ vi: 'Đã lưu vào sổ', en: 'Saved to log', zh: '已保存' }) : tx({ vi: 'Lưu vào sổ khám', en: 'Save to log', zh: '保存到病历' })}
    </button>
    <button type="button" onClick={() => downloadReminders(view, plantName, start)} className={BTN_SECONDARY}>
      <CalendarPlus className="h-5 w-5" aria-hidden />
      {tx({ vi: 'Thêm lịch nhắc', en: 'Add reminders', zh: '添加日历提醒' })}
    </button>
    <button type="button" onClick={onAsk} className={BTN_SECONDARY}>
      <MessageSquare className="h-5 w-5" aria-hidden />
      {tx({ vi: 'Hỏi cộng đồng', en: 'Ask the community', zh: '向社区提问' })}
    </button>
    <CopyButton text={() => planToText(view, plantName)} className={BTN_SECONDARY}>
      {tx({ vi: 'Sao chép', en: 'Copy', zh: '复制' })}
    </CopyButton>
    <button type="button" onClick={onShare} className={BTN_SECONDARY}>
      <Share2 className="h-5 w-5" aria-hidden />
      {tx({ vi: 'Chia sẻ', en: 'Share', zh: '分享' })}
    </button>
    <button type="button" onClick={() => window.print()} className={BTN_SECONDARY}>
      <Printer className="h-5 w-5" aria-hidden />
      {tx({ vi: 'In', en: 'Print', zh: '打印' })}
    </button>
    {saved && (
      <Link to={CLINIC_TAB_PATHS.history} className={`inline-flex min-h-[44px] items-center text-base ${LINK}`}>
        {tx({ vi: 'Mở sổ khám', en: 'Open the log', zh: '打开病历' })}
      </Link>
    )}
  </div>
);

/** Ghi kết quả vào nhật ký của một cây trong Vườn của tôi. Ẩn khi chưa có cây nào */
const GardenDiary: React.FC<{ view: DiseaseView; files: File[]; currentUser?: UserProfile | null }> = ({ view, files, currentUser }) => {
  const id = useId();
  const [plants, setPlants] = useState<GardenPlant[]>([]);
  const [plantId, setPlantId] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const owner = currentUser?.id || 'usr-local-me';
  useEffect(() => {
    getGardenData(owner).then(
      ({ plants: all }) => {
        const list = (all ?? []).filter((p) => !isSamplePlant(p));
        setPlants(list);
        setPlantId(list[0]?.id ?? '');
      },
      () => {}
    );
  }, [owner]);
  if (plants.length === 0) return null;

  const write = async () => {
    setState('busy');
    try {
      const plant = plants.find((p) => p.id === plantId);
      let image = plant?.cover_image_url;
      if (files[0]) {
        const up = await uploadPlantImage(await applyWatermarkAndStripExif(files[0], { authorName: currentUser?.name || 'yeutrongcay.com', brandText: 'yeutrongcay.com' }));
        if (up.success && up.url) image = up.url;
      }
      const res = await addPlantDiaryEntry({
        garden_plant_id: plantId,
        user_id: owner,
        entry_date: dayKey(),
        stage: tx({ vi: 'Khám bệnh', en: 'Health check', zh: '健康检查' }),
        note: `${view.name}. ${view.steps[0]}`,
        image_url: image,
      });
      if (!res.success) {
        notifySaveError(saveErrorText(res.message));
        setState('idle');
        return;
      }
      if (res.data) {
        try {
          const list = JSON.parse(localStorage.getItem('ytc_garden_diaries') || '[]');
          if (Array.isArray(list)) localStorage.setItem('ytc_garden_diaries', JSON.stringify([res.data, ...list]));
        } catch {
          // Bộ nhớ trình duyệt đầy thì bản trên máy chủ vẫn còn
        }
      }
      setState('done');
    } catch {
      notifySaveError();
      setState('idle');
    }
  };

  return (
    <div className={`${CARD} flex flex-col gap-3 p-5 sm:flex-row sm:items-end print:hidden`}>
      <div className="flex-1">
        <label htmlFor={id} className={LABEL}>{tx({ vi: 'Ghi vào nhật ký của cây trong vườn', en: 'Add to a garden plant’s diary', zh: '写入花园植物日记' })}</label>
        <select id={id} value={plantId} onChange={(e) => { setPlantId(e.target.value); setState('idle'); }} className={INPUT}>
          {plants.map((p) => (
            <option key={p.id} value={p.id}>{p.custom_name}</option>
          ))}
        </select>
      </div>
      <button type="button" disabled={state !== 'idle'} onClick={() => void write()} className={`${BTN_SECONDARY} disabled:opacity-70`}>
        {state === 'busy' ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : state === 'done' ? <Check className="h-5 w-5" aria-hidden /> : null}
        {state === 'done' ? tx({ vi: 'Đã ghi', en: 'Added', zh: '已写入' }) : tx({ vi: 'Ghi nhật ký', en: 'Add entry', zh: '写入日记' })}
      </button>
    </div>
  );
};

const FollowUp: React.FC<{ getDiagnosis: () => ExtendedDiagnosisResult; plantName: string; region: ClinicRegion; hasKey: boolean }> = ({ getDiagnosis, plantName, region, hasKey }) => {
  const id = useId();
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [log, setLog] = useState<ClinicFollowUpMessage[]>([]);
  const quick = [
    tx({ vi: 'Có thuốc nào thay thế không?', en: 'Is there a substitute?', zh: '有替代药剂吗？' }),
    tx({ vi: 'Tưới nước, bón phân thế nào?', en: 'How should I water and feed?', zh: '怎么浇水施肥？' }),
    tx({ vi: 'Có lây sang cây khác không?', en: 'Will it spread to other plants?', zh: '会传染其他植物吗？' }),
    tx({ vi: 'Bao lâu thì thu hoạch được?', en: 'When can I harvest?', zh: '多久后可以采收？' }),
  ];
  const ask = async (q: string) => {
    if (!q.trim() || busy) return;
    const mine: ClinicFollowUpMessage = { id: `q-${Date.now()}`, role: 'user', content: q.trim(), createdAt: new Date().toISOString() };
    const thread = [...log, mine];
    setLog(thread);
    setText('');
    setBusy(true);
    try {
      const res = await askFollowUpPlantDoctor({ question: q, diagnosis: getDiagnosis(), history: thread, plantName, region, lang: clinicLang() });
      setLog((l) => [...l, { id: `a-${Date.now()}`, role: 'assistant', content: res.answer, createdAt: new Date().toISOString() }]);
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className={`${CARD} space-y-4 p-5 sm:p-7 print:hidden`}>
      <div className="space-y-1">
        <h2 className={HEADING}>{tx({ vi: 'Còn thắc mắc gì?', en: 'Any questions?', zh: '还有疑问吗？' })}</h2>
        <p className={`text-base ${MUTED}`}>
          {hasKey
            ? tx({ vi: 'Câu trả lời do AI viết bằng khóa của bạn.', en: 'Answers are written by the AI using your key.', zh: '回答由 AI 使用您的密钥生成。' })
            : tx({ vi: 'Trả lời có sẵn cho bốn câu hay hỏi dưới đây.', en: 'Built-in answers cover the four common questions below.', zh: '内置回答涵盖以下四个常见问题。' })}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {quick.map((q) => (
          <button key={q} type="button" disabled={busy} onClick={() => void ask(q)} className={BTN_SECONDARY}>{q}</button>
        ))}
      </div>
      <div aria-live="polite" className="space-y-3">
        {log.map((m) => (
          <p key={m.id} className={`whitespace-pre-line rounded-2xl p-4 text-base leading-relaxed ${m.role === 'user' ? 'ml-auto w-fit max-w-[85%] bg-forest-900 text-white dark:bg-herbal-700' : 'max-w-3xl bg-forest-50 text-forest-950 dark:bg-white/5 dark:text-cream-100'}`}>{m.content}</p>
        ))}
        {busy && <Loader2 className="h-5 w-5 animate-spin text-herbal-700" aria-label={tx({ vi: 'Đang trả lời', en: 'Answering', zh: '正在回答' })} />}
      </div>
      <form
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(e) => {
          e.preventDefault();
          void ask(text);
        }}
      >
        <div className="flex-1">
          <label htmlFor={id} className={LABEL}>{tx({ vi: 'Câu hỏi khác', en: 'Another question', zh: '其他问题' })}</label>
          <input id={id} value={text} maxLength={400} onChange={(e) => setText(e.target.value)} className={INPUT} />
        </div>
        <button type="submit" disabled={busy || !text.trim()} className={`${BTN_PRIMARY} disabled:opacity-50`}>{tx({ vi: 'Hỏi', en: 'Ask', zh: '提问' })}</button>
      </form>
    </section>
  );
};
