import React, { useEffect, useId, useMemo, useState } from 'react';
import { BadgeCheck, Flag, Loader2, Send, ThumbsUp } from 'lucide-react';
import type { ClinicAnswer, ClinicQuestion, UserProfile } from '../../types/index.ts';
import type { ClinicRegion } from './types.ts';
import { localizeClinicQuestion } from '../../i18n/clinicSwapTranslations.ts';
import { getClinicQuestions, submitClinicAnswer, submitClinicQuestion, uploadPlantImage, upvoteClinicAnswer, verifyClinicAnswer } from '../../services/apiService.ts';
import { notifySaveError, saveErrorText } from '../../services/authFetch.ts';
import { getUpvotedAnswerIds, markAnswerUpvoted } from '../../services/clinicHistoryService.ts';
import { checkCommunityModeration } from '../../utils/moderation.ts';
import { normalizeVietnamese } from '../../utils/searchUtils.ts';
import { applyWatermarkAndStripExif } from '../../utils/watermark.ts';
import { ReportModal } from '../../components/ReportModal.tsx';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, L, MUTED, Segmented, formatDate } from '../calendar/shared.tsx';
import { INPUT, LABEL, ModalShell } from '../garden/careUi.tsx';
import { PhotoPicker } from './PhotoPicker.tsx';
import { REGION, SYMPTOM_BY_ID } from './symptomCatalog.ts';
import { BODY, HEADING } from './TreatmentPlan.tsx';
import { clearQuestionDraft, readQuestionDraft } from './questionDraft.ts';

/** Hai ca minh họa có sẵn trong cơ sở dữ liệu, không phải câu hỏi của người dùng */
const isSample = (id: string) => /^case-0\d$/.test(id);

const when = (raw: string): string => {
  const d = new Date(raw.replace(' ', 'T'));
  return Number.isNaN(d.getTime()) ? raw : formatDate(d, true);
};

const blockedText = (text: string): string | null => {
  const check = checkCommunityModeration(text);
  return check.isBlocked ? [check.reason, check.suggestion].filter(Boolean).join(' ') || tx({ vi: 'Nội dung chưa phù hợp để đăng.', en: 'This cannot be posted.', zh: '该内容无法发布。' }) : null;
};

