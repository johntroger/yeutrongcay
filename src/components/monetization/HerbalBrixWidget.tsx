import React, { useState, useMemo } from 'react';
import { Printer, Sparkles, Thermometer, Clock, Scale } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import {
  calculateHerbalSyrupRecipe,
  HerbalBrixResult
} from '../../engines/monetization/HerbalBrixEngine.ts';
import { tx } from '../../utils/localeUtils.ts';

export const HerbalBrixWidget: React.FC = () => {
  const { isEn } = useLanguage();
  const [herblGrams, setHerbGrams] = useState<number>(500);

  const recipe: HerbalBrixResult = useMemo(() => {
    return calculateHerbalSyrupRecipe({
      freshHerbGrams: herblGrams,
      sweetenerType: 'cane_rock_sugar',
    });
  }, [herblGrams]);

  const handlePrintCard = () => {
    window.print();
  };

  return (
    <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-8 border border-forest-100 dark:border-forest-800 shadow-sm transition-all print:border-none print:shadow-none print:p-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-forest-50 dark:border-forest-800/80 print:hidden">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-semibold mb-2 border border-amber-200 dark:border-amber-800">
            <Scale className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Bộ Đo Tỷ Lệ Vàng & Khúc Xạ Brix", en: "Dynamic Herbal Brix Engine", zh: "动态草本糖度 (Brix) 引擎" })}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: "Bộ Tính Công Thức Siro Húng Chanh & Khúc Xạ Kế Brix", en: "Herbal Cough Syrup Scaler & Brix Lab", zh: "草本止咳糖浆配方与 Brix 实验室" })}
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-700 dark:text-forest-200 mt-1">
            {tx({ vi: "Nhập số gam lá húng chanh vừa hái ở ban công để hệ thống tự động cân đối nguyên liệu theo tỷ lệ vàng dược học.", en: "Input your garden-harvested herb weight. Ingredients and sterile preservation Brix scale automatically.", zh: "输入刚采摘的阳台草本克数，系统将按药学黄金比例自动平衡原料。" })}
          </p>
        </div>

        <button
          onClick={handlePrintCard}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-forest-900 hover:bg-forest-800 text-white transition shadow-sm"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>{tx({ vi: "In Thẻ Ép Plastic", en: "Print SOP Recipe Card", zh: "打印 SOP 配方卡" })}</span>
        </button>
      </div>

      <div className="py-6 border-b border-forest-50 dark:border-forest-800 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <label className="text-xs sm:text-sm font-bold text-forest-900 dark:text-cream-100 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-herbal-600"></span>
            <span>{tx({ vi: "Khối Lượng Lá Húng Chanh Vừa Hái:", en: "Fresh Herb Leaves Harvested Today:", zh: "今日采摘草本鲜叶量：" })}</span>
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="50"
              max="3000"
              step="50"
              value={herblGrams}
              onChange={(e) => setHerbGrams(Number(e.target.value) || 50)}
              className="w-24 px-3 py-1.5 rounded-xl border border-forest-200 dark:border-forest-700 bg-cream-50 dark:bg-charcoal-800 text-forest-950 dark:text-cream-50 font-mono text-sm font-bold text-center focus:outline-none focus:ring-2 focus:ring-herbal-500"
            />
            <span className="text-xs font-semibold text-charcoal-600 dark:text-forest-300">g</span>
          </div>
        </div>

        <input type="range" min="100" max="2000" step="50" value={herblGrams} onChange={(e) => setHerbGrams(Number(e.target.value))} className="w-full accent-herbal-600 h-2 bg-cream-200 dark:bg-charcoal-700 rounded-lg cursor-pointer" />

        <div className="flex flex-wrap gap-2 mt-3">
          {[200, 300, 500, 800, 1000].map((quickGrams) => (
            <button
              key={quickGrams}
              onClick={() => setHerbGrams(quickGrams)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                herblGrams === quickGrams
                  ? 'bg-herbal-600 text-white shadow-sm'
                  : 'bg-cream-100 dark:bg-charcoal-800 text-forest-900 dark:text-cream-100 hover:bg-forest-100'
              }`}
            >
              {quickGrams}g ({quickGrams / 500} {tx({ vi: "mẻ", en: "batch", zh: "批" })})
            </button>
          ))}
        </div>
      </div>

      <div className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <h4 className="font-serif font-bold text-base text-forest-950 dark:text-cream-50 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>{tx({ vi: "Bảng Định Lượng Nguyên Liệu Tỷ Lệ Vàng", en: "Scaled Ingredient Proportions", zh: "黄金比例配方表" })}</span>
          </h4>

          <div className="divide-y divide-forest-50 dark:divide-forest-800 border border-forest-100 dark:border-forest-800 rounded-2xl overflow-hidden bg-cream-50/40 dark:bg-charcoal-800/40">
            {recipe.ingredients.map((item, idx) => (
              <div key={idx} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-xs sm:text-sm text-forest-950 dark:text-cream-50">
                    {isEn ? item.nameEn : item.nameVi}
                  </p>
                  <p className="text-[11px] text-charcoal-600 dark:text-forest-300 leading-relaxed mt-0.5">
                    {isEn ? item.preparationNoteEn : item.preparationNoteVi}
                  </p>
                </div>
                <div className="sm:text-right shrink-0">
                  <span className="text-sm font-bold text-amber-900 dark:text-amber-200 font-mono bg-amber-50 dark:bg-amber-950/80 px-2.5 py-1 rounded-lg border border-amber-200 dark:border-amber-800">
                    {item.weightGrams} <span className="text-xs font-normal">g</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-white dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800 text-center">
              <span className="text-[11px] text-charcoal-600 dark:text-forest-300">{tx({ vi: "Thể Tích Thu Được", en: "Finished Volume", zh: "成品体积" })}</span>
              <p className="text-base font-bold text-forest-950 dark:text-cream-50 font-mono mt-0.5">
                ~{recipe.estimatedFinishedVolumeMl} <span className="text-xs font-normal">ml</span>
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-white dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800 text-center">
              <span className="text-[11px] text-charcoal-600 dark:text-forest-300">{tx({ vi: "Số Hũ 200ml", en: "200ml Jars", zh: "200ml 瓶数" })}</span>
              <p className="text-base font-bold text-herbal-600 font-mono mt-0.5">
                {recipe.jarsCount200ml} <span className="text-xs font-normal">{tx({ vi: "hũ", en: "jars", zh: "瓶" })}</span>
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-white dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800 text-center">
              <span className="text-[11px] text-charcoal-600 dark:text-forest-300">{tx({ vi: "Hạn Bảo Quản", en: "Shelf Life", zh: "参考保质期" })}</span>
              <p className="text-base font-bold text-blue-600 font-mono mt-0.5">
                {recipe.shelfLifeMonths} <span className="text-xs font-normal">{tx({ vi: "tháng", en: "months", zh: "个月" })}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="p-5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                <Thermometer className="w-4 h-4 text-amber-700" />
                <span>{tx({ vi: "Độ Ngọt Khúc Xạ Kế Dự Phóng", en: "Predicted Refractive Brix", zh: "折光糖度预测值" })}</span>
              </span>
              <span className="text-base font-bold font-mono text-amber-950 dark:text-amber-100 bg-white dark:bg-charcoal-800 px-2.5 py-0.5 rounded-lg border border-amber-300 dark:border-amber-700">
                {recipe.predictedBrix}° Bx
              </span>
            </div>

            <div className="w-full h-3 bg-amber-200/80 dark:bg-charcoal-700 rounded-full overflow-hidden relative my-2">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-herbal-500 to-amber-600 transition-all duration-500 rounded-full"
                style={{ width: `${Math.min(100, (recipe.predictedBrix / 75) * 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-charcoal-600 dark:text-forest-300 font-mono">
              <span>{tx({ vi: "55°Bx (Loãng, dễ thiu)", en: "55°Bx (Too dilute)", zh: "55°Bx（过稀易变质）" })}</span>
              <span className="font-bold text-herbal-700 dark:text-herbal-400">{tx({ vi: "★ 62-65°Bx (Vùng Tự Bảo Quản)", en: "★ 62–65°Bx (Target Range)", zh: "★ 62–65°Bx（目标范围）" })}</span>
              <span>{tx({ vi: "75°Bx (Lại đường)", en: "75°Bx (Crystallizes)", zh: "75°Bx（易结晶返砂）" })}</span>
            </div>

            <p className="text-xs text-charcoal-700 dark:text-forest-200 mt-3 leading-relaxed">
              {recipe.predictedBrix >= 62 && recipe.predictedBrix <= 66
                ? tx({
                    vi: "✓ Đạt ngưỡng áp suất thẩm thấu mục tiêu. Vẫn cần tiệt trùng chai lọ, kiểm soát vệ sinh và bảo quản mát; Brix không thay thế kiểm định an toàn thực phẩm.",
                    en: "✓ Reaches target soluble sugar range. Sterile jars, hygiene, pH, and cool storage are still required; Brix alone does not certify food safety.",
                    zh: "✓ 达到目标可溶性糖度范围。仍需做好瓶罐灭菌、卫生、pH 与冷藏保存；仅凭 Brix 不能作为食品安全认证。",
                  })
                : tx({
                    vi: "Đang ở ngưỡng cần kiểm soát lửa vừa phải để tránh đường bị cô đặc quá mức.",
                    en: "Monitor heat carefully to keep syrup from diluting or over-crystallizing.",
                    zh: "请控制中小火候，避免糖浆过稀或过度结晶。",
                  })}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800 space-y-3">
            <h5 className="font-bold text-xs uppercase tracking-wider text-forest-900 dark:text-cream-50 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-herbal-600" />
              <span>{tx({ vi: "Hai Mốc Nhiệt Độ Sống Còn", en: "Critical Temperature Checkpoints", zh: "生死温控临界点" })}</span>
            </h5>

            <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-50 dark:border-forest-800">
              <span className="w-7 h-7 rounded-lg bg-rose-50 text-rose-700 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                88°
              </span>
              <div>
                <p className="font-bold text-xs text-forest-950 dark:text-cream-50">{tx({ vi: "Chưng cách thủy liu riu (85°C - 90°C)", en: "Gentle double-boiling (85°C–90°C)", zh: "隔水小火慢炖（85°C–90°C）" })}</p>
                <p className="text-[11px] text-charcoal-600 dark:text-forest-300">
                  {tx({ vi: "Không đun sôi sùng sục làm bay hơi tinh dầu carvacrol. Chưng 90 phút đến khi đường sánh óng.", en: "Avoid rolling boils that evaporate carvacrol oils. Simmer gently for ~90 minutes until glossy.", zh: "避免剧烈沸腾导致香芹酚等精油挥发，慢炖约 90 分钟至浓稠。" })}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-50 dark:border-forest-800">
              <span className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                45°
              </span>
              <div>
                <p className="font-bold text-xs text-forest-950 dark:text-cream-50">{tx({ vi: "Châm mật ong rừng (< 45°C)", en: "Stir in honey (< 45°C)", zh: "加入蜂蜜（< 45°C）" })}</p>
                <p className="text-[11px] text-charcoal-600 dark:text-forest-300">
                  {tx({ vi: "TUYỆT ĐỐI KHÔNG nấu sôi mật ong. Chờ siro nguội ấm tay mới khuấy mật ong. Lưu ý: không dùng mật ong cho trẻ dưới 12 tháng tuổi.", en: "NEVER boil honey. Let syrup cool warm before stirring in honey. Never give honey to infants under 12 months.", zh: "切勿煮沸蜂蜜，待糖浆温热后再拌入。注意：严禁给 12 个月以下婴儿食用蜂蜜。" })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
