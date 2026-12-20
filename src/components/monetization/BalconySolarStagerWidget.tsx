import React, { useState, useMemo } from 'react';
import { Compass, Sun, ShieldCheck, Layers, Coins } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import {
  simulateBalconyStaging,
  BalconyOrientation,
  BalconyStagerResult
} from '../../engines/monetization/BalconySolarStagerEngine.ts';
import { tx } from '../../utils/localeUtils.ts';

export const BalconySolarStagerWidget: React.FC = () => {
  const { isEn } = useLanguage();

  const [lengthMeters, setLengthMeters] = useState<number>(3.5);
  const [widthMeters, setWidthMeters] = useState<number>(1.2);
  const [floorLevel, setFloorLevel] = useState<number>(10);
  const [orientation, setOrientation] = useState<BalconyOrientation>('west');

  const simulation: BalconyStagerResult = useMemo(() => {
    return simulateBalconyStaging({
      lengthMeters,
      widthMeters,
      floorLevel,
      orientation,
      hasRoofCover: true,
    });
  }, [lengthMeters, widthMeters, floorLevel, orientation]);

  const orientationNames: Record<BalconyOrientation, { vi: string; en: string; zh: string }> = {
    east: { vi: 'Hướng Đông (Nắng Sáng Dịu)', en: 'East (Gentle Morning Sun)', zh: '朝东（柔和晨光）' },
    west: { vi: 'Hướng Tây (Nắng Chiều Gay Gắt)', en: 'West (Intense Afternoon Heat)', zh: '朝西（午后强光）' },
    south: { vi: 'Hướng Nam (Chan Hòa Cả Ngày)', en: 'South (Balanced Full Sun)', zh: '朝南（全天均衡光照）' },
    north: { vi: 'Hướng Bắc (Tán Xạ, Thiếu Nắng)', en: 'North (Indirect Low Light)', zh: '朝北（散射弱光）' },
  };

  return (
    <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-8 border border-forest-100 dark:border-forest-800 shadow-sm transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-forest-50 dark:border-forest-800/80">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-2 border border-blue-200 dark:border-blue-800">
            <Compass className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Bộ Mô Phỏng Không Gian & Ánh Sáng Ban Công", en: "Visual Balcony Solar Stager", zh: "阳台空间与光照模拟器" })}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: "Mô Phỏng 3 Tầng Tán & Tích Phân Ánh Sáng DLI", en: "3-Tier Canopy Allocation & DLI Simulator", zh: "3层冠层配置与 DLI 积分模拟" })}
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-700 dark:text-forest-200 mt-1">
            {tx({ vi: "Chọn hướng ban công, diện tích và tầng lầu để phân bổ đúng loại cây theo tầng nắng và kiểm tra tải trọng an toàn.", en: "Select orientation, dimensions, and floor level to allocate species and calculate load safety.", zh: "选择阳台朝向、面积和楼层，按光照层级分配植物并检查承重安全。" })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-forest-50 dark:border-forest-800">
        <div className="col-span-2 sm:col-span-1">
          <label className="text-xs font-bold text-forest-900 dark:text-cream-100 mb-1.5 block">
            {tx({ vi: "Hướng Ban Công", en: "Orientation", zh: "阳台朝向" })}
          </label>
          <select
            value={orientation}
            onChange={(e) => setOrientation(e.target.value as BalconyOrientation)}
            className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 bg-cream-50 dark:bg-charcoal-800 text-xs font-semibold text-forest-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-herbal-500"
          >
            <option value="east">{tx({ vi: "Hướng Đông (Nắng sáng)", en: "East (Morning sun)", zh: "朝东（晨光）" })}</option>
            <option value="west">{tx({ vi: "Hướng Tây (Nắng chiều)", en: "West (Afternoon sun)", zh: "朝西（西晒）" })}</option>
            <option value="south">{tx({ vi: "Hướng Nam (Đầy đủ nắng)", en: "South (Full sun)", zh: "朝南（全日照）" })}</option>
            <option value="north">{tx({ vi: "Hướng Bắc (Ít nắng)", en: "North (Low light)", zh: "朝北（弱光）" })}</option>
          </select>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-forest-900 dark:text-cream-100">
              {tx({ vi: "Chiều Dài", en: "Length", zh: "长度" })}
            </label>
            <span className="text-xs font-mono font-bold text-herbal-700 dark:text-herbal-300">
              {lengthMeters}m
            </span>
          </div>
          <input type="range" min="1.5" max="6.0" step="0.5" value={lengthMeters} onChange={(e) => setLengthMeters(Number(e.target.value))} className="w-full accent-herbal-600 h-2 bg-cream-200 dark:bg-charcoal-700 rounded-lg cursor-pointer" />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-forest-900 dark:text-cream-100">
              {tx({ vi: "Chiều Rộng", en: "Width", zh: "宽度" })}
            </label>
            <span className="text-xs font-mono font-bold text-herbal-700 dark:text-herbal-300">
              {widthMeters}m
            </span>
          </div>
          <input type="range" min="0.8" max="2.5" step="0.1" value={widthMeters} onChange={(e) => setWidthMeters(Number(e.target.value))} className="w-full accent-herbal-600 h-2 bg-cream-200 dark:bg-charcoal-700 rounded-lg cursor-pointer" />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-forest-900 dark:text-cream-100">
              {tx({ vi: "Tầng Lầu", en: "Floor Level", zh: "楼层" })}
            </label>
            <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
              {tx({ vi: `Tầng ${floorLevel}`, en: `Floor ${floorLevel}`, zh: `${floorLevel} 层` })}
            </span>
          </div>
          <input type="range" min="1" max="35" step="1" value={floorLevel} onChange={(e) => setFloorLevel(Number(e.target.value))} className="w-full accent-blue-600 h-2 bg-cream-200 dark:bg-charcoal-700 rounded-lg cursor-pointer" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-serif font-bold text-base text-forest-950 dark:text-cream-50 flex items-center gap-2">
              <Layers className="w-4 h-4 text-herbal-600" />
              <span>{tx({ vi: "Sơ Đồ Phân Bổ 3 Tầng Sinh Thái", en: "3-Tier Ecological Staging", zh: "3层生态配置图" })}</span>
            </h4>
            <span className="text-xs font-bold font-mono text-charcoal-600 dark:text-forest-300 bg-cream-100 dark:bg-charcoal-800 px-2.5 py-1 rounded-lg">
              {tx({ vi: `Sức chứa: ${simulation.totalPotCapacity} chậu (~${simulation.usableAreaM2}m²)`, en: `Capacity: ${simulation.totalPotCapacity} pots (~${simulation.usableAreaM2}m²)`, zh: `容量：${simulation.totalPotCapacity} 盆 (~${simulation.usableAreaM2}m²)` })}
            </span>
          </div>

          <div className="space-y-3">
            {simulation.plantLayers.map((layer, idx) => {
              const bgColors = [
                'bg-amber-50/80 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800',
                'bg-herbal-50/80 dark:bg-herbal-950/40 border-herbal-200 dark:border-herbal-800',
                'bg-blue-50/80 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800',
              ];
              const tagColors = [
                'text-amber-800 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-900/60',
                'text-herbal-800 dark:text-herbal-300 bg-herbal-100/80 dark:bg-herbal-900/60',
                'text-blue-800 dark:text-blue-300 bg-blue-100/80 dark:bg-blue-900/60',
              ];

              return (
                <div key={idx} className={`p-4 rounded-2xl border ${bgColors[idx]} transition`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <span className="font-bold text-xs sm:text-sm text-forest-950 dark:text-cream-50">
                      {isEn ? layer.layerTitleEn : layer.layerTitleVi}
                    </span>
                    <span className={`text-[11px] font-bold font-mono px-2 py-0.5 rounded-md ${tagColors[idx]}`}>
                      {layer.dliRequirement} ({layer.potCapacityCount} {tx({ vi: "chậu", en: "pots", zh: "盆" })})
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {(isEn ? layer.recommendedSpeciesEn : layer.recommendedSpeciesVi).map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-charcoal-900 text-xs font-semibold text-charcoal-800 dark:text-forest-200 border border-forest-100 dark:border-forest-800 shadow-2xs"
                      >
                        🌿 {spec}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5 uppercase">
                <Sun className="w-4 h-4 text-amber-600" />
                <span>{tx({ vi: "Tích Phân Ánh Sáng (DLI)", en: "Daily Light Integral (DLI)", zh: "每日光照积分 (DLI)" })}</span>
              </span>
              <span className="text-base font-bold font-mono text-amber-950 dark:text-amber-100">
                {simulation.estimatedDliDaily} mol/m²/{tx({ vi: "ngày", en: "day", zh: "天" })}
              </span>
            </div>
            <p className="text-xs text-charcoal-700 dark:text-forest-200 leading-relaxed mt-1">
              {tx({
                vi: `Đón ~${simulation.directSunlightHoursDaily} giờ nắng/ngày (${orientationNames[orientation].vi}).`,
                en: `Receives ~${simulation.directSunlightHoursDaily} hrs direct sun/day (${orientationNames[orientation].en}).`,
                zh: `每日约接收 ${simulation.directSunlightHoursDaily} 小时直射光（${orientationNames[orientation].zh}）。`,
              })}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-forest-900 dark:text-cream-100 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-herbal-600" />
                <span>{tx({ vi: "Tải Trọng Sàn Ban Công", en: "Structural Load Safety", zh: "阳台楼板承重安全" })}</span>
              </span>
              <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded-md ${
                simulation.isLoadSafe
                  ? 'bg-herbal-50 text-herbal-700 border border-herbal-200'
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}>
                {simulation.structuralLoadKgPerM2} kg/m² ({simulation.isLoadSafe ? tx({ vi: "An toàn", en: "Safe", zh: "安全" }) : tx({ vi: "Quá tải", en: "Overload", zh: "超载" })})
              </span>
            </div>
            <p className="text-[11px] text-charcoal-600 dark:text-forest-300">
              {tx({
                vi: "Tiêu chuẩn an toàn căn hộ: dưới 150 kg/m². Khung kệ ôm tường không làm võng ban công.",
                en: "Always verify your building's structural load limit and place wall-hugging racks over load-bearing beams.",
                zh: "请务必核实楼宇结构承重限值，将靠墙花架置于承重梁上方以确保安全。",
              })}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-forest-900 text-white space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-herbal-300 uppercase flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Dự Toán Setup Trọn Gói", en: "Turnkey Kit Budget", zh: "一站式套件预算" })}</span>
              </span>
              <span className="text-base font-bold font-mono text-cream-50">
                {simulation.setupCostEstimate.totalVnd.toLocaleString('vi-VN')} VND
              </span>
            </div>

            <div className="text-[11px] space-y-1 text-forest-200/90 border-t border-forest-800 pt-2">
              <div className="flex justify-between">
                <span>{tx({ vi: "Kệ sắt module 3 tầng chịu lực:", en: "3-tier modular steel rack:", zh: "3层模块化承重钢架：" })}</span>
                <span className="font-mono">{simulation.setupCostEstimate.shelvingFrameVnd.toLocaleString('vi-VN')} VND</span>
              </div>
              <div className="flex justify-between">
                <span>{tx({ vi: `${simulation.totalPotCapacity} chậu tự dưỡng đáy composite:`, en: `${simulation.totalPotCapacity} self-watering planters:`, zh: `${simulation.totalPotCapacity} 个自浇水复合底花盆：` })}</span>
                <span className="font-mono">{simulation.setupCostEstimate.selfWateringPlantersVnd.toLocaleString('vi-VN')} VND</span>
              </div>
              <div className="flex justify-between">
                <span>{tx({ vi: "Bộ hẹn giờ tưới nhỏ giọt tự động:", en: "Automated drip timer kit:", zh: "自动滴灌定时套件：" })}</span>
                <span className="font-mono">{simulation.setupCostEstimate.dripTimerKitVnd.toLocaleString('vi-VN')} VND</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