export const CommunityClinicTab: React.FC<{ currentUser?: UserProfile | null }> = ({ currentUser }) => {
  const { language, zhContentRev } = useLanguage();
  const [questions, setQuestions] = useState<ClinicQuestion[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'open' | 'mine'>('all');
  const [upvoted, setUpvoted] = useState(getUpvotedAnswerIds);
  const [report, setReport] = useState<ClinicQuestion | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);

  useEffect(() => {
    getClinicQuestions().then(
      ({ questions: list, isLive }) => {
        setQuestions(list.filter((q) => !isSample(q.id)));
        setFailed(!isLive);
      },
      () => {
        setQuestions([]);
        setFailed(true);
      }
    );
  }, [currentUser?.id]);

  const shown = useMemo(() => {
    const words = normalizeVietnamese(query).split(/\s+/).filter(Boolean);
    return (questions ?? [])
      .map((q) => localizeClinicQuestion(q, language))
      .filter((q) => (filter === 'mine' ? q.is_mine : filter === 'open' ? !q.answers.some((a) => a.is_verified) : true))
      .filter((q) => {
        const text = normalizeVietnamese(`${q.title} ${q.description} ${q.plant_name_hint ?? ''} ${q.symptoms.join(' ')}`);
        return words.every((w) => text.includes(w));
      });
  }, [questions, query, filter, language, zhContentRev]);

  const patchAnswers = (qid: string, fn: (list: ClinicAnswer[]) => ClinicAnswer[]) => setQuestions((prev) => (prev ?? []).map((q) => (q.id === qid ? { ...q, answers: fn(q.answers) } : q)));

  const upvote = (qid: string, aid: string) => {
    if (upvoted.includes(aid)) return;
    setUpvoted(markAnswerUpvoted(aid));
    patchAnswers(qid, (list) => list.map((a) => (a.id === aid ? { ...a, upvotes: a.upvotes + 1 } : a)));
    void upvoteClinicAnswer(aid);
  };

  const verify = async (qid: string, answer: ClinicAnswer) => {
    const set = (value: boolean) => patchAnswers(qid, (list) => list.map((a) => (a.id === answer.id ? { ...a, is_verified: value } : a)));
    set(!answer.is_verified);
    const res = await verifyClinicAnswer({ question_id: qid, answer_id: answer.id, is_verified: !answer.is_verified });
    if (!res.success) {
      set(Boolean(answer.is_verified));
      notifySaveError(saveErrorText(res.message));
    }
  };

  const reply = async (qid: string, content: string): Promise<boolean> => {
    const res = await submitClinicAnswer({
      question_id: qid,
      content,
      author_name: currentUser?.name || tx({ vi: 'Bạn', en: 'You', zh: '您' }),
      author_badge: currentUser?.badge || '',
    });
    if (!res.success || !res.data) {
      notifySaveError(saveErrorText(res.message));
      return false;
    }
    const data = res.data;
    patchAnswers(qid, (list) => [
      ...list,
      { id: data.id, question_id: qid, author_name: data.author_name || currentUser?.name || tx({ vi: 'Bạn', en: 'You', zh: '您' }), author_badge: data.author_badge || '', content: data.content, upvotes: Number(data.upvotes || 0), is_verified: false, created_at: tx({ vi: 'Vừa xong', en: 'Just now', zh: '刚刚' }) },
    ]);
    return true;
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[420px_minmax(0,1fr)] lg:items-start">
      <AskForm currentUser={currentUser} onPosted={(q) => setQuestions((prev) => [q, ...(prev ?? [])])} />

      <div className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Segmented
            label={tx({ vi: 'Lọc câu hỏi', en: 'Filter questions', zh: '筛选提问' })}
            options={[
              { value: 'all', label: tx({ vi: 'Tất cả', en: 'All', zh: '全部' }) },
              { value: 'open', label: tx({ vi: 'Đang cần giúp', en: 'Needs help', zh: '等待帮助' }) },
              { value: 'mine', label: tx({ vi: 'Của tôi', en: 'Mine', zh: '我的' }) },
            ]}
            value={filter}
            onChange={setFilter}
          />
          <div className="sm:w-64">
            <label htmlFor="tim-cau-hoi" className={LABEL}>
              {tx({ vi: 'Tìm câu hỏi', en: 'Search questions', zh: '搜索提问' })}
            </label>
            <input id="tim-cau-hoi" type="search" value={query} onChange={(e) => setQuery(e.target.value)} className={INPUT} />
          </div>
        </div>

        {questions === null ? (
          <p className={`flex items-center gap-2 py-10 text-base ${MUTED}`}>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            {tx({ vi: 'Đang tải câu hỏi', en: 'Loading questions', zh: '正在加载提问' })}
          </p>
        ) : shown.length === 0 ? (
          <div className={`${CARD} space-y-2 p-8`}>
            <h2 className={HEADING}>
              {failed
                ? tx({ vi: 'Chưa tải được câu hỏi', en: 'Questions could not be loaded', zh: '无法加载提问' })
                : questions.length === 0
                ? tx({ vi: 'Chưa có câu hỏi nào', en: 'No questions yet', zh: '暂无提问' })
                : tx({ vi: 'Không có câu hỏi nào khớp', en: 'No questions match', zh: '没有匹配的提问' })}
            </h2>
            <p className={BODY}>
              {failed
                ? tx({ vi: 'Hãy kiểm tra mạng rồi tải lại trang.', en: 'Check your connection and reload the page.', zh: '请检查网络后刷新页面。' })
                : questions.length === 0
                ? tx({ vi: 'Bạn có thể là người hỏi đầu tiên. Ảnh rõ và mô tả cách tưới, chỗ đặt cây sẽ giúp người khác trả lời đúng hơn.', en: 'You can be the first to ask. Clear photos plus how you water and where it stands help others answer well.', zh: '您可以成为第一位提问者。清晰的照片以及浇水方式、摆放位置能帮助他人更准确地回答。' })
                : tx({ vi: 'Thử từ khóa khác hoặc chọn Tất cả.', en: 'Try another word or choose All.', zh: '请换个关键词或选择“全部”。' })}
            </p>
          </div>
        ) : (
          <ul className="space-y-5">
            {shown.map((q) => (
              <li key={q.id}>
                <QuestionCard q={q} upvoted={upvoted} onUpvote={upvote} onVerify={verify} onReply={reply} onReport={() => setReport(q)} onPhoto={setPhoto} />
              </li>
            ))}
          </ul>
        )}
      </div>

      {report && <ReportModal isOpen onClose={() => setReport(null)} targetType="clinic_question" targetId={report.id} targetTitle={report.title} />}
      {photo && (
        <ModalShell title={tx({ vi: 'Ảnh cây bệnh', en: 'Plant photo', zh: '病株照片' })} label={tx({ vi: 'Ảnh cây bệnh', en: 'Plant photo', zh: '病株照片' })} onClose={() => setPhoto(null)} wide>
          <img src={photo} alt="" className="mx-auto max-h-[75vh] rounded-2xl object-contain" />
        </ModalShell>
      )}
    </div>
  );
};

