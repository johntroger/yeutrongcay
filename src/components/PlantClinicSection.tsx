import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import type { ClinicQuestion, GardenPlant, UserProfile } from '../types/index.ts';
import type {
  AffectedPart,
  ClinicCloudflareQuota,
  ClinicDiagnosisProvider,
  ClinicFollowUpMessage,
  ClinicHistoryRecord,
  ClinicRegion,
  ClinicScanMode,
  ExtendedDiagnosisResult,
  GrowingSpace,
  PlantDiseaseEntry,
  SunlightLevel,
  WateringHabit,
} from '../features/clinic/types.ts';
import { INITIAL_CLINIC_QUESTIONS } from '../data/clinicCases.ts';
import { SEED_PLANTS } from '../data/plants.ts';
import { PLANT_DISEASES } from '../data/plantDiseases.ts';
import { ORGANIC_RECIPES } from '../data/organicRecipes.ts';
import {
  addPlantDiaryEntry,
  getClinicQuestions,
  getGardenData,
  submitClinicAnswer,
  submitClinicQuestion,
  uploadPlantImage,
  upvoteClinicAnswer,
  verifyClinicAnswer,
} from '../services/apiService.ts';
import {
  askFollowUpPlantDoctor,
  diagnoseWithUserAI,
  fetchCloudflareClinicQuota,
  getUserAIConfig,
  UserAIConfig,
} from '../services/userAIService.ts';
import {
  CLINIC_SYMPTOMS,
  findRelatedEncyclopediaPlants,
  runRuleBasedDiagnosis,
} from '../engines/clinic/diagnosticEngine.ts';
import {
  deleteClinicRecord,
  formatPrescriptionMarkdown,
  getClinicHistory,
  getUpvotedAnswerIds,
  markAnswerUpvoted,
  saveClinicRecord,
  toggleRecordMilestone,
  updateRecordStatus,
} from '../services/clinicHistoryService.ts';
import {
  CLINIC_TAB_PATHS,
  ClinicHeader,
  type ClinicTabId,
} from '../features/clinic/ClinicHeader.tsx';
import {
  DiagnosticIntakeForm,
  type UploadedClinicPhoto,
} from '../features/clinic/DiagnosticIntakeForm.tsx';
import {
  DiagnosisReportCard,
  type QuickDemoPreset,
} from '../features/clinic/DiagnosisReportCard.tsx';
import { DiseaseEncyclopediaTab } from '../features/clinic/DiseaseEncyclopediaTab.tsx';
import { ClinicHistoryTab } from '../features/clinic/ClinicHistoryTab.tsx';
import { CommunityClinicTab } from '../features/clinic/CommunityClinicTab.tsx';
import { AIKeyModal } from './AIKeyModal.tsx';
import { ReportModal } from './ReportModal.tsx';
import { ShareModal } from './ShareModal.tsx';
import { checkCommunityModeration } from '../utils/moderation.ts';
import { applyWatermarkAndStripExif, stripExifCleanWebp } from '../utils/watermark.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx } from '../utils/localeUtils.ts';

interface PlantClinicSectionProps {
  currentUser?: UserProfile | null;
  activeTabOverride?: ClinicTabId;
}

