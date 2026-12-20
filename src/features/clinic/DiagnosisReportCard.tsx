import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Beaker,
  BookmarkCheck,
  BookmarkPlus,
  Bot,
  CalendarClock,
  Check,
  CheckCheck,
  Copy,
  HelpCircle,
  Key,
  Loader2,
  MessageCircle,
  Printer,
  RefreshCw,
  Send,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
} from 'lucide-react';
import type { GardenPlant, Plant } from '../../types/index.ts';
import type {
  AffectedPart,
  ClinicDiagnosisProvider,
  ClinicFollowUpMessage,
  ClinicRegion,
  ExtendedDiagnosisResult,
} from './types.ts';
import { ORGANIC_RECIPES } from '../../data/organicRecipes.ts';
import { PLANT_DISEASES } from '../../data/plantDiseases.ts';
import { getPlantDetailPath } from '../../config/ecosystemRegistry.ts';
import { tx } from '../../utils/localeUtils.ts';

export interface QuickDemoPreset {
  id: string;
  labelVi: string;
  labelEn: string;
  plantName: string;
  region: ClinicRegion;
  affectedParts: AffectedPart[];
  symptomIds: string[];
  descriptionVi: string;
  descriptionEn: string;
}

export const QUICK_DEMO_PRESETS: QuickDemoPreset[] = [
  {
    id: 'demo-guava-mealybug',
    labelVi: 'Ổi lê rệp sáp trắng & rụng nụ',
    labelEn: 'Guava mealybugs & bud drop',
    plantName: 'Ổi Lê Đài Loan',
    region: 'south',
    affectedParts: ['leaf_lower', 'new_shoot', 'flower_fruit'],
    symptomIds: ['white_cotton', 'sticky_ants', 'flower_drop'],
    descriptionVi:
      'Cây ổi trồng chậu trên ban công có mảng bông trắng bám ở nách lá và cuống trái non, kiến đen bò nhiều và nụ non thâm rụng.',
    descriptionEn:
      'Potted guava on balcony has white cottony clusters on leaf axils and young buds, black ants crawling, and buds dropping.',
  },
  {
    id: 'demo-aralia-root-rot',
    labelVi: 'Đinh lăng vàng rũ dù đất ướt',
    labelEn: 'Ming Aralia wilting in wet soil',
    plantName: 'Đinh Lăng Nếp',
    region: 'north',
    affectedParts: ['root_soil', 'leaf_lower', 'stem_branch'],
    symptomIds: ['wilted_wet', 'yellow_lower_leaves', 'stem_black_rot'],
    descriptionVi:
      'Mới trồng chậu đất thịt tưới ngày 2 lần, lá tầng gốc vàng ươm và rũ mềm dù đất vẫn ướt sũng, gốc có mùi chua nhẹ.',
    descriptionEn:
      'Watered twice daily in heavy soil; lower leaves turned yellow and wilted even though soil stays wet, slight sour smell at collar.',
  },
  {
    id: 'demo-rose-mildew',
    labelVi: 'Hoa hồng phủ phấn trắng nụ xoăn',
    labelEn: 'Rose powdery white coating',
    plantName: 'Hoa Hồng Bụi',
    region: 'central',
    affectedParts: ['leaf_upper', 'new_shoot', 'flower_fruit'],
    symptomIds: ['white_powder', 'curled_shoot'],
    descriptionVi:
      'Lá non và nụ hoa hồng xuất hiện lớp bột trắng như rắc phấn mì, nụ cứng không nở được sau mấy ngày trời ẩm.',
    descriptionEn:
      'White flour-like powder on upper young rose leaves and buds after humid nights; buds fail to open.',
  },
];