const AskForm: React.FC<{ currentUser?: UserProfile | null; onPosted: (q: ClinicQuestion) => void }> = ({ currentUser, onPosted }) => {
  const id = useId();
  const [draft] = useState(readQuestionDraft);
  const [plantName, setPlantName] = useState(draft?.plantName ?? '');
  const [region, setRegion] = useState<ClinicRegion>(draft?.region ?? 'south');
  const [text, setText] = useState(draft?.description ?? '');
  const [files, setFiles] = useState<File[]>(draft?.files ?? []);
  const [attach, setAttach] = useState(Boolean(draft?.diagnosis));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const signs = (draft?.symptomIds ?? []).map((s) => L(SYMPTOM_BY_ID[s].label));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 10) {
      setError(tx({ vi: 'Hãy mô tả ít nhất một câu để người khác hiểu cây bị gì.', en: 'Write at least one sentence so others can understand the problem.', zh: '请至少写一句描述，方便他人了解情况。' }));
      return;
    }
    const blocked = blockedText(`${plantName} ${text}`);
    if (blocked) {
      setError(blocked);
      return;
    }
    setError('');
    setBusy(true);
    try {
      const images: string[] = [];
      for (const f of files) {
        const up = await uploadPlantImage(await applyWatermarkAndStripExif(f, { authorName: currentUser?.name || 'yeutrongcay.com', brandText: 'yeutrongcay.com' }));
        if (!up.success || !up.url) {
          setError(tx({ vi: 'Có ảnh chưa tải lên được. Hãy thử lại hoặc bỏ ảnh đó.', en: 'A photo could not be uploaded. Try again or remove it.', zh: '有照片上传失败，请重试或移除该照片。' }));
          return;
        }
        images.push(up.url);
      }
      const { question, message } = await submitClinicQuestion({
        plant_name_hint: plantName.trim() || tx({ vi: 'Chưa rõ loài', en: 'Unknown species', zh: '未知物种' }),
        description: text.trim(),
        region,
        symptoms: signs,
        user_name: currentUser?.name || tx({ vi: 'Người trồng cây', en: 'Grower', zh: '种植者' }),
        images,
        ai_instant_diagnosis: attach ? draft?.diagnosis : undefined,
      });
      if (!question) {
        notifySaveError(saveErrorText(message));
        return;
      }
      onPosted({ ...question, is_mine: true });
      clearQuestionDraft();
      setText('');
      setFiles([]);
      setPlantName('');
      setAttach(false);
      setDone(true);
    } catch {
      notifySaveError();
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={(e) => void submit(e)} className={`${CARD} space-y-5 p-5 sm:p-7 lg:sticky lg:top-28`}>
      <h2 className={HEADING}>{tx({ vi: 'Đặt câu hỏi', en: 'Ask a question', zh: '提问' })}</h2>
      <div>
        <label htmlFor={`${id}-p`} className={LABEL}>{tx({ vi: 'Tên cây', en: 'Plant', zh: '植物名称' })}</label>
        <input id={`${id}-p`} value={plantName} maxLength={80} onChange={(e) => setPlantName(e.target.value)} className={INPUT} />
      </div>
      <div>
        <label htmlFor={`${id}-t`} className={LABEL}>{tx({ vi: 'Cây bị gì, bạn đã làm gì?', en: 'What is happening, and what have you tried?', zh: '植株出现了什么情况？您做过什么？' })}</label>
        <textarea
          id={`${id}-t`}
          rows={5}
          maxLength={2000}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setDone(false);
          }}
          aria-describedby={error ? `${id}-e` : undefined}
          className={`${INPUT} py-3`}
        />
      </div>
      {signs.length > 0 && !done && <p className={BODY}>{tx({ vi: `Gửi kèm dấu hiệu: ${signs.join(', ')}.`, en: `Signs included: ${signs.join(', ')}.`, zh: `附带症状：${signs.join('、')}。` })}</p>}
      <div className="space-y-1.5">
        <p className={LABEL}>{tx({ vi: 'Vùng', en: 'Region of Vietnam', zh: '越南地区' })}</p>
        <Segmented label={tx({ vi: 'Vùng', en: 'Region of Vietnam', zh: '越南地区' })} options={REGION.map((r) => ({ value: r.value, label: L(r.label) }))} value={region} onChange={setRegion} />
      </div>
      <PhotoPicker files={files} onChange={setFiles} hint={tx({ vi: 'Mọi người xem được ảnh và nội dung bạn đăng. Vị trí GPS trong ảnh đã được xóa.', en: 'Everyone can see what you post. GPS location is removed from photos.', zh: '所有人都能看到您发布的内容。照片中的 GPS 位置已清除。' })} />
      {draft?.diagnosis && !done && (
        <label className="flex cursor-pointer items-start gap-3 text-base text-gray-700 dark:text-gray-300">
          <input type="checkbox" checked={attach} onChange={(e) => setAttach(e.target.checked)} className={`mt-0.5 h-6 w-6 shrink-0 accent-forest-900 dark:accent-herbal-600 ${FOCUS}`} />
          {tx({ vi: 'Gửi kèm kết quả khám của trang', en: 'Include the result from this site', zh: '附上本站检查结果' })}
        </label>
      )}
      {error && <p id={`${id}-e`} role="alert" className="text-base font-semibold text-red-700 dark:text-red-300">{error}</p>}
      {done && <p role="status" className="text-base font-semibold text-forest-900 dark:text-cream-100">{tx({ vi: 'Đã đăng. Hãy ghé lại đây để xem câu trả lời.', en: 'Posted. Come back here to see replies.', zh: '已发布，请稍后回来查看回复。' })}</p>}
      <button type="submit" disabled={busy} className={`${BTN_PRIMARY} w-full disabled:opacity-60`}>
        {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Send className="h-5 w-5" aria-hidden />}
        {tx({ vi: 'Đăng câu hỏi', en: 'Post question', zh: '发布提问' })}
      </button>
    </form>
  );
};

