import React from 'react';
import { Cpu, Loader2, LogIn, Sparkles } from 'lucide-react';
import type { ClinicCloudflareQuota } from './types.ts';
import { tx } from '../../utils/localeUtils.ts';
import { BTN_PRIMARY, BTN_SECONDARY, FOCUS, MUTED } from '../calendar/shared.tsx';
import { BODY, LINK } from './TreatmentPlan.tsx';

export type ScanMode = 'basic' | 'advanced';

const ALERT = 'text-base leading-relaxed text-red-700 dark:text-red-300';

/**
 * Hai chế độ khám. Hạn mức của chế độ nâng cao do api/clinic_ai_token.php quyết định và đếm,
 * phần này chỉ hiện lại số lượt; đừng chặn lượt ở trình duyệt thay cho máy chủ.
 */
export const ScanModes: React.FC<{
  mode: ScanMode;
  onMode: (m: ScanMode) => void;
  signedIn: boolean;
  quota: ClinicCloudflareQuota | null;
  hasPhoto: boolean;
  missingInput: boolean;
  busy: boolean;
  done: boolean;
  error: string;
  ownKey: boolean;
  onBasic: () => void;
  onAdvanced: () => void;
  onOwnKey: () => void;
  onManageKey: () => void;
  onSignIn?: () => void;
}> = ({ mode, onMode, signedIn, quota, hasPhoto, missingInput, busy, done, error, ownKey, onBasic, onAdvanced, onOwnKey, onManageKey, onSignIn }) => {
  const ready = Boolean(quota?.loaded && quota.eligible && quota.remainingToday > 0);
  const usedUp = Boolean(quota?.loaded && quota.usedToday >= quota.dailyLimit);
  const poolEmpty = Boolean(quota?.loaded && quota.globalRemaining <= 0);
  const left = quota ? Math.min(quota.remainingToday, quota.dailyLimit) : 0;

  const cards = [
    {
      id: 'basic' as const,
      icon: Cpu,
      title: tx({ vi: 'Khám thường', en: 'Standard check', zh: '普通诊断' }),
      tag: tx({ vi: 'Không giới hạn', en: 'Unlimited', zh: '不限次数' }),
      text: tx({
        vi: 'Thuật toán chấm điểm từng bệnh theo dấu hiệu, cách chăm và màu lá trong ảnh. Miễn phí, không cần đăng nhập.',
        en: 'The algorithm scores every problem on your signs, care habits and the leaf colors in your photo. Free, no sign-in.',
        zh: '算法根据症状、养护习惯和照片叶色为每种病害评分。免费，无需登录。',
      }),
    },
    {
      id: 'advanced' as const,
      icon: Sparkles,
      title: tx({ vi: 'Khám nâng cao', en: 'Advanced check', zh: '高级诊断' }),
      tag: signedIn && quota?.loaded ? tx({ vi: `Còn ${left}/${quota.dailyLimit} lượt hôm nay`, en: `${left}/${quota.dailyLimit} left today`, zh: `今日剩余 ${left}/${quota.dailyLimit} 次` }) : tx({ vi: 'Có giới hạn lượt mỗi ngày', en: 'Daily limit', zh: '每日限次' }),
      text: tx({
        vi: 'AI đọc ảnh lá rồi đối chiếu với kết quả của thuật toán. Dành cho thành viên, 2 đến 10 lượt mỗi ngày.',
        en: 'An AI reads your leaf photo and checks it against the algorithm’s result. For members, 2 to 10 a day.',
        zh: 'AI 读取叶片照片，并与算法结果对照。仅限会员，每日 2 至 10 次。',
      }),
    },
  ];

  return (
    <div className="space-y-5">
      <div role="radiogroup" aria-label={tx({ vi: 'Chế độ khám', en: 'Check mode', zh: '诊断模式' })} className="grid gap-3 sm:grid-cols-2">
        {cards.map(({ id, icon: Icon, title, tag, text }) => {
          const on = mode === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onMode(id)}
              className={`flex flex-col gap-2 rounded-2xl border-2 p-4 text-left transition-colors ${FOCUS} ${on ? 'border-forest-900 bg-forest-50 dark:border-herbal-500 dark:bg-white/10' : 'border-forest-100 hover:border-forest-900/30 dark:border-white/10 dark:hover:border-white/30'}`}
            >
              <span className="flex items-center gap-2 text-lg font-bold text-forest-950 dark:text-cream-50">
                <Icon className="h-5 w-5 shrink-0 text-herbal-700 dark:text-herbal-500" aria-hidden />
                {title}
              </span>
              <span className="text-base font-bold text-herbal-700 dark:text-herbal-500">{tag}</span>
              <span className={`text-base leading-relaxed ${MUTED}`}>{text}</span>
            </button>
          );
        })}
      </div>

      {mode === 'basic' ? (
        <div className="space-y-3">
          <button type="button" onClick={onBasic} className={`${BTN_PRIMARY} w-full sm:w-auto`}>
            <Cpu className="h-5 w-5" aria-hidden />
            {tx({ vi: 'Khám bằng thuật toán', en: 'Diagnose with the algorithm', zh: '用算法诊断' })}
          </button>
          {missingInput && <p role="alert" className={ALERT}>{tx({ vi: 'Hãy chọn ít nhất một dấu hiệu ở bước 2, hoặc thêm ảnh lá ở bước 1.', en: 'Pick at least one sign in step 2, or add a leaf photo in step 1.', zh: '请在第 2 步至少选择一个症状，或在第 1 步添加叶片照片。' })}</p>}
        </div>
      ) : (
        <div className="space-y-3">
          {!signedIn ? (
            <>
              <p className={BODY}>{tx({ vi: 'Đăng nhập để dùng lượt khám nâng cao. Mỗi tài khoản có 2 lượt mỗi ngày, 5 lượt khi đạt 150 điểm Trái Tim và 10 lượt khi đạt 300 điểm.', en: 'Sign in to use the advanced check. Each account gets 2 a day, 5 from 150 Heart points and 10 from 300 points.', zh: '登录后即可使用高级诊断。每个账号每日 2 次，爱心积分达 150 分为 5 次，达 300 分为 10 次。' })}</p>
              {onSignIn && (
                <button type="button" onClick={onSignIn} className={`${BTN_PRIMARY} w-full sm:w-auto`}>
                  <LogIn className="h-5 w-5" aria-hidden />
                  {tx({ vi: 'Đăng nhập để khám', en: 'Sign in to check', zh: '登录后诊断' })}
                </button>
              )}
            </>
          ) : !quota ? (
            <p className={BODY}>{tx({ vi: 'Đang xem bạn còn bao nhiêu lượt.', en: 'Checking how many you have left.', zh: '正在查询剩余次数。' })}</p>
          ) : ready ? (
            <>
              <button type="button" disabled={busy || done || !hasPhoto} onClick={onAdvanced} className={`${BTN_PRIMARY} w-full disabled:opacity-60 sm:w-auto`}>
                {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Sparkles className="h-5 w-5" aria-hidden />}
                {busy ? tx({ vi: 'AI đang đọc ảnh', en: 'The AI is reading your photo', zh: 'AI 正在识图' }) : tx({ vi: 'Khám nâng cao, dùng 1 lượt', en: 'Run advanced check (uses 1)', zh: '高级诊断（消耗 1 次）' })}
              </button>
              {!hasPhoto && <p className={BODY}>{tx({ vi: 'Thêm ảnh lá ở bước 1 trước khi khám nâng cao.', en: 'Add a leaf photo in step 1 first.', zh: '请先在第 1 步添加叶片照片。' })}</p>}
              {done && <p className={BODY}>{tx({ vi: 'Ảnh này đã khám xong, kết quả ở bên dưới. Đổi ảnh hoặc dấu hiệu để khám lại.', en: 'This photo has been read; the result is below. Change the photo or signs to run it again.', zh: '此照片已识别，结果见下方。更换照片或症状后可再次诊断。' })}</p>}
            </>
          ) : (
            <p className={BODY}>
              {usedUp
                ? tx({ vi: `Bạn đã dùng hết ${quota.dailyLimit} lượt hôm nay. Lượt mới có lúc 7 giờ sáng (giờ Việt Nam). Khám thường vẫn dùng được, không giới hạn.`, en: `You have used all ${quota.dailyLimit} checks for today. They reset at 7 am Vietnam time. The standard check stays unlimited.`, zh: `您今天的 ${quota.dailyLimit} 次已用完，越南时间早上 7 点重置。普通诊断仍不限次数。` })
                : poolEmpty
                  ? tx({ vi: 'Lượt khám nâng cao chung của cả trang hôm nay đã hết. Lượt mới có lúc 7 giờ sáng (giờ Việt Nam). Khám thường vẫn dùng được.', en: 'The site’s shared advanced checks are used up for today. They reset at 7 am Vietnam time. The standard check still works.', zh: '本站今日的高级诊断总次数已用完，越南时间早上 7 点重置。普通诊断仍可使用。' })
                  : tx({ vi: 'Khám nâng cao đang tạm ngưng. Bạn vẫn dùng được khám thường.', en: 'The advanced check is unavailable right now. The standard check still works.', zh: '高级诊断暂不可用，普通诊断仍可使用。' })}
            </p>
          )}
          {error && !(signedIn && (usedUp || poolEmpty)) && <p role="alert" className={ALERT}>{error}</p>}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-forest-100 pt-3 dark:border-white/10">
            <p className={`text-base ${MUTED}`}>{tx({ vi: 'Có khóa Gemini hoặc OpenAI riêng thì khám không tính vào lượt.', en: 'With your own Gemini or OpenAI key, checks do not count toward the limit.', zh: '使用自己的 Gemini 或 OpenAI 密钥不计入次数。' })}</p>
            {ownKey && (
              <button type="button" disabled={busy || !hasPhoto} onClick={onOwnKey} className={`${BTN_SECONDARY} disabled:opacity-60`}>
                {tx({ vi: 'Khám bằng khóa của tôi', en: 'Check with my key', zh: '使用我的密钥诊断' })}
              </button>
            )}
            <button type="button" onClick={onManageKey} className={`min-h-[44px] text-base ${LINK}`}>
              {ownKey ? tx({ vi: 'Đổi hoặc xóa khóa', en: 'Change or remove key', zh: '更换或删除密钥' }) : tx({ vi: 'Thêm khóa AI', en: 'Add an AI key', zh: '添加 AI 密钥' })}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
