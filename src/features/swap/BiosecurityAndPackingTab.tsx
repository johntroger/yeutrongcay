import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Package,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  Trash2,
} from 'lucide-react';
import type { QuarantineTrackerEntry, SwapItemFormat } from './types.ts';
import { calculatePackingPlan } from '../../engines/swap/swapEngine.ts';
import { checkCommunityModeration } from '../../utils/moderation.ts';

interface BiosecurityAndPackingTabProps {
  trackerEntries: QuarantineTrackerEntry[];
  onAddTrackerEntry: (plantName: string) => void;
  onToggleTrackerDay: (entryId: string, day: number) => void;
  onRemoveTrackerEntry: (entryId: string) => void;
  isEn: boolean;
}

const QUARANTINE_MILESTONES = [
  {
    day: 1,
    viTitle: 'Ngày 1: Tách ly khu vực riêng & Rửa sạch giá thể cũ',
    enTitle: 'Day 1: Isolate & Inspect',
    viDesc: 'Đặt cây cách vườn chính ít nhất 1.5–2m. Soi kỹ kẽ nách lá, mặt dưới lá tìm rệp sáp/nhện đỏ.',
    enDesc: 'Keep at least 1.5–2m away from main plants. Inspect leaf undersides and nodes for mealybugs or mites.',
  },
  {
    day: 2,
    viTitle: 'Ngày 2: Tỉa lá già dập & Xử lý rễ nhẹ nhàng',
    enTitle: 'Day 2: Prune & Stabilize',
    viDesc: 'Cắt bỏ lá úa/gãy do vận chuyển, giữ ẩm thoáng gốc trong bóng râm mát.',
    enDesc: 'Trim bruised shipping leaves and keep roots lightly moist in bright shade.',
  },
  {
    day: 3,
    viTitle: 'Ngày 3: Phun phòng sinh học H15 (Tỏi-Ớt-Gừng / Dầu Neem)',
    enTitle: 'Day 3: H15 Bio-Preventive Spray',
    viDesc: 'Phun sương nhẹ buổi chiều mát phòng nấm bào tử và côn trùng ẩn nấp.',
    enDesc: 'Mist Neem oil or Garlic-Chili-Ginger extract in late afternoon.',
  },
  {
    day: 5,
    viTitle: 'Ngày 5: Kiểm tra đọt non & Tưới vi sinh Trichoderma',
    enTitle: 'Day 5: Shoot Check & Trichoderma',
    viDesc: 'Đảm bảo không xuất hiện đốm phấn trắng, thối cổ rễ hoặc ổ rệp mới nở.',
    enDesc: 'Verify no powdery mildew, collar rot, or newly hatched pest colonies appear.',
  },
  {
    day: 7,
    viTitle: 'Ngày 7: Hoàn tất cách ly — Cho hòa nhập vào vườn chính',
    enTitle: 'Day 7: Cleared for Main Garden',
    viDesc: 'Cây khỏe ổn định, không sâu bệnh lây nhiễm — có thể đặt chung giàn nắng.',
    enDesc: 'Plant is vigorous and pest-free—safe to integrate into your main balcony.',
  },
];