export const PlantClinicSection: React.FC<PlantClinicSectionProps> = ({
  currentUser,
  activeTabOverride = 'studio',
}) => {
  const { isEn } = useLanguage();
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);

  // Navigation & Core State synced with dedicated URL routes
  const activeTab = activeTabOverride;
  const setActiveTab = (tab: ClinicTabId) => {
    navigate(CLINIC_TAB_PATHS[tab]);
  };
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>(ORGANIC_RECIPES[0].id);
  const [calculatorOpenTrigger, setCalculatorOpenTrigger] = useState<number>(0);

  // Diagnostic Intake Form State
  const [region, setRegion] = useState<ClinicRegion>('south');
  const [plantHint, setPlantHint] = useState('');
  const [affectedParts, setAffectedParts] = useState<AffectedPart[]>([]);
  const [selectedSymptomIds, setSelectedSymptomIds] = useState<string[]>([]);
  const [wateringHabit, setWateringHabit] = useState<WateringHabit>('unknown');
  const [sunlightLevel, setSunlightLevel] = useState<SunlightLevel>('unknown');
  const [growingSpace, setGrowingSpace] = useState<GrowingSpace>('unknown');
  const [description, setDescription] = useState('');
  const [draftSaved, setDraftSaved] = useState(false);

  // Multi-photo state (max 3)
  const [photos, setPhotos] = useState<UploadedClinicPhoto[]>([]);
  const photosRef = useRef<UploadedClinicPhoto[]>([]);
  photosRef.current = photos;
  const [uploadError, setUploadError] = useState<string | null>(null);

  // AI & Diagnostic Result State
  const [userAIConfig, setUserAIConfig] = useState<UserAIConfig>(() => getUserAIConfig());
  const [scanMode, setScanMode] = useState<ClinicScanMode>(() => {
    const cfg = getUserAIConfig();
    return cfg.provider !== 'offline' && Boolean(cfg.apiKey) ? 'byok' : 'standard';
  });
  const [cloudflareQuota, setCloudflareQuota] = useState<ClinicCloudflareQuota | null>(null);
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [visionDiagnosis, setVisionDiagnosis] = useState<ExtendedDiagnosisResult | null>(null);
  const [diagnosedByProvider, setDiagnosedByProvider] =
    useState<ClinicDiagnosisProvider | null>(null);
  const [providerFallbackError, setProviderFallbackError] = useState<string | null>(null);
  const [copiedPrescription, setCopiedPrescription] = useState(false);

  // Follow-up Q&A & Integrations
  const [followUpMessages, setFollowUpMessages] = useState<ClinicFollowUpMessage[]>([]);
  const [isAskingFollowUp, setIsAskingFollowUp] = useState(false);
  const [gardenPlants, setGardenPlants] = useState<GardenPlant[]>([]);
  const [isSavingToDiary, setIsSavingToDiary] = useState(false);
  const [diarySavedMessage, setDiarySavedMessage] = useState<string | null>(null);

  // Health Log History
  const [historyRecords, setHistoryRecords] = useState<ClinicHistoryRecord[]>(() =>
    getClinicHistory()
  );
  const [isSavedToHistory, setIsSavedToHistory] = useState(false);

  // Community Cases
  const [questions, setQuestions] = useState<ClinicQuestion[]>(INITIAL_CLINIC_QUESTIONS);
  const [upvotedAnswerIds, setUpvotedAnswerIds] = useState<string[]>(() => getUpvotedAnswerIds());
  const [isSubmittingCommunity, setIsSubmittingCommunity] = useState(false);

  // Modals
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [reportTarget, setReportTarget] = useState<{ id: string; title: string } | null>(null);
  const [moderationAlert, setModerationAlert] = useState<{
    title: string;
    reason: string;
    suggestion: string;
  } | null>(null);

  // Load initial clinic questions, draft & user's garden plants
  useEffect(() => {
    getClinicQuestions().then(({ questions: liveQ }) => {
      if (liveQ && liveQ.length > 0) {
        setQuestions(liveQ);
      }
    });

    const savedHint = localStorage.getItem('ytc_clinic_hint');
    const savedDesc = localStorage.getItem('ytc_clinic_desc');
    if (savedHint) setPlantHint(savedHint);
    if (savedDesc) setDescription(savedDesc);
  }, []);

  useEffect(() => {
    const uid = currentUser?.id || 'usr-local-me';
    getGardenData(uid)
      .then(({ plants }) => {
        if (plants && plants.length > 0) {
          setGardenPlants(plants);
        }
      })
      .catch(() => {
        // Silent offline fallback
      });

    fetchCloudflareClinicQuota(currentUser?.id)
      .then((q) => setCloudflareQuota(q))
      .catch(() => {
        // Silent offline fallback
      });
  }, [currentUser?.id]);

  // Revoke object URLs on unmount
  useEffect(() => {
    return () => {
      photosRef.current.forEach((p) => {
        if (p.previewUrl.startsWith('blob:')) {
          URL.revokeObjectURL(p.previewUrl);
        }
      });
    };
  }, []);

  const selectedSymptomLabels = useMemo(() => {
    return selectedSymptomIds
      .map((id) => {
        const found = CLINIC_SYMPTOMS.find((s) => s.id === id);
        return found ? (isEn ? found.labelEn : found.labelVi) : '';
      })
      .filter(Boolean);
  }, [selectedSymptomIds, isEn]);

  const relatedEncyclopediaPlants = useMemo(() => {
    return findRelatedEncyclopediaPlants(plantHint, SEED_PLANTS, 3);
  }, [plantHint]);

  const handlePlantHintChange = (val: string) => {
    setPlantHint(val);
    localStorage.setItem('ytc_clinic_hint', val);
  };

  const handleDescChange = (val: string) => {
    setDescription(val);
    localStorage.setItem('ytc_clinic_desc', val);
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2000);
  };

  const handleToggleAffectedPart = (part: AffectedPart) => {
    setAffectedParts((prev) =>
      prev.includes(part) ? prev.filter((item) => item !== part) : [...prev, part]
    );
  };

  const handleToggleSymptomId = (id: string) => {
    setSelectedSymptomIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddPhotos = async (incomingFiles: File[]) => {
    setUploadError(null);
    const availableSlots = 3 - photosRef.current.length;
    if (availableSlots <= 0) {
      setUploadError(tx({ vi: "Tối đa 3 ảnh cho mỗi lần khám.", en: "Maximum 3 photos per scan.", zh: "每次扫描最多 3 张照片。" }));
      return;
    }

    const toProcess = incomingFiles.slice(0, availableSlots);
    for (const rawFile of toProcess) {
      if (rawFile.size > 5 * 1024 * 1024) {
        setUploadError(
          isEn
            ? `Skipped ${rawFile.name}: exceeds 5MB limit.`
            : `Đã bỏ qua ${rawFile.name}: dung lượng vượt quá 5MB.`
        );
        continue;
      }

      try {
        const [watermarkedFile, cleanFile] = await Promise.all([
          applyWatermarkAndStripExif(rawFile, {
            authorName: currentUser?.name || (tx({ vi: "Chủ Vườn Phố", en: "Urban Gardener", zh: "都市园丁" })),
            brandText: 'yeutrongcay.com',
          }),
          stripExifCleanWebp(rawFile, 1280, 0.86).catch(() => undefined),
        ]);

        const photoId = `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const previewUrl = URL.createObjectURL(watermarkedFile);

        setPhotos((prev) => [
          ...prev,
          {
            id: photoId,
            previewUrl,
            file: watermarkedFile,
            cleanFile,
            isUploading: true,
          },
        ]);

        // Upload to server in background; never block BYOK Vision AI if offline
        uploadPlantImage(watermarkedFile)
          .then((res) => {
            setPhotos((prev) =>
              prev.map((item) =>
                item.id === photoId
                  ? res.success && res.url
                    ? { ...item, serverUrl: res.url, isUploading: false, uploadFailed: false }
                    : { ...item, isUploading: false, uploadFailed: true }
                  : item
              )
            );
          })
          .catch(() => {
            setPhotos((prev) =>
              prev.map((item) =>
                item.id === photoId ? { ...item, isUploading: false, uploadFailed: true } : item
              )
            );
          });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : '';
        setUploadError(
          msg || (tx({ vi: "Không thể xử lý tệp hình ảnh này.", en: "Unable to process image file.", zh: "无法处理图像文件。" }))
        );
      }
    }
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target && target.previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((p) => p.id !== id);
    });
  };

  const runDiagnosisWithOverrides = async (overrides?: {
    plantName?: string;
    region?: ClinicRegion;
    affectedParts?: AffectedPart[];
    symptomIds?: string[];
    description?: string;
  }) => {
    const currentConfig = getUserAIConfig();
    setUserAIConfig(currentConfig);
    setIsScanning(true);
    setProviderFallbackError(null);
    setFollowUpMessages([]);
    setIsSavedToHistory(false);
    setDiarySavedMessage(null);

    const activeSymptomIds = overrides?.symptomIds ?? selectedSymptomIds;
    const activeLabels = activeSymptomIds
      .map((id) => {
        const found = CLINIC_SYMPTOMS.find((s) => s.id === id);
        return found ? (isEn ? found.labelEn : found.labelVi) : '';
      })
      .filter(Boolean);

    try {
      const res = await diagnoseWithUserAI({
        plantName: overrides?.plantName ?? plantHint,
        region: overrides?.region ?? region,
        affectedParts: overrides?.affectedParts ?? affectedParts,
        symptomIds: activeSymptomIds,
        symptoms: activeLabels,
        description: overrides?.description ?? description,
        wateringHabit,
        sunlightLevel,
        growingSpace,
        files: photosRef.current.map((p) => p.cleanFile || p.file),
        lang: tx({ vi: "vi", en: "en", zh: "zh" }),
        scanMode,
        userId: currentUser?.id,
      });

      if (res.quota) {
        setCloudflareQuota(res.quota);
      }

      if (res.success && res.diagnosis) {
        setVisionDiagnosis(res.diagnosis);
        setDiagnosedByProvider(res.usedProvider);
        if (res.providerError) {
          setProviderFallbackError(res.providerError);
        }
      }
    } catch (err: unknown) {
      console.warn('Diagnosis error:', err);
      const fallback = runRuleBasedDiagnosis({
        plantName: overrides?.plantName ?? plantHint,
        region: overrides?.region ?? region,
        affectedParts: overrides?.affectedParts ?? affectedParts,
        symptomIds: activeSymptomIds,
        customSymptoms: activeLabels,
        description: overrides?.description ?? description,
        wateringHabit,
        sunlightLevel,
        growingSpace,
        lang: tx({ vi: "vi", en: "en", zh: "zh" }),
      });
      setVisionDiagnosis(fallback);
      setDiagnosedByProvider('builtin_engine');
    } finally {
      setIsScanning(false);
    }
  };

  const handleApplyPreset = (preset: QuickDemoPreset) => {
    const desc = isEn ? preset.descriptionEn : preset.descriptionVi;
    setPlantHint(preset.plantName);
    setRegion(preset.region);
    setAffectedParts(preset.affectedParts);
    setSelectedSymptomIds(preset.symptomIds);
    setDescription(desc);
    localStorage.setItem('ytc_clinic_hint', preset.plantName);
    localStorage.setItem('ytc_clinic_desc', desc);
    runDiagnosisWithOverrides({
      plantName: preset.plantName,
      region: preset.region,
      affectedParts: preset.affectedParts,
      symptomIds: preset.symptomIds,
      description: desc,
    });
  };

  const handleSaveToHistory = () => {
    if (!visionDiagnosis) return;
    const firstMatch = relatedEncyclopediaPlants[0];
    const newRecord: ClinicHistoryRecord = {
      id: `rec-${Date.now()}`,
      createdAt: new Date().toISOString(),
      plantName: plantHint || (tx({ vi: "Cây ban công", en: "Balcony Plant", zh: "阳台植物" })),
      matchedPlantSlug: firstMatch?.slug,
      matchedPlantCategory: firstMatch?.category,
      region,
      affectedParts,
      symptoms: selectedSymptomLabels,
      description,
      imageUrls: photos.map((p) => p.serverUrl || '').filter(Boolean),
      provider: diagnosedByProvider || 'builtin_engine',
      diagnosis: visionDiagnosis,
      completedMilestones: [],
      status: 'treating',
    };
    const updated = saveClinicRecord(newRecord);
    setHistoryRecords(updated);
    setIsSavedToHistory(true);
  };

  const handleSaveToGardenDiary = async (gardenPlantId: string) => {
    if (!visionDiagnosis) return;
    setIsSavingToDiary(true);
    setDiarySavedMessage(null);
    try {
      const today = new Date().toISOString().split('T')[0];
      const serverImg = photos.find((p) => p.serverUrl)?.serverUrl || '/logo.jpg';
      const noteText = `[Bác Sĩ Cây: ${visionDiagnosis.disease_name} (${visionDiagnosis.confidence}%)] ${visionDiagnosis.organic_prescription.slice(0, 2).join(' • ')}`;

      const res = await addPlantDiaryEntry({
        garden_plant_id: gardenPlantId,
        user_id: currentUser?.id || 'usr-local-me',
        entry_date: today,
        stage: tx({ vi: "Khám Bác Sĩ Cây", en: "Plant Clinic Checkup", zh: "植物医生检查" }),
        note: noteText,
        image_url: serverImg,
      });

      if (res.data) {
        try {
          const existingRaw = localStorage.getItem('ytc_garden_diaries');
          const existing = existingRaw ? JSON.parse(existingRaw) : [];
          if (Array.isArray(existing)) {
            localStorage.setItem('ytc_garden_diaries', JSON.stringify([res.data, ...existing]));
          }
        } catch {
          // Ignore localStorage quota
        }
      }

      setDiarySavedMessage(
        tx({ vi: "Đã ghi phác đồ vào Nhật Ký Vườn Số!", en: "Saved treatment plan to your Garden Diary!", zh: "已将治疗方案保存至数字花园日记！" })
      );
    } finally {
      setIsSavingToDiary(false);
    }
  };

  const handleApplyToCommunityForm = () => {
    if (!visionDiagnosis) return;
    const bulletRx = visionDiagnosis.organic_prescription
      .map((rx, idx) => `${idx + 1}. ${rx}`)
      .join('\n');
    const addition = isEn
      ? `\n\n[Plant Doctor Assessment: ${visionDiagnosis.disease_name} (${visionDiagnosis.confidence}%)]\nCause: ${visionDiagnosis.primary_cause}\nOrganic Protocol:\n${bulletRx}`
      : `\n\n[Bác Sĩ Cây Chẩn Đoán: ${visionDiagnosis.disease_name} (${visionDiagnosis.confidence}%)]\nNguyên nhân: ${visionDiagnosis.primary_cause}\nPhác đồ hữu cơ gợi ý:\n${bulletRx}`;
    const newDesc = description ? `${description.trim()}${addition}` : addition.trim();
    handleDescChange(newDesc);
  };

  const handleCopyPrescription = () => {
    if (!visionDiagnosis) return;
    const text = formatPrescriptionMarkdown(
      {
        plantName: plantHint || (tx({ vi: "Cây ban công", en: "Balcony Plant", zh: "阳台植物" })),
        region,
        diagnosis: visionDiagnosis,
        createdAt: new Date().toLocaleDateString(tx({ vi: "vi-VN", en: "en-US", zh: "zh-CN" })),
      },
      tx({ vi: "vi", en: "en", zh: "zh" })
    );
    navigator.clipboard.writeText(text);
    setCopiedPrescription(true);
    setTimeout(() => setCopiedPrescription(false), 2500);
  };

  const handleAskFollowUp = async (questionText: string) => {
    if (!visionDiagnosis) return;
    const userMsg: ClinicFollowUpMessage = {
      id: `q-${Date.now()}`,
      role: 'user',
      content: questionText,
      createdAt: new Date().toISOString(),
    };
    const updatedThread = [...followUpMessages, userMsg];
    setFollowUpMessages(updatedThread);
    setIsAskingFollowUp(true);

    try {
      const reply = await askFollowUpPlantDoctor({
        question: questionText,
        diagnosis: visionDiagnosis,
        history: updatedThread,
        plantName: plantHint,
        region,
        lang: tx({ vi: "vi", en: "en", zh: "zh" }),
      });
      const botMsg: ClinicFollowUpMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: reply.answer,
        createdAt: new Date().toISOString(),
      };
      setFollowUpMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsAskingFollowUp(false);
    }
  };

  const handleResetScan = () => {
    setVisionDiagnosis(null);
    setDiagnosedByProvider(null);
    setProviderFallbackError(null);
    setFollowUpMessages([]);
    setIsSavedToHistory(false);
    setDiarySavedMessage(null);
    photos.forEach((p) => {
      if (p.previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(p.previewUrl);
      }
    });
    setPhotos([]);
  };

  const handleSubmitToCommunity = async () => {
    if (!description.trim()) return;

    const combinedInput = `${plantHint} ${description}`;
    const modCheck = checkCommunityModeration(combinedInput);
    if (modCheck.isBlocked) {
      setModerationAlert({
        title: tx({ vi: "Cảnh Báo Sách Đỏ & An Toàn Sinh Học (H6, H15)", en: "Conservation & Biosecurity Alert", zh: "保护与生物安全预警 (H6, H15)" }),
        reason:
          modCheck.reason ||
          (tx({ vi: "Nội dung nằm trong danh mục cấm/xâm hại nguy hiểm.", en: "Content flagged under biosecurity restrictions.", zh: "内容违反生物安全限制。" })),
        suggestion:
          modCheck.suggestion ||
          (tx({ vi: "Vui lòng kiểm tra lại thông tin.", en: "Please review your input.", zh: "请检查你的输入。" })),
      });
      return;
    }

    setIsSubmittingCommunity(true);
    const regionText = isEn
      ? region === 'north'
        ? 'Northern'
        : region === 'central'
        ? 'Central'
        : 'Southern'
      : region === 'north'
      ? 'Miền Bắc'
      : region === 'central'
      ? 'Miền Trung'
      : 'Miền Nam';

    const symptomsText =
      selectedSymptomLabels.join(', ') ||
      (tx({ vi: "Dấu hiệu suy yếu chung", en: "General health decline", zh: "整体健康状况下降" }));
    const questionImages = photos.map((p) => p.serverUrl || '').filter(Boolean);
    const instantDiagnosisText = visionDiagnosis
      ? `${visionDiagnosis.disease_name} (${visionDiagnosis.confidence}%): ${visionDiagnosis.primary_cause}. ${tx({ vi: "Phác đồ", en: "Protocol", zh: "方案" })}: ${visionDiagnosis.organic_prescription.join('; ')}`
      : undefined;

    try {
      const savedQ = await submitClinicQuestion({
        plant_name_hint: plantHint || (tx({ vi: "Chưa rõ loài", en: "Unknown species", zh: "未知物种" })),
        description,
        region,
        symptoms: selectedSymptomLabels,
        user_id: currentUser?.id,
        user_name: currentUser?.name || (tx({ vi: "Bạn (Chủ Vườn)", en: "You (Gardener)", zh: "你 (园丁)" })),
        images: questionImages,
        ai_instant_diagnosis: instantDiagnosisText,
      });

      if (savedQ) {
        if (instantDiagnosisText && !savedQ.ai_instant_diagnosis) {
          savedQ.ai_instant_diagnosis = instantDiagnosisText;
        }
        setQuestions((prev) => [savedQ, ...prev]);
      } else {
        const fallbackQ: ClinicQuestion = {
          id: `case-${Date.now()}`,
          user_id: currentUser?.id || 'usr-current',
          user_name: currentUser?.name || (tx({ vi: "Bạn (Chủ Vườn)", en: "You (Gardener)", zh: "你 (园丁)" })),
          title: isEn
            ? `Plant (${plantHint || 'Potted plant'}) condition: ${symptomsText}`
            : `Cây ${plantHint || 'cảnh'} gặp tình trạng: ${symptomsText}`,
          description,
          plant_name_hint: plantHint || (tx({ vi: "Chưa rõ loài", en: "Unknown species", zh: "未知物种" })),
          region,
          symptoms: selectedSymptomLabels,
          images: questionImages,
          ai_instant_diagnosis:
            instantDiagnosisText ||
            (isEn
              ? `Preliminary AI Analysis (${regionText}): Exhibits ${symptomsText}. Check root drainage and apply organic Neem or Trichoderma protocol.`
              : `Phân tích AI tức thì (${regionText}): Cây có dấu hiệu ${symptomsText}. Kiểm tra độ thoát nước đáy chậu và áp dụng phác đồ hữu cơ chuẩn H15.`),
          answers: [],
          status: 'visible',
          created_at: tx({ vi: "Vừa xong", en: "Just now", zh: "刚刚" }),
        };
        setQuestions((prev) => [fallbackQ, ...prev]);
      }

      setActiveTab('community');
      handleResetScan();
      setDescription('');
      setPlantHint('');
      setAffectedParts([]);
      setSelectedSymptomIds([]);
      localStorage.removeItem('ytc_clinic_desc');
      localStorage.removeItem('ytc_clinic_hint');
    } catch (err) {
      console.warn('Submit clinic question error:', err);
    } finally {
      setIsSubmittingCommunity(false);
    }
  };

  const handleUpvoteAnswer = async (questionId: string, answerId: string) => {
    if (upvotedAnswerIds.includes(answerId)) return;
    const nextUpvoted = markAnswerUpvoted(answerId);
    setUpvotedAnswerIds(nextUpvoted);

    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== questionId) return q;
        return {
          ...q,
          answers: q.answers.map((ans) =>
            ans.id === answerId ? { ...ans, upvotes: ans.upvotes + 1 } : ans
          ),
        };
      })
    );
    upvoteClinicAnswer(answerId);
  };

  const handleVerifyAnswer = async (questionId: string, answerId: string) => {
    let nextVerified = true;
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== questionId) return q;
        return {
          ...q,
          answers: q.answers.map((ans) => {
            if (ans.id !== answerId) return ans;
            nextVerified = !ans.is_verified;
            return { ...ans, is_verified: nextVerified };
          }),
        };
      })
    );
    verifyClinicAnswer({
      question_id: questionId,
      answer_id: answerId,
      user_id: currentUser?.id,
      is_verified: nextVerified,
    });
  };

  const handleReplySubmit = async (questionId: string, content: string) => {
    const modCheck = checkCommunityModeration(content);
    if (modCheck.isBlocked) {
      setModerationAlert({
        title: tx({ vi: "Cảnh Báo Kiểm Duyệt Nội Dung (H6, H15)", en: "Conservation & Biosecurity Alert", zh: "内容审核预警 (H6, H15)" }),
        reason: modCheck.reason || '',
        suggestion: modCheck.suggestion || '',
      });
      return;
    }

    const res = await submitClinicAnswer({
      question_id: questionId,
      content,
      user_id: currentUser?.id,
      author_name:
        currentUser?.name || (tx({ vi: "Bạn (Thành Viên)", en: "You (Community Member)", zh: "你 (社区成员)" })),
      author_badge:
        currentUser?.badge || (tx({ vi: "Cộng Đồng Chia Sẻ", en: "Community Sharing", zh: "社区分享" })),
    });

    if (res.success && res.data) {
      const newAnswer = {
        id: res.data.id,
        question_id: questionId,
        author_name:
          res.data.author_name ||
          currentUser?.name ||
          (tx({ vi: "Bạn (Thành Viên)", en: "You (Community Member)", zh: "你 (社区成员)" })),
        author_badge:
          res.data.author_badge ||
          currentUser?.badge ||
          (tx({ vi: "Cộng Đồng Chia Sẻ", en: "Community Sharing", zh: "社区分享" })),
        content: res.data.content,
        upvotes: Number(res.data.upvotes || 0),
        is_verified: false,
        created_at: tx({ vi: "Vừa xong", en: "Just now", zh: "刚刚" }),
      };

      setQuestions((prev) =>
        prev.map((q) =>
          q.id === questionId ? { ...q, answers: [...q.answers, newAnswer] } : q
        )
      );
    }
  };

  const handleOpenRecipeCalculator = (recipeId: string) => {
    setSelectedRecipeId(recipeId);
    setCalculatorOpenTrigger((c) => c + 1);
    setActiveTab('encyclopedia');
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleUseDiseaseInStudio = (disease: PlantDiseaseEntry) => {
    setPlantHint(disease.commonHosts[0] || '');
    setAffectedParts(disease.affectedParts);
    setSelectedSymptomIds(disease.symptomIds);
    const descText = isEn ? disease.visualSignsEn.join(' ') : disease.visualSignsVi.join(' ');
    handleDescChange(descText);
    setActiveTab('studio');
    runDiagnosisWithOverrides({
      plantName: disease.commonHosts[0] || '',
      affectedParts: disease.affectedParts,
      symptomIds: disease.symptomIds,
      description: descText,
    });
  };

  const handleReopenFromHistory = (rec: ClinicHistoryRecord) => {
    setPlantHint(rec.plantName);
    setRegion(rec.region);
    setAffectedParts(rec.affectedParts);
    setDescription(rec.description);
    setVisionDiagnosis(rec.diagnosis);
    setDiagnosedByProvider(rec.provider);
    setIsSavedToHistory(true);
    setActiveTab('studio');
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isByokActive = userAIConfig.provider !== 'offline' && Boolean(userAIConfig.apiKey);

  return (
    <section
      ref={sectionRef}
      id="clinic"
      className="py-6 sm:py-8 bg-cream-100 dark:bg-charcoal-950 transition-colors duration-200"
    >
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8">
        <ClinicHeader
          activeTab={activeTab}
          onTabChange={setActiveTab}
          userAIConfig={userAIConfig}
          onOpenKeyModal={() => setIsKeyModalOpen(true)}
          historyCount={historyRecords.length}
          communityCount={questions.length}
          diseaseCount={PLANT_DISEASES.length}
          isEn={isEn}
        />

        {/* Tab 1: AI Clinic Studio */}
        {activeTab === 'studio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-6 print:hidden">
              <DiagnosticIntakeForm
                region={region}
                onRegionChange={setRegion}
                plantHint={plantHint}
                onPlantHintChange={handlePlantHintChange}
                affectedParts={affectedParts}
                onToggleAffectedPart={handleToggleAffectedPart}
                selectedSymptomIds={selectedSymptomIds}
                onToggleSymptomId={handleToggleSymptomId}
                onClearSymptoms={() => setSelectedSymptomIds([])}
                wateringHabit={wateringHabit}
                onWateringChange={setWateringHabit}
                sunlightLevel={sunlightLevel}
                onSunlightChange={setSunlightLevel}
                growingSpace={growingSpace}
                onSpaceChange={setGrowingSpace}
                description={description}
                onDescriptionChange={handleDescChange}
                draftSaved={draftSaved}
                photos={photos}
                onAddPhotos={handleAddPhotos}
                onRemovePhoto={handleRemovePhoto}
                uploadError={uploadError}
                isScanning={isScanning}
                isSubmittingCommunity={isSubmittingCommunity}
                hasVisionKey={isByokActive}
                scanMode={scanMode}
                onScanModeChange={setScanMode}
                cloudflareQuota={cloudflareQuota}
                isAuthenticated={Boolean(currentUser?.id && currentUser.id !== 'usr-local-me')}
                onOpenKeyModal={() => setIsKeyModalOpen(true)}
                onRunDiagnosis={() => runDiagnosisWithOverrides()}
                onSubmitToCommunity={handleSubmitToCommunity}
                catalogPlants={SEED_PLANTS}
                gardenPlants={gardenPlants}
                isEn={isEn}
              />
            </div>

            <div className="lg:col-span-6">
              <DiagnosisReportCard
                diagnosis={visionDiagnosis}
                usedProvider={diagnosedByProvider}
                providerError={providerFallbackError}
                isScanning={isScanning}
                isSavedToHistory={isSavedToHistory}
                relatedPlants={relatedEncyclopediaPlants}
                gardenPlants={gardenPlants}
                followUpMessages={followUpMessages}
                isAskingFollowUp={isAskingFollowUp}
                isSavingToDiary={isSavingToDiary}
                diarySavedMessage={diarySavedMessage}
                isEn={isEn}
                onApplyPreset={handleApplyPreset}
                onOpenKeyModal={() => setIsKeyModalOpen(true)}
                onOpenRecipeCalculator={handleOpenRecipeCalculator}
                onSaveToHistory={handleSaveToHistory}
                onSaveToGardenDiary={handleSaveToGardenDiary}
                onApplyToCommunityForm={handleApplyToCommunityForm}
                onCopyPrescription={handleCopyPrescription}
                copiedPrescription={copiedPrescription}
                onShareDiagnosis={() => setIsShareModalOpen(true)}
                onPrintPrescription={() => window.print()}
                onResetScan={handleResetScan}
                onAskFollowUp={handleAskFollowUp}
              />
            </div>
          </div>
        )}

        {/* Tab 2: Encyclopedia & H15 Dosage Calculator */}
        {activeTab === 'encyclopedia' && (
          <DiseaseEncyclopediaTab
            selectedRecipeId={selectedRecipeId}
            onSelectRecipeId={setSelectedRecipeId}
            calculatorOpenTrigger={calculatorOpenTrigger}
            onUseDiseaseInStudio={handleUseDiseaseInStudio}
            isEn={isEn}
          />
        )}

        {/* Tab 3: Health Log History */}
        {activeTab === 'history' && (
          <ClinicHistoryTab
            records={historyRecords}
            onToggleMilestone={(recId, idx) => setHistoryRecords(toggleRecordMilestone(recId, idx))}
            onUpdateStatus={(recId, status) => setHistoryRecords(updateRecordStatus(recId, status))}
            onDeleteRecord={(recId) => setHistoryRecords(deleteClinicRecord(recId))}
            onReopenInStudio={handleReopenFromHistory}
            onGoToStudio={() => setActiveTab('studio')}
            isEn={isEn}
          />
        )}

        {/* Tab 4: Community Clinic Club */}
        {activeTab === 'community' && (
          <CommunityClinicTab
            questions={questions}
            upvotedAnswerIds={upvotedAnswerIds}
            onUpvote={handleUpvoteAnswer}
            onVerifyAnswer={handleVerifyAnswer}
            onReplySubmit={handleReplySubmit}
            onReportQuestion={(q) => setReportTarget({ id: q.id, title: q.title })}
            onBackToStudio={() => setActiveTab('studio')}
            isEn={isEn}
          />
        )}
      </div>

      {/* Report Modal */}
      {reportTarget && (
        <ReportModal
          isOpen={true}
          onClose={() => setReportTarget(null)}
          targetType="clinic_question"
          targetId={reportTarget.id}
          targetTitle={reportTarget.title}
        />
      )}

      {/* Biosecurity / H6 / H15 Moderation Alert */}
      {moderationAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-rose-200 dark:border-rose-800 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-rose-950 dark:text-rose-200 text-base">
                  {moderationAlert.title}
                </h3>
                <p className="text-xs text-rose-700 dark:text-rose-400">
                  {tx({ vi: "Hệ thống bảo vệ đa dạng sinh học & an toàn sinh học", en: "Community biosecurity compliance check", zh: "社区生物安全合规检查" })}
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/30 text-xs text-rose-900 dark:text-rose-200 space-y-1.5 border border-rose-100 dark:border-rose-800">
              <p>
                <strong>{tx({ vi: "Nguyên nhân:", en: "Reason:", zh: "原因:" })}</strong> {moderationAlert.reason}
              </p>
              <p>
                <strong>{tx({ vi: "Hướng xử lý:", en: "Guidance:", zh: "指导:" })}</strong>{' '}
                {moderationAlert.suggestion}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setModerationAlert(null)}
              className="w-full py-2.5 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white font-semibold text-xs hover:opacity-95 transition"
            >
              {tx({ vi: "Tôi Đã Hiểu & Sẽ Điều Chỉnh", en: "I Understand and Will Revise", zh: "我已了解并将修改" })}
            </button>
          </div>
        </div>
      )}

      {/* Share Diagnosis Modal */}
      {isShareModalOpen && visionDiagnosis && (
        <ShareModal
          isOpen={true}
          onClose={() => setIsShareModalOpen(false)}
          title={
            isEn
              ? `AI Plant Doctor Diagnosis: ${visionDiagnosis.disease_name}`
              : `Chẩn Đoán Bác Sĩ Cây: ${visionDiagnosis.disease_name}`
          }
          text={
            isEn
              ? `Cause: ${visionDiagnosis.primary_cause}. Organic prescription: ${visionDiagnosis.organic_prescription.slice(0, 2).join('; ')}`
              : `Nguyên nhân: ${visionDiagnosis.primary_cause}. Phác đồ: ${visionDiagnosis.organic_prescription.slice(0, 2).join('; ')}`
          }
          url="https://yeutrongcay.com/bac-si-cay-trong"
          imageUrl={photos[0]?.serverUrl || undefined}
          badge={tx({ vi: "Bác Sĩ Cây Trồng", en: "AI Plant Clinic", zh: "AI 植物医生" })}
        />
      )}

      {/* Personal AI Key Modal */}
      <AIKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        onConfigSaved={(newCfg) => {
          setUserAIConfig(newCfg);
          if (
            visionDiagnosis ||
            photos.length > 0 ||
            selectedSymptomIds.length > 0 ||
            description.trim().length > 0
          ) {
            runDiagnosisWithOverrides();
          }
        }}
      />
    </section>
  );
};