interface DiagnosisReportCardProps {
  diagnosis: ExtendedDiagnosisResult | null;
  usedProvider: ClinicDiagnosisProvider | null;
  providerError: string | null;
  isScanning: boolean;
  isSavedToHistory: boolean;
  relatedPlants: Plant[];
  gardenPlants: GardenPlant[];
  followUpMessages: ClinicFollowUpMessage[];
  isAskingFollowUp: boolean;
  isSavingToDiary: boolean;
  diarySavedMessage: string | null;
  isEn: boolean;
  onApplyPreset: (preset: QuickDemoPreset) => void;
  onOpenKeyModal: () => void;
  onOpenRecipeCalculator: (recipeId: string) => void;
  onSaveToHistory: () => void;
  onSaveToGardenDiary: (gardenPlantId: string) => void;
  onApplyToCommunityForm: () => void;
  onCopyPrescription: () => void;
  copiedPrescription: boolean;
  onShareDiagnosis: () => void;
  onPrintPrescription: () => void;
  onResetScan: () => void;
  onAskFollowUp: (question: string) => void;
}

export const DiagnosisReportCard: React.FC<DiagnosisReportCardProps> = ({
  diagnosis,
  usedProvider,
  providerError,
  isScanning,
  isSavedToHistory,
  relatedPlants,
  gardenPlants,
  followUpMessages,
  isAskingFollowUp,
  isSavingToDiary,
  diarySavedMessage,
  isEn,
  onApplyPreset,
  onOpenKeyModal,
  onOpenRecipeCalculator,
  onSaveToHistory,
  onSaveToGardenDiary,
  onApplyToCommunityForm,
  onCopyPrescription,
  copiedPrescription,
  onShareDiagnosis,
  onPrintPrescription,
  onResetScan,
  onAskFollowUp,
}) => {
  const [followUpInput, setFollowUpInput] = useState('');
  const [showDiaryPicker, setShowDiaryPicker] = useState(false);
  const [selectedGardenPlantId, setSelectedGardenPlantId] = useState<string>(
    gardenPlants[0]?.id || ''
  );

  const quickQuestions = isEn
    ? [
        'What can I use instead of Neem oil?',
        'Is it safe if my plant is flowering or edible?',
        'How should I adjust watering & fertilizer now?',
        'Can this spread to neighboring pots?',
      ]
    : [
        'Nếu chưa có Dầu Neem thì thay bằng gì?',
        'Cây đang ra hoa/đậu quả có phun được không?',
        'Nên điều chỉnh tưới nước & bón phân thế nào?',
        'Bệnh này có lây sang chậu bên cạnh không?',
      ];

  const handleFollowUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!followUpInput.trim() || isAskingFollowUp) return;
    onAskFollowUp(followUpInput.trim());
    setFollowUpInput('');
  };

  if (isScanning) {
    return (
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 border border-emerald-200 dark:border-emerald-800 shadow-sm flex flex-col items-center justify-center min-h-[420px] text-center space-y-4">
        <div className="relative w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
          <Activity className="w-8 h-8 animate-pulse" />
          <div className="absolute -inset-1 rounded-2xl border-2 border-emerald-500 border-t-transparent animate-spin" />
        </div>
        <div className="space-y-1 max-w-sm">
          <h3 className="font-serif font-bold text-lg text-forest-950 dark:text-cream-50">
            {tx({ vi: "Đang Đối Chiếu Triệu Chứng & Bệnh Lý...", en: "Analyzing Plant Pathology...", zh: "正在分析植物病理..." })}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {tx({ vi: "Hệ thống đang phân tích vị trí tổn thương, ngữ cảnh tưới nắng và đối chiếu phác đồ hữu cơ chuẩn H15.", en: "Cross-checking leaf lesions, context signals, and H15 organic treatment protocols.", zh: "正在交叉对比叶片病斑、环境信号与 H15 有机处理方案。" })}
          </p>
        </div>
      </div>
    );
  }

  if (!diagnosis) {
    return (
      <div className="bg-gradient-to-br from-cream-50 to-forest-50/50 dark:from-charcoal-900 dark:to-charcoal-800/80 rounded-3xl p-5 sm:p-6 border border-forest-100 dark:border-slate-800 shadow-sm flex flex-col justify-between min-h-[420px] space-y-5">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-forest-950 dark:text-cream-50">
                {tx({ vi: "Hồ Sơ Chẩn Đoán & Phác Đồ H15", en: "Clinical Diagnostic Report", zh: "临床诊断报告" })}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {tx({ vi: "Chọn triệu chứng hoặc tải ảnh lá bên trái để nhận chẩn đoán phân biệt & phác đồ sinh học.", en: "Select symptoms or upload leaf photos on the left to receive your organic treatment plan.", zh: "请在左侧选择症状或上传叶片照片以获取有机治疗方案。" })}
              </p>
            </div>
          </div>

          {/* 3-Step Visual Guide */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            {[
              {
                num: '01',
                title: tx({ vi: "Chẩn đoán phân biệt", en: "Differential Match", zh: "差异匹配" }),
                desc: tx({ vi: "Chỉ rõ bệnh chính + 2 khả năng dễ nhầm và cách phân biệt.", en: "Top primary match + alternative causes & quick field test.", zh: "首要匹配 + 潜在病因与快速田间测试。" }),
              },
              {
                num: '02',
                title: tx({ vi: "Phác đồ hữu cơ H15", en: "H15 Organic Protocol", zh: "H15 有机方案" }),
                desc: tx({ vi: "100% sinh học an toàn, nối thẳng máy tính pha chế ml chuẩn.", en: "Zero toxic chemicals; direct link to exact ml dosage calculator.", zh: "零毒性化学品；直接连接精准 ml 剂量计算器。" }),
              },
              {
                num: '03',
                title: tx({ vi: "Lộ trình 14 ngày", en: "14-Day Recovery", zh: "14天康复期" }),
                desc: tx({ vi: "Mốc chăm sóc Ngày 1–14, lưu Sổ khám & Nhật ký vườn số.", en: "Day-by-day checklist saved to Health Log or Garden Diary.", zh: "每日检查清单已保存至健康日志或花园日记。" }),
              },
            ].map((item) => (
              <div
                key={item.num}
                className="p-3 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-700 space-y-1"
              >
                <span className="font-mono text-[10px] font-bold text-herbal-600 dark:text-emerald-400">
                  STEP {item.num}
                </span>
                <p className="font-bold text-forest-950 dark:text-cream-50 text-xs">{item.title}</p>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Demo Presets */}
        <div className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-700 space-y-2.5">
          <p className="text-xs font-bold text-forest-900 dark:text-cream-100 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
            <span>
              {tx({ vi: "Thử nhanh ca bệnh mẫu chỉ với 1 chạm:", en: "Try a sample urban garden case in 1 click:", zh: "一键体验城市花园样病例：" })}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_DEMO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset)}
                className="px-3 py-1.5 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-herbal-50 dark:hover:bg-emerald-950/50 text-forest-900 dark:text-cream-100 border border-forest-100 dark:border-slate-700 hover:border-herbal-500 text-[11px] font-semibold transition flex items-center gap-1"
              >
                <span>{isEn ? preset.labelEn : preset.labelVi}</span>
                <ArrowRight className="w-3 h-3 text-herbal-600 dark:text-emerald-400" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const linkedRecipes = ORGANIC_RECIPES.filter((r) =>
    (diagnosis.recommended_recipe_ids || []).includes(r.id)
  );
  const matchedDiseaseProfile = diagnosis.disease_id
    ? PLANT_DISEASES.find((d) => d.id === diagnosis.disease_id)
    : undefined;

  return (
    <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 sm:p-6 border border-emerald-200 dark:border-emerald-800/80 shadow-sm space-y-4 text-xs">
      {/* Provider Fallback Warning Banner (Never silent!) */}
      {providerError && (
        <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 flex items-start justify-between gap-2">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">{providerError}</p>
          </div>
          <button
            type="button"
            onClick={onOpenKeyModal}
            className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-[10px] shrink-0 flex items-center gap-1"
          >
            <Key className="w-3 h-3" />
            <span>{tx({ vi: "Kiểm tra Key", en: "Check Key", zh: "检查密钥" })}</span>
          </button>
        </div>
      )}

      {/* Header Badges */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-forest-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              {usedProvider === 'user_gemini'
                ? tx({ vi: "Gemini Vision Cá Nhân (Grounded)", en: "Personal Gemini Vision (Grounded)", zh: "个人 Gemini 视觉（初筛校验）" })
                : usedProvider === 'user_openai'
                ? tx({ vi: "OpenAI Vision Cá Nhân (Grounded)", en: "Personal OpenAI Vision (Grounded)", zh: "个人 OpenAI 视觉（初筛校验）" })
                : usedProvider === 'cloudflare_ai'
                ? tx({ vi: "AI Thị Giác Cộng Đồng (Cloudflare)", en: "Community Vision AI (Cloudflare)", zh: "社区视觉 AI（Cloudflare）" })
                : tx({
                    vi: `Động Cơ Nông Học ${PLANT_DISEASES.length} Bệnh (Tham Khảo)`,
                    en: `Built-in ${PLANT_DISEASES.length}-Disorder Engine (Reference)`,
                    zh: `内置 ${PLANT_DISEASES.length} 种病害引擎（参考）`,
                  })}
            </span>
            <h3 className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-cream-50 leading-snug">
              {diagnosis.disease_name}
            </h3>
            {diagnosis.scientific_name && (
              <p className="text-[11px] italic text-slate-500 dark:text-slate-400">
                {diagnosis.scientific_name}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600 text-white">
            {diagnosis.confidence}% {tx({ vi: "Khớp", en: "Match", zh: "匹配" })}
          </span>
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
              diagnosis.severity === 'high'
                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                : diagnosis.severity === 'medium'
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                : 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
            }`}
          >
            {diagnosis.severity === 'high'
              ? tx({ vi: "Nguy cơ cao", en: "High Risk", zh: "高风险" })
              : diagnosis.severity === 'medium'
              ? tx({ vi: "Trung bình", en: "Moderate", zh: "中等" })
              : tx({ vi: "Mức độ nhẹ", en: "Mild", zh: "轻度" })}
          </span>
          {diagnosis.contagious && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
              {tx({ vi: "Cần cách ly chậu", en: "Quarantine Recommended", zh: "建议隔离" })}
            </span>
          )}
        </div>
      </div>

      {/* Low Confidence Notice */}
      {diagnosis.low_confidence_warning && (
        <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 text-[11px] text-sky-900 dark:text-sky-200 flex items-start gap-2">
          <HelpCircle className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
          <span>
            {tx({ vi: "Độ tin cậy đang ở mức tham khảo sơ bộ vì bạn mới nhập ít dữ liệu. Hãy chọn thêm bộ phận bệnh, triệu chứng hoặc tải ảnh lá rõ nét.", en: "Signal strength is low because few symptoms or notes were provided. Select more symptoms, upload leaf photos, or check the clarifying questions below.", zh: "由于提供的症状或备注较少，信号强度较低。请选择更多症状、上传叶片照片，或查看下方的澄清问题。" })}
          </span>
        </div>
      )}

      {/* Algorithm Pre-Screening & AI Verification Telemetry */}
      {(diagnosis.verification_note || diagnosis.signal_conflict || diagnosis.evidence_pack?.visualAnalysis) && (
        <div className="p-3 rounded-2xl bg-forest-50/70 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-[11px] font-bold text-forest-900 dark:text-cream-100 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
              {tx({
                vi: 'Đối Chiếu Thuật Toán Sơ Khám & Thị Giác',
                en: 'Pre-Screening Algorithm & Vision Verification',
                zh: '农艺初筛算法与视觉核验',
              })}
            </span>
            {usedProvider && usedProvider !== 'builtin_engine' && (
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  diagnosis.ai_confirmed_prescreening
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                }`}
              >
                {diagnosis.ai_confirmed_prescreening
                  ? tx({ vi: 'AI xác nhận sơ khám', en: 'AI confirmed pre-screening', zh: 'AI 确认初筛结果' })
                  : tx({ vi: 'AI điều chỉnh từ ảnh', en: 'AI refined from photo', zh: 'AI 依据图像修正' })}
              </span>
            )}
          </div>

          {diagnosis.verification_note && (
            <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
              {diagnosis.verification_note}
            </p>
          )}

          {diagnosis.signal_conflict && diagnosis.evidence_pack && (
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
              <span>
                {isEn
                  ? diagnosis.evidence_pack.conflictReasonEn
                  : diagnosis.evidence_pack.conflictReasonVi}
              </span>
            </div>
          )}

          {diagnosis.evidence_pack?.visualAnalysis && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-charcoal-900 border border-slate-200 dark:border-slate-700 text-[10px] text-slate-700 dark:text-slate-300">
                {diagnosis.evidence_pack.visualAnalysis.isBlurry
                  ? tx({ vi: 'Ảnh hơi mờ', en: 'Slightly blurry', zh: '图像偏模糊' })
                  : tx({ vi: 'Ảnh sắc nét', en: 'Sharp photo', zh: '图像清晰' })}
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-charcoal-900 border border-slate-200 dark:border-slate-700 text-[10px] text-amber-700 dark:text-amber-300">
                {tx({ vi: 'Vàng lá', en: 'Chlorosis', zh: '黄化' })}:{' '}
                {Math.round(diagnosis.evidence_pack.visualAnalysis.metrics.chlorosisRatio * 100)}%
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-charcoal-900 border border-slate-200 dark:border-slate-700 text-[10px] text-rose-700 dark:text-rose-300">
                {tx({ vi: 'Đốm nâu/đen', en: 'Necrosis', zh: '褐黑斑' })}:{' '}
                {Math.round(diagnosis.evidence_pack.visualAnalysis.metrics.necrosisRatio * 100)}%
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-charcoal-900 border border-slate-200 dark:border-slate-700 text-[10px] text-slate-600 dark:text-slate-300">
                {tx({ vi: 'Mảng trắng', en: 'White coat', zh: '白斑/粉' })}:{' '}
                {Math.round(diagnosis.evidence_pack.visualAnalysis.metrics.whitePatchRatio * 100)}%
              </span>
            </div>
          )}
        </div>
      )}

      {/* Root Cause & Visual Signs */}
      <div className="space-y-2">
        {matchedDiseaseProfile && (
          <Link
            to={`/bac-si-cay-trong/${matchedDiseaseProfile.slug}`}
            className="flex items-center gap-3 p-2.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 hover:border-herbal-500 transition group"
          >
            <img
              src={matchedDiseaseProfile.imageUrl}
              alt={isEn ? matchedDiseaseProfile.imageAltEn : matchedDiseaseProfile.imageAltVi}
              className="w-16 h-12 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold text-forest-950 dark:text-cream-50 group-hover:text-herbal-700 dark:group-hover:text-emerald-400 truncate">
                {tx({ vi: "Xem ảnh đối chiếu & hồ sơ bệnh chi tiết", en: "Compare visual reference & full guide", zh: "对比视觉参考与完整指南" })}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                /bac-si-cay-trong/{matchedDiseaseProfile.slug}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-herbal-600 dark:text-emerald-400 shrink-0" />
          </Link>
        )}

        <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
          <strong className="text-forest-950 dark:text-cream-50">
            {tx({ vi: "Nguyên nhân gốc rễ: ", en: "Root Cause: ", zh: "根本原因：" })}
          </strong>
          {diagnosis.primary_cause}
        </p>

        {diagnosis.symptoms_identified.length > 0 && (
          <ul className="space-y-1 pl-1">
            {diagnosis.symptoms_identified.map((sign, i) => (
              <li
                key={i}
                className="text-[11px] text-slate-700 dark:text-slate-300 flex items-start gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-herbal-500 mt-1.5 shrink-0" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Differential Diagnoses */}
      {diagnosis.differential_diagnoses && diagnosis.differential_diagnoses.length > 0 && (
        <div className="p-3 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-2">
          <p className="font-bold text-forest-900 dark:text-cream-100 text-[11px]">
            {tx({ vi: "Chẩn Đoán Phân Biệt (Các khả năng dễ nhầm lẫn):", en: "Differential Possibilities (Rule Out Similar Issues):", zh: "差异可能性（排除相似问题）：" })}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {diagnosis.differential_diagnoses.map((diff, i) => (
              <div
                key={i}
                className="p-2.5 rounded-xl bg-white dark:bg-charcoal-900 border border-slate-200 dark:border-slate-700 space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-forest-950 dark:text-cream-50 text-[11px]">
                    {diff.diseaseName}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-charcoal-800 text-slate-700 dark:text-slate-300 text-[10px] font-mono font-bold">
                    ~{diff.likelihood}%
                  </span>
                </div>
                <p className="text-[10px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {diff.distinguishTip}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* H15 Organic Treatment Protocol */}
      <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-2.5">
        <p className="font-bold text-forest-950 dark:text-emerald-300 text-xs flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>
            {tx({ vi: "Phác Đồ Điều Trị Sinh Học Hữu Cơ (Chuẩn H15):", en: "Organic Treatment Protocol (100% H15 Compliant):", zh: "有机治疗方案（100% 符合 H15 标准）：" })}
          </span>
        </p>
        <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
          {diagnosis.organic_prescription.map((step, idx) => (
            <li
              key={idx}
              className="marker:text-emerald-700 dark:marker:text-emerald-400 marker:font-bold"
            >
              {step}
            </li>
          ))}
        </ol>

        {/* Direct Links to Dosage Calculator */}
        {linkedRecipes.length > 0 && (
          <div className="pt-2 border-t border-emerald-200/70 dark:border-emerald-800/60 flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
              <Beaker className="w-3.5 h-3.5" />
              {tx({ vi: "Tính liều pha cho bình xịt:", en: "Calculate Exact Dosage:", zh: "计算准确剂量：" })}
            </span>
            {linkedRecipes.map((rec) => (
              <button
                key={rec.id}
                type="button"
                onClick={() => onOpenRecipeCalculator(rec.id)}
                className="px-2.5 py-1 rounded-xl bg-white dark:bg-charcoal-900 hover:bg-emerald-600 hover:text-white text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 text-[10px] font-semibold transition"
              >
                {isEn ? rec.nameEn : rec.nameVi} →
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 14-Day Recovery Timeline */}
      {diagnosis.recovery_timeline && diagnosis.recovery_timeline.length > 0 && (
        <div className="space-y-1.5">
          <p className="font-bold text-forest-900 dark:text-cream-100 text-[11px] flex items-center gap-1.5">
            <CalendarClock className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
            <span>{tx({ vi: "Lộ Trình Theo Dõi Hồi Phục 14 Ngày:", en: "14-Day Recovery Milestones:", zh: "14天康复里程碑：" })}</span>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {diagnosis.recovery_timeline.map((m, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-cream-100/80 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700"
              >
                <span className="text-[10px] font-bold text-herbal-700 dark:text-emerald-400 uppercase">
                  {m.day}
                </span>
                <p className="text-[11px] text-slate-700 dark:text-slate-200 mt-0.5 leading-snug">
                  {m.action}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Clarifying Questions & Safety Note */}
      {((diagnosis.clarifying_questions && diagnosis.clarifying_questions.length > 0) ||
        diagnosis.safety_note) && (
        <div className="p-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/50 space-y-1.5 text-[11px]">
          {diagnosis.clarifying_questions && diagnosis.clarifying_questions.length > 0 && (
            <div>
              <p className="font-bold text-amber-900 dark:text-amber-300">
                {tx({ vi: "Câu hỏi tự kiểm chứng tại chậu:", en: "Verify at the pot:", zh: "在盆栽处验证：" })}
              </p>
              <ul className="list-disc list-inside text-amber-900/90 dark:text-amber-200/90 space-y-0.5">
                {diagnosis.clarifying_questions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>
          )}
          {diagnosis.safety_note && (
            <p className="text-amber-950 dark:text-amber-200">
              <strong>{tx({ vi: "An toàn & Cách ly thu hoạch: ", en: "Safety & Harvest Note: ", zh: "安全与采收须知：" })}</strong>
              {diagnosis.safety_note}
            </p>
          )}
          <p className="text-slate-700 dark:text-slate-300">
            <strong>{tx({ vi: "Phòng ngừa lâu dài: ", en: "Long-term Prevention: ", zh: "长期预防：" })}</strong>
            {diagnosis.prevention}
          </p>
        </div>
      )}

      {/* Related Encyclopedia Species */}
      {relatedPlants.length > 0 && (
        <div className="p-3 rounded-2xl bg-forest-50/70 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-2">
          <p className="font-bold text-forest-900 dark:text-cream-100 text-[11px] flex items-center gap-1.5">
            <Sprout className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
            <span>
              {tx({ vi: "Hồ sơ kỹ thuật chăm sóc loài liên quan:", en: "Care Guides in Botanical Encyclopedia:", zh: "植物百科中的护理指南：" })}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            {relatedPlants.map((p) => (
              <Link
                key={p.id}
                to={getPlantDetailPath(p)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-700 hover:border-herbal-500 transition"
              >
                <img
                  src={p.image_url || '/logo.jpg'}
                  alt={p.common_name}
                  className="w-6 h-6 rounded-md object-cover"
                />
                <span className="text-[11px] font-semibold text-forest-900 dark:text-cream-100">
                  {isEn && p.common_name_en ? p.common_name_en : p.common_name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Follow-Up Q&A with Plant Doctor */}
      <div className="p-3.5 rounded-2xl bg-cream-100/90 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="font-bold text-forest-950 dark:text-cream-50 text-xs flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
            <span>{tx({ vi: "Hỏi Tiếp Bác Sĩ Cây Trồng", en: "Ask Follow-Up Questions", zh: "提出后续问题" })}</span>
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400">
            {tx({ vi: "Trợ lý sinh học H15", en: "H15 Organic Assistant", zh: "H15 有机助手" })}
          </span>
        </div>

        {/* Quick Question Chips */}
        <div className="flex flex-wrap gap-1.5">
          {quickQuestions.map((qq) => (
            <button
              key={qq}
              type="button"
              onClick={() => onAskFollowUp(qq)}
              disabled={isAskingFollowUp}
              className="px-2.5 py-1 rounded-full bg-white dark:bg-charcoal-900 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-forest-900 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-[10px] font-medium transition"
            >
              {qq}
            </button>
          ))}
        </div>

        {/* Conversation Thread */}
        {followUpMessages.length > 0 && (
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {followUpMessages.map((msg) => (
              <div
                key={msg.id}
                className={`p-2.5 rounded-xl text-[11px] leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-forest-900 text-white ml-6'
                    : 'bg-white dark:bg-charcoal-900 text-slate-800 dark:text-slate-200 border border-emerald-200 dark:border-emerald-800 mr-4'
                }`}
              >
                {msg.content}
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleFollowUpSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={followUpInput}
            onChange={(e) => setFollowUpInput(e.target.value)}
            placeholder={
              tx({ vi: "Hỏi thêm về chế phẩm thay thế, liều tưới hoặc độ an toàn...", en: "Ask about alternatives, watering, or fruit safety...", zh: "询问替代方案、浇水或果实安全性..." })
            }
            className="flex-1 px-3 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-slate-200 dark:border-slate-700 text-xs text-forest-950 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-herbal-500"
          />
          <button
            type="submit"
            disabled={!followUpInput.trim() || isAskingFollowUp}
            className="px-3 py-1.5 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white font-semibold text-xs flex items-center gap-1 disabled:opacity-40"
          >
            {isAskingFollowUp ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
          </button>
        </form>
      </div>

      {/* Save to My Garden Diary Picker */}
      {showDiaryPicker && (
        <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
          {gardenPlants.length > 0 ? (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <select
                value={selectedGardenPlantId}
                onChange={(e) => setSelectedGardenPlantId(e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-300 dark:border-emerald-700 text-xs text-forest-950 dark:text-cream-100"
              >
                {gardenPlants.map((gp) => (
                  <option key={gp.id} value={gp.id}>
                    {gp.custom_name} ({gp.pot_type})
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={isSavingToDiary || !selectedGardenPlantId}
                onClick={() => onSaveToGardenDiary(selectedGardenPlantId)}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                {isSavingToDiary ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Check className="w-3.5 h-3.5" />
                )}
                <span>{tx({ vi: "Lưu vào Nhật Ký", en: "Confirm Save to Diary", zh: "确认保存至日记" })}</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="text-slate-700 dark:text-slate-200">
                {tx({ vi: "Bạn chưa thêm chậu cây nào vào Vườn Số.", en: "You have no plants in My Garden yet.", zh: "你的我的花园中还没有植物。" })}
              </span>
              <Link
                to="/vuon-cua-toi"
                className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold"
              >
                {tx({ vi: "Mở Vườn Của Tôi →", en: "Open My Garden →", zh: "打开我的花园 →" })}
              </Link>
            </div>
          )}
        </div>
      )}

      {diarySavedMessage && (
        <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 text-[11px] font-semibold flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            {diarySavedMessage}
          </span>
          <Link to="/vuon-cua-toi" className="underline">
            {tx({ vi: "Xem Vườn →", en: "View Garden →", zh: "查看花园 →" })}
          </Link>
        </div>
      )}

      {/* Action Toolbar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 pt-2 border-t border-forest-100 dark:border-slate-800 print:hidden">
        <button
          type="button"
          onClick={onSaveToHistory}
          className={`py-2 px-2.5 rounded-xl font-semibold text-[11px] flex items-center justify-center gap-1.5 transition border ${
            isSavedToHistory
              ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
              : 'bg-forest-900 dark:bg-emerald-600 hover:opacity-95 text-white border-transparent'
          }`}
        >
          {isSavedToHistory ? (
            <>
              <BookmarkCheck className="w-3.5 h-3.5" />
              <span>{tx({ vi: "Đã lưu Sổ Khám", en: "Saved in Log", zh: "已保存至日志" })}</span>
            </>
          ) : (
            <>
              <BookmarkPlus className="w-3.5 h-3.5" />
              <span>{tx({ vi: "Lưu Sổ Khám", en: "Save to Log", zh: "保存至日志" })}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setShowDiaryPicker((v) => !v)}
          className="py-2 px-2.5 rounded-xl bg-herbal-50 dark:bg-emerald-950/40 hover:bg-herbal-100 dark:hover:bg-emerald-950/70 text-herbal-700 dark:text-emerald-300 border border-herbal-500/40 dark:border-emerald-700 font-semibold text-[11px] flex items-center justify-center gap-1.5 transition"
        >
          <Sprout className="w-3.5 h-3.5" />
          <span>{tx({ vi: "Ghi Nhật Ký Vườn", en: "Garden Diary", zh: "花园日记" })}</span>
        </button>

        <button
          type="button"
          onClick={onApplyToCommunityForm}
          className="py-2 px-2.5 rounded-xl bg-white dark:bg-charcoal-800 hover:bg-forest-50 dark:hover:bg-slate-800 text-forest-900 dark:text-cream-100 border border-slate-200 dark:border-slate-700 font-semibold text-[11px] flex items-center justify-center gap-1.5 transition"
        >
          <Check className="w-3.5 h-3.5 text-herbal-600" />
          <span>{tx({ vi: "Chèn vào mô tả", en: "Copy to Form", zh: "复制到表单" })}</span>
        </button>

        <button
          type="button"
          onClick={onCopyPrescription}
          className="py-2 px-2.5 rounded-xl bg-white dark:bg-charcoal-800 hover:bg-forest-50 dark:hover:bg-slate-800 text-forest-900 dark:text-cream-100 border border-slate-200 dark:border-slate-700 font-semibold text-[11px] flex items-center justify-center gap-1.5 transition"
        >
          {copiedPrescription ? (
            <>
              <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-600">{tx({ vi: "Đã sao chép", en: "Copied", zh: "已复制" })}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>{tx({ vi: "Chép phác đồ", en: "Copy Rx", zh: "复制处方" })}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onPrintPrescription}
          className="py-2 px-2.5 rounded-xl bg-white dark:bg-charcoal-800 hover:bg-forest-50 dark:hover:bg-slate-800 text-forest-900 dark:text-cream-100 border border-slate-200 dark:border-slate-700 font-semibold text-[11px] flex items-center justify-center gap-1.5 transition"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>{tx({ vi: "In phiếu khám", en: "Print Card", zh: "打印卡片" })}</span>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onShareDiagnosis}
            className="flex-1 py-2 px-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 hover:bg-amber-100 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 font-semibold text-[11px] flex items-center justify-center gap-1 transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Chia sẻ", en: "Share", zh: "分享" })}</span>
          </button>
          <button
            type="button"
            onClick={onResetScan}
            title={tx({ vi: "Khám ca mới", en: "New Scan", zh: "新扫描" })}
            className="p-2 rounded-xl bg-slate-100 dark:bg-charcoal-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