const QuestionCard: React.FC<{
  q: ClinicQuestion;
  upvoted: string[];
  onUpvote: (qid: string, aid: string) => void;
  onVerify: (qid: string, a: ClinicAnswer) => void;
  onReply: (qid: string, content: string) => Promise<boolean>;
  onReport: () => void;
  onPhoto: (url: string) => void;
}> = ({ q, upvoted, onUpvote, onVerify, onReply, onReport, onPhoto }) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const region = REGION.find((r) => r.value === q.region);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const blocked = blockedText(text);
    if (blocked) {
      setError(blocked);
      return;
    }
    setError('');
    setBusy(true);
    const ok = await onReply(q.id, text.trim());
    setBusy(false);
    if (ok) {
      setText('');
      setOpen(false);
    }
  };

  return (
    <article className={`${CARD} space-y-4 p-5 sm:p-7`}>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 className={HEADING}>{q.title}</h2>
          <p className={`text-base ${MUTED}`}>{[q.user_name, region && L(region.label), when(q.created_at)].filter(Boolean).join(', ')}</p>
        </div>
        <button type="button" onClick={onReport} aria-label={tx({ vi: 'Báo nội dung không phù hợp', en: 'Report this question', zh: '举报此提问' })} className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-gray-600 hover:bg-forest-50 dark:text-gray-400 dark:hover:bg-white/5 ${FOCUS}`}>
          <Flag className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <p className={`whitespace-pre-line ${BODY}`}>{q.description}</p>
      {q.symptoms.length > 0 && <p className={BODY}><span className="font-bold text-forest-950 dark:text-cream-100">{tx({ vi: 'Dấu hiệu: ', en: 'Signs: ', zh: '症状：' })}</span>{q.symptoms.join(', ')}</p>}
      {q.images.length > 0 && (
        <ul className="flex flex-wrap gap-3">
          {q.images.map((src, i) => (
            <li key={src}>
              <button type="button" onClick={() => onPhoto(src)} className={`block rounded-2xl ${FOCUS}`}>
                <img src={src} alt={tx({ vi: `Ảnh ${i + 1}, bấm để xem lớn`, en: `Photo ${i + 1}, open larger`, zh: `照片 ${i + 1}，点按放大` })} loading="lazy" className="h-28 w-28 rounded-2xl object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {q.ai_instant_diagnosis && (
        <p className={`rounded-2xl bg-forest-50 p-4 dark:bg-white/5 ${BODY}`}>
          <span className="font-bold text-forest-950 dark:text-cream-100">{tx({ vi: 'Trang gợi ý: ', en: 'Suggested by this site: ', zh: '本站提示：' })}</span>
          {q.ai_instant_diagnosis}
        </p>
      )}

      {q.answers.length > 0 && (
        <ul className="divide-y divide-forest-100 border-t border-forest-100 dark:divide-white/10 dark:border-white/10">
          {q.answers.map((a) => (
            <li key={a.id} className="space-y-2 py-4">
              <p className="flex flex-wrap items-center gap-x-2 text-base">
                <span className="font-bold text-forest-950 dark:text-cream-50">{a.author_name}</span>
                <span className={MUTED}>{when(a.created_at)}</span>
                {a.is_verified && (
                  <span className="inline-flex items-center gap-1 font-bold text-herbal-700 dark:text-herbal-500">
                    <BadgeCheck className="h-5 w-5" aria-hidden />
                    {tx({ vi: 'Người hỏi xác nhận có hiệu quả', en: 'The asker says it worked', zh: '提问者确认有效' })}
                  </span>
                )}
              </p>
              <p className={`whitespace-pre-line ${BODY}`}>{a.content}</p>
              <div className="flex flex-wrap gap-3">
                <button type="button" disabled={upvoted.includes(a.id)} onClick={() => onUpvote(q.id, a.id)} className={`${BTN_SECONDARY} disabled:opacity-70`}>
                  <ThumbsUp className="h-4 w-4" aria-hidden />
                  {tx({ vi: `Hữu ích (${a.upvotes})`, en: `Helpful (${a.upvotes})`, zh: `有用（${a.upvotes}）` })}
                </button>
                {q.is_mine && (
                  <button type="button" onClick={() => onVerify(q.id, a)} className={BTN_SECONDARY}>
                    {a.is_verified ? tx({ vi: 'Bỏ xác nhận', en: 'Undo', zh: '取消确认' }) : tx({ vi: 'Cách này có hiệu quả', en: 'This worked', zh: '此方法有效' })}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {open ? (
        <form onSubmit={(e) => void send(e)} className="space-y-3">
          <label htmlFor={id} className={LABEL}>{tx({ vi: 'Câu trả lời của bạn', en: 'Your answer', zh: '您的回答' })}</label>
          <textarea id={id} rows={3} maxLength={1500} value={text} onChange={(e) => setText(e.target.value)} className={`${INPUT} py-3`} />
          {error && <p role="alert" className="text-base font-semibold text-red-700 dark:text-red-300">{error}</p>}
          <div className="flex gap-3">
            <button type="submit" disabled={busy || !text.trim()} className={`${BTN_PRIMARY} disabled:opacity-50`}>{tx({ vi: 'Gửi', en: 'Send', zh: '发送' })}</button>
            <button type="button" onClick={() => setOpen(false)} className={BTN_SECONDARY}>{tx({ vi: 'Thôi', en: 'Cancel', zh: '取消' })}</button>
          </div>
        </form>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className={BTN_SECONDARY}>{tx({ vi: 'Trả lời', en: 'Answer', zh: '回答' })}</button>
      )}
    </article>
  );
};