export const BiosecurityAndPackingTab: React.FC<BiosecurityAndPackingTabProps> = ({
  trackerEntries,
  onAddTrackerEntry,
  onToggleTrackerDay,
  onRemoveTrackerEntry,
  isEn,
}) => {
  const [newPlantName, setNewPlantName] = useState('');

  // Packing Calculator state
  const [packFormat, setPackFormat] = useState<SwapItemFormat>('cutting');
  const [packDistance, setPackDistance] = useState<'local' | 'interprovince'>('interprovince');
  const [packQty, setPackQty] = useState<number>(3);

  // Red Book / Invasive checker state
  const [checkInput, setCheckInput] = useState('');

  const packingPlan = useMemo(
    () => calculatePackingPlan(packFormat, packDistance, packQty),
    [packFormat, packDistance, packQty]
  );

  const moderationCheck = useMemo(
    () => checkCommunityModeration(checkInput.trim()),
    [checkInput]
  );

  const handleAddTracker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlantName.trim()) return;
    onAddTrackerEntry(newPlantName.trim());
    setNewPlantName('');
  };

  return (
    <div className="space-y-6">
      {/* Section A: 7-Day Quarantine Interactive Tracker */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-6 border border-forest-100 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-forest-50 dark:border-slate-800">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
                {isEn ? 'Interactive 7-Day Plant Quarantine Checklist' : 'Sổ Theo Dõi Cách Ly Cây Mới 7 Ngày'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isEn
                  ? 'Protect your garden from cross-contamination of mealybugs, mites, and fungal spores.'
                  : 'Bảo vệ vườn ban công khỏi lây nhiễm chéo rệp sáp, nhện đỏ và nấm bệnh từ cây mới nhận.'}
              </p>
            </div>
          </div>

          <Link
            to="/bac-si-cay-trong"
            className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>{isEn ? 'H15 Organic Sprays →' : 'Công thức pha thuốc H15 →'}</span>
          </Link>
        </div>

        <form onSubmit={handleAddTracker} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={newPlantName}
            onChange={(e) => setNewPlantName(e.target.value)}
            placeholder={
              isEn
                ? 'Add newly received plant (e.g., Taiwan Guava cutting)...'
                : 'Thêm cây mới nhận vào theo dõi (VD: Cành Húng Chanh mới đổi)...'
            }
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-cream-50/70 dark:bg-charcoal-800 text-xs sm:text-sm text-forest-950 dark:text-cream-50"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{isEn ? 'Add to Quarantine Log' : 'Theo dõi cây mới'}</span>
          </button>
        </form>

        {trackerEntries.length > 0 ? (
          <div className="space-y-4">
            {trackerEntries.map((entry) => {
              const pct = Math.round(
                (entry.completed_days.length / QUARANTINE_MILESTONES.length) * 100
              );
              return (
                <div
                  key={entry.id}
                  className="p-4 rounded-2xl bg-cream-50/80 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-forest-950 dark:text-cream-50">
                        {entry.plant_name}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {isEn ? 'Started:' : 'Ngày bắt đầu:'} {entry.received_date} • {pct}%{' '}
                        {isEn ? 'complete' : 'hoàn tất'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveTrackerEntry(entry.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition"
                      title={isEn ? 'Remove tracker' : 'Xóa khỏi sổ'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="w-full h-2 rounded-full bg-forest-100 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
                    {QUARANTINE_MILESTONES.map((m) => {
                      const done = entry.completed_days.includes(m.day);
                      return (
                        <button
                          key={m.day}
                          type="button"
                          onClick={() => onToggleTrackerDay(entry.id, m.day)}
                          className={`text-left p-2.5 rounded-xl border text-[11px] transition flex flex-col justify-between gap-1.5 ${
                            done
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-950 dark:text-emerald-100'
                              : 'bg-white dark:bg-charcoal-900 border-forest-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-400'
                          }`}
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span>{isEn ? `Day ${m.day}` : `Ngày ${m.day}`}</span>
                            {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                          </div>
                          <p className="text-[10px] leading-snug opacity-90">
                            {isEn ? m.enDesc : m.viDesc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
            {QUARANTINE_MILESTONES.map((m) => (
              <div
                key={m.day}
                className="p-3 rounded-2xl bg-cream-50/70 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-1"
              >
                <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400">
                  {isEn ? m.enTitle : m.viTitle}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isEn ? m.enDesc : m.viDesc}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section B: Smart Packing & Shipping Planner */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-6 border border-forest-100 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-start gap-3 pb-3 border-b border-forest-50 dark:border-slate-800">
          <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
              {isEn ? 'Smart Plant Packing & Shipping Calculator' : 'Công Cụ Tính Cách Đóng Gói & Gửi Cây An Toàn'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {isEn
                ? 'Choose propagation format and transit distance to get exact packing materials and survival checklist.'
                : 'Chọn quy cách cây và quãng đường giao nhận để xem danh sách vật liệu đóng gói & tỷ lệ sống sót dự kiến.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
              {isEn ? 'Plant Format' : 'Quy cách vật phẩm'}
            </label>
            <select
              value={packFormat}
              onChange={(e) => setPackFormat(e.target.value as SwapItemFormat)}
              className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
            >
              <option value="cutting">{isEn ? 'Rooted Stem Cuttings' : 'Cành giâm khỏe rễ'}</option>
              <option value="seedling">{isEn ? 'Potted Seedlings' : 'Cây con bầu đất'}</option>
              <option value="seed">{isEn ? 'Sun-Dried Seeds' : 'Hạt giống khô'}</option>
              <option value="bulb">{isEn ? 'Bulbs / Rhizomes' : 'Củ / Rễ giống'}</option>
              <option value="potted">{isEn ? 'Mature Potted Plant' : 'Cây chậu thuần'}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
              {isEn ? 'Distance' : 'Khoảng cách giao nhận'}
            </label>
            <select
              value={packDistance}
              onChange={(e) => setPackDistance(e.target.value as 'local' | 'interprovince')}
              className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
            >
              <option value="local">{isEn ? 'Local City Meetup' : 'Nội thành / Gặp trực tiếp'}</option>
              <option value="interprovince">{isEn ? 'Inter-province Postal Ship' : 'Gửi bưu điện liên tỉnh'}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
              {isEn ? 'Quantity (Slots)' : 'Số lượng (Suất)'}
            </label>
            <input
              type="number"
              min={1}
              max={50}
              value={packQty}
              onChange={(e) => setPackQty(Math.max(1, Number(e.target.value) || 1))}
              className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
            <p className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
              {isEn ? 'Estimated Survival Rate' : 'Tỷ lệ sống ước tính'}
            </p>
            <p className="text-3xl font-serif font-bold text-emerald-700 dark:text-emerald-400">
              {packingPlan.survivalScore}%
            </p>
            <p className="text-xs text-forest-800 dark:text-slate-300">
              <strong>{isEn ? 'Safe Transit:' : 'Thời gian chịu tải:'}</strong>{' '}
              {isEn ? packingPlan.transitWindowEn : packingPlan.transitWindowVi}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-2">
            <h4 className="text-xs font-bold text-forest-950 dark:text-cream-50">
              {isEn ? 'Required Packing Materials' : 'Vật liệu chuẩn bị'}
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {(isEn ? packingPlan.materialsEn : packingPlan.materialsVi).map((m, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-2">
            <h4 className="text-xs font-bold text-forest-950 dark:text-cream-50">
              {isEn ? 'Step-by-Step Packing' : 'Quy trình đóng gói 3 bước'}
            </h4>
            <ol className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside">
              {(isEn ? packingPlan.stepsEn : packingPlan.stepsVi).map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <span>{isEn ? packingPlan.warningEn : packingPlan.warningVi}</span>
        </div>
      </div>

      {/* Section C: Red Book & Invasive Species Gatekeeper Checker */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-6 border border-forest-100 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
              {isEn
                ? 'Red Book & Invasive Species Legal Checker (H6, H15)'
                : 'Bộ Kiểm Tra Nhanh Sách Đỏ & Loài Ngoại Lai Xâm Hại (H6, H15)'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {isEn
                ? 'Verify whether a species is restricted under Decree 06/2019/ND-CP or Circular 35/2018/TT-BTNMT before posting.'
                : 'Kiểm tra nhanh trước khi đăng tin theo Nghị định 06/2019/NĐ-CP, NĐ 84/2021/NĐ-CP và Thông tư 35/2018/TT-BTNMT.'}
            </p>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={checkInput}
            onChange={(e) => setCheckInput(e.target.value)}
            placeholder={
              isEn
                ? 'Type a plant name to test (e.g., Húng Chanh, Mai Dương, Lan Hài)...'
                : 'Nhập tên cây để kiểm tra tính hợp lệ (VD: Húng Chanh, Mai Dương, Lan Hài)...'
            }
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 text-xs sm:text-sm text-forest-950 dark:text-cream-50"
          />
        </div>

        {checkInput.trim().length > 0 && (
          <div
            className={`p-3.5 rounded-2xl border text-xs ${
              moderationCheck.isFlagged
                ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
            }`}
          >
            {moderationCheck.isFlagged ? (
              <div className="space-y-1">
                <p className="font-bold">
                  ⚠️ {isEn ? 'Restricted / Blocked Term Detected:' : 'Phát hiện từ khóa hạn chế / cấm lưu hành:'}{' '}
                  "{moderationCheck.term}"
                </p>
                <p>{moderationCheck.reason}</p>
                {moderationCheck.suggestion && <p className="opacity-90">{moderationCheck.suggestion}</p>}
              </div>
            ) : (
              <p className="font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {isEn
                    ? 'Safe to share! No Red Book Group IA or invasive species flags found.'
                    : 'Hợp lệ! Không nằm trong danh mục từ khóa cấm hoặc loài ngoại lai xâm hại.'}
                </span>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
