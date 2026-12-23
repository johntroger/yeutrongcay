import React, { useMemo, useState } from 'react';
import {
  Award,
  Flag,
  MessageSquare,
  Search,
  Send,
  ShieldCheck,
  ThumbsUp,
  X as CloseIcon,
  ZoomIn,
  Zap,
} from 'lucide-react';
import type { ClinicQuestion } from '../../types/index.ts';
import { localizeClinicQuestion } from '../../i18n/clinicSwapTranslations.ts';
import { normalizeVietnamese } from '../../utils/searchUtils.ts';
import type { ClinicRegion } from './types.ts';
import { tx } from '../../utils/localeUtils.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';

interface CommunityClinicTabProps {
  questions: ClinicQuestion[];
  upvotedAnswerIds: string[];
  onUpvote: (questionId: string, answerId: string) => void;
  onVerifyAnswer: (questionId: string, answerId: string) => void;
  onReplySubmit: (questionId: string, content: string) => Promise<boolean>;
  onReportQuestion: (question: ClinicQuestion) => void;
  onBackToStudio: () => void;
  isEn: boolean;
}

export const CommunityClinicTab: React.FC<CommunityClinicTabProps> = ({
  questions,
  upvotedAnswerIds,
  onUpvote,
  onVerifyAnswer,
  onReplySubmit,
  onReportQuestion,
  onBackToStudio,
  isEn,
}) => {
  const { language, zhContentRev } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<'all' | ClinicRegion>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'verified' | 'needs_help'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'verified_first' | 'most_answers'>('newest');
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [isSendingReply, setIsSendingReply] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const localizedList = useMemo(
    () => questions.map((q) => localizeClinicQuestion(q, language)),
    [questions, language, zhContentRev]
  );

  const filteredQuestions = useMemo(() => {
    const qNorm = normalizeVietnamese(searchQuery);
    const list = localizedList.filter((q) => {
      if (regionFilter !== 'all' && q.region !== regionFilter) return false;
      const hasVerified = q.answers.some((a) => a.is_verified);
      if (statusFilter === 'verified' && !hasVerified) return false;
      if (statusFilter === 'needs_help' && q.answers.length > 0 && hasVerified) return false;
      if (qNorm) {
        const hay = normalizeVietnamese(
          `${q.title} ${q.description} ${q.plant_name_hint || ''} ${q.symptoms.join(' ')}`
        );
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });

    if (sortBy === 'verified_first') {
      return [...list].sort((a, b) => {
        const aVer = a.answers.some((x) => x.is_verified) ? 1 : 0;
        const bVer = b.answers.some((x) => x.is_verified) ? 1 : 0;
        return bVer - aVer;
      });
    }
    if (sortBy === 'most_answers') {
      return [...list].sort((a, b) => b.answers.length - a.answers.length);
    }
    return list;
  }, [localizedList, regionFilter, statusFilter, searchQuery, sortBy]);

  const handleSendReply = async (questionId: string) => {
    if (!replyText.trim() || isSendingReply) return;
    setIsSendingReply(true);
    try {
      const sent = await onReplySubmit(questionId, replyText.trim());
      if (!sent) return; // Giữ nội dung để người dùng gửi lại
      setReplyText('');
      setActiveReplyId(null);
    } finally {
      setIsSendingReply(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 sm:p-5 border border-forest-100 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-forest-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-sm font-bold text-forest-950 dark:text-cream-50">
            <MessageSquare className="w-4 h-4 text-herbal-600 dark:text-emerald-400" />
            <span>
              {isEn
                ? `Community Plant Cases (${filteredQuestions.length}/${localizedList.length})`
                : `Hội Quán Ca Bệnh Nhà Vườn (${filteredQuestions.length}/${localizedList.length})`}
            </span>
          </div>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-xs text-herbal-700 dark:text-emerald-400 hover:underline font-semibold text-left"
          >
            ← {tx({ vi: "Quay lại Phòng Khám AI", en: "Back to AI Clinic Studio", zh: "返回 AI 诊所工作室" })}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                tx({ vi: "Tìm tên cây, triệu chứng, từ khóa...", en: "Search plant name, symptom, keyword...", zh: "搜索植物名称、症状、关键词..." })
              }
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs text-forest-950 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-herbal-500"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value as 'all' | ClinicRegion)}
              className="w-full px-3 py-2 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs text-forest-950 dark:text-cream-100"
            >
              <option value="all">{tx({ vi: "Tất cả 3 miền", en: "All Regions", zh: "所有地区" })}</option>
              <option value="north">{tx({ vi: "Miền Bắc", en: "Northern Vietnam", zh: "越南北部" })}</option>
              <option value="central">{tx({ vi: "Miền Trung", en: "Central Vietnam", zh: "越南中部" })}</option>
              <option value="south">{tx({ vi: "Miền Nam", en: "Southern Vietnam", zh: "越南南部" })}</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | 'verified' | 'needs_help')
              }
              className="w-full px-3 py-2 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs text-forest-950 dark:text-cream-100"
            >
              <option value="all">{tx({ vi: "Mọi trạng thái", en: "All Status", zh: "所有状态" })}</option>
              <option value="verified">{tx({ vi: "Đã có cách chữa", en: "Verified Cure", zh: "已验证疗法" })}</option>
              <option value="needs_help">{tx({ vi: "Chưa xác nhận", en: "Needs Advice", zh: "需要建议" })}</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'newest' | 'verified_first' | 'most_answers')
              }
              className="w-full px-3 py-2 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs text-forest-950 dark:text-cream-100"
            >
              <option value="newest">{tx({ vi: "Mới nhất", en: "Newest", zh: "最新" })}</option>
              <option value="verified_first">{tx({ vi: "Ưu tiên đã chữa", en: "Verified first", zh: "优先已验证" })}</option>
              <option value="most_answers">{tx({ vi: "Nhiều góp ý nhất", en: "Most replies", zh: "最多回复" })}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-8 border border-forest-100 dark:border-slate-800 text-center space-y-2">
          <p className="text-sm font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: "Không tìm thấy ca bệnh nào khớp bộ lọc.", en: "No matching community cases found.", zh: "未找到符合条件的社区病例。" })}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setRegionFilter('all');
              setStatusFilter('all');
            }}
            className="text-xs font-semibold text-herbal-700 dark:text-emerald-400 hover:underline"
          >
            {tx({ vi: "Xóa bộ lọc", en: "Reset filters", zh: "重置筛选" })}
          </button>
        </div>
      ) : (
        filteredQuestions.map((q) => (
          <div
            key={q.id}
            className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-6 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4 hover:border-emerald-200 dark:hover:border-slate-700 transition"
          >
            {/* Question Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="font-bold text-xs text-forest-950 dark:text-cream-100">
                    {q.user_name}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {q.created_at}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 border border-forest-100 dark:border-slate-700">
                    {q.region === 'north'
                      ? tx({ vi: "Miền Bắc", en: "North", zh: "越南北部" })
                      : q.region === 'central'
                      ? tx({ vi: "Miền Trung", en: "Central", zh: "越南中部" })
                      : tx({ vi: "Miền Nam", en: "South", zh: "越南南部" })}
                  </span>
                  {q.answers.some((a) => a.is_verified) && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      {tx({ vi: "Đã có giải pháp hiệu quả", en: "Verified Solution", zh: "已验证的解决方案" })}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-serif font-bold text-forest-950 dark:text-cream-50 leading-snug">
                  {q.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onReportQuestion(q)}
                title={tx({ vi: "Báo cáo nội dung vi phạm", en: "Report inappropriate content", zh: "举报违规内容" })}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
              >
                <Flag className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              {q.description}
            </p>

            {q.symptoms.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {q.symptoms.map((s, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}

            {/* Case Photos with Zoom Lightbox */}
            {q.images && q.images.length > 0 && (
              <div className="flex gap-2.5 overflow-x-auto pt-1">
                {q.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setLightboxImage(img)}
                    className="relative group rounded-2xl overflow-hidden border border-forest-100 dark:border-slate-700 shrink-0"
                  >
                    <img
                      src={img}
                      alt={`${q.plant_name_hint || 'Plant'} ${i + 1}`}
                      className="w-24 h-24 object-cover group-hover:scale-105 transition"
                    />
                    <span className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/35 flex items-center justify-center transition">
                      <ZoomIn className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition" />
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* AI Instant Diagnosis */}
            {q.ai_instant_diagnosis && (
              <div className="p-4 rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 text-xs text-emerald-950 dark:text-emerald-200">
                <div className="flex items-center gap-1.5 font-bold text-emerald-900 dark:text-emerald-300 mb-1">
                  <Zap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    {tx({ vi: "Gợi ý chẩn đoán sơ bộ từ Bác Sĩ AI:", en: "Preliminary AI Diagnostic Recommendation:", zh: "AI 初步诊断建议：" })}
                  </span>
                </div>
                <p className="leading-relaxed text-emerald-900/90 dark:text-emerald-200/90 whitespace-pre-line">
                  {q.ai_instant_diagnosis}
                </p>
              </div>
            )}

            {/* Answers */}
            <div className="space-y-3 pt-3 border-t border-forest-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs font-bold text-forest-950 dark:text-cream-100">
                <span>
                  {isEn
                    ? `Practical Advice from Gardeners (${q.answers.length})`
                    : `Lời Khuyên Thực Tế Từ Nhà Vườn (${q.answers.length})`}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveReplyId(activeReplyId === q.id ? null : q.id)}
                  className="text-herbal-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  <span>{tx({ vi: "Tôi biết cách chữa", en: "I know how to cure this", zh: "我知道如何治疗" })}</span>
                </button>
              </div>

              {q.answers.map((ans) => {
                const alreadyUpvoted = upvotedAnswerIds.includes(ans.id);
                return (
                  <div
                    key={ans.id}
                    className={`p-3.5 rounded-2xl border text-xs space-y-2 transition ${
                      ans.is_verified
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 ring-1 ring-emerald-200 dark:ring-emerald-900'
                        : 'bg-cream-100/70 dark:bg-charcoal-800 border-forest-100 dark:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-forest-950 dark:text-cream-100">
                          {ans.author_name}
                        </span>
                        {ans.author_badge && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-forest-100 dark:bg-slate-700 text-forest-800 dark:text-slate-200">
                            {ans.author_badge}
                          </span>
                        )}
                        {ans.is_verified && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" />{' '}
                            {tx({ vi: "Đã kiểm chứng", en: "Verified", zh: "已验证" })}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-400">{ans.created_at}</span>
                    </div>

                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                      {ans.content}
                    </p>

                    <div className="flex items-center justify-between pt-1.5 border-t border-forest-100/70 dark:border-slate-700/70">
                      <button
                        type="button"
                        disabled={alreadyUpvoted}
                        onClick={() => onUpvote(q.id, ans.id)}
                        className={`flex items-center gap-1 text-[11px] font-semibold transition ${
                          alreadyUpvoted
                            ? 'text-emerald-700 dark:text-emerald-400 cursor-default'
                            : 'text-forest-700 dark:text-slate-300 hover:text-herbal-700 dark:hover:text-emerald-400'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>
                          {alreadyUpvoted
                            ? isEn
                              ? `Helpful (${ans.upvotes})`
                              : `Đã thích (${ans.upvotes})`
                            : isEn
                            ? `Helpful (${ans.upvotes})`
                            : `Hữu ích (${ans.upvotes})`}
                        </span>
                      </button>

                      {(q.is_mine || ans.is_verified) && (
                      <button
                        type="button"
                        disabled={!q.is_mine}
                        onClick={() => onVerifyAnswer(q.id, ans.id)}
                        className={`text-[11px] font-semibold flex items-center gap-1 transition ${
                          ans.is_verified
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-400 hover:text-forest-800 dark:hover:text-cream-100'
                        }`}
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>
                          {ans.is_verified
                            ? tx({ vi: "Giải pháp đã xác nhận", en: "Verified Remedy", zh: "已验证的秘方" })
                            : tx({ vi: "Xác nhận hiệu quả", en: "Verify Remedy", zh: "验证秘方" })}
                        </span>
                      </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {activeReplyId === q.id && (
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder={
                      tx({ vi: "Chia sẻ kinh nghiệm chữa trị thực tế của bạn...", en: "Share your practical organic recipe or remedy...", zh: "分享您的实用有机配方或疗法..." })
                    }
                    className="flex-1 px-3.5 py-2 bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-forest-950 dark:text-cream-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-herbal-500"
                  />
                  <button
                    type="button"
                    disabled={isSendingReply || !replyText.trim()}
                    onClick={() => handleSendReply(q.id)}
                    className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white font-semibold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 transition disabled:opacity-40"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{tx({ vi: "Gửi Lời Khuyên", en: "Post Advice", zh: "发布建议" })}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))
      )}

      {/* Image Lightbox Modal */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-charcoal-950/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label={tx({ vi: "Đóng ảnh", en: "Close preview", zh: "关闭预览" })}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
          <img
            src={lightboxImage}
            alt="Plant detail enlarged"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl border border-white/15"
          />
        </div>
      )}
    </div>
  );
};
