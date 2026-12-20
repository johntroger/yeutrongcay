import React, { useState, useMemo } from 'react';
import { Cpu, Zap, CheckCircle2, Coins } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import {
  calculateSmartIrrigationSolar,
  SmartIrrigationResult
} from '../../engines/monetization/SmartIrrigationSolarEngine.ts';
import { tx } from '../../utils/localeUtils.ts';

export const SmartIrrigationSolarWidget: React.FC = () => {
  const { isEn } = useLanguage();

  const [totalPots, setTotalPots] = useState<number>(16);
  const [balconyLength, setBalconyLength] = useState<number>(3.5);
  const [waterDemand, setWaterDemand] = useState<'low_succulent' | 'medium_herbal' | 'high_vegetable'>('medium_herbal');

  const sizing: SmartIrrigationResult = useMemo(() => {
    return calculateSmartIrrigationSolar({
      totalPots,
      balconyLengthMeters: balconyLength,
      plantWaterDemand: waterDemand,
    });
  }, [totalPots, balconyLength, waterDemand]);

  return (
    <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-8 border border-forest-100 dark:border-forest-800 shadow-sm transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-forest-50 dark:border-forest-800/80">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-2 border border-blue-200 dark:border-blue-800">
            <Cpu className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Định Cỡ Tưới Nhỏ Giọt & Năng Lượng Mặt Trời", en: "Smart Irrigation & Solar Sizer", zh: "智能灌溉与太阳能配置" })}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: "Hệ Thống Tưới Thông Minh IoT & Điện Mặt Trời Độc Lập", en: "IoT Solar Micro-Grid & Automated Drip Calculator", zh: "物联网太阳能微电网与自动滴灌计算器" })}
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-700 dark:text-forest-200 mt-1">
            {tx({ vi: "Tính toán chính xác kích thước tấm pin Solar, bình ắc quy dự phòng 3 ngày mưa và cấu hình chân cắm ESP32.", en: "Calculate daily water hydraulics, ESP32 deep-sleep energy load, and solar panel/battery sizing.", zh: "精确计算太阳能电池板、3天阴雨备用电池及ESP32功耗负载。" })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-b border-forest-50 dark:border-forest-800">
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-forest-900 dark:text-cream-100">
              {tx({ vi: "Số Lượng Chậu Cây", en: "Total Pot Count", zh: "花盆总数" })}
            </label>
            <span className="text-xs font-mono font-bold text-herbal-700 dark:text-herbal-300 bg-herbal-50 dark:bg-herbal-950/60 px-2 py-0.5 rounded-md border border-herbal-200 dark:border-herbal-800">
              {totalPots} {tx({ vi: "chậu", en: "pots", zh: "盆" })}
            </span>
          </div>
          <input
            type="range"
            min="6"
            max="40"
            step="2"
            value={totalPots}
            onChange={(e) => setTotalPots(Number(e.target.value))}
            className="w-full accent-herbal-600 h-2 bg-cream-200 dark:bg-charcoal-700 rounded-lg cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-forest-900 dark:text-cream-100">
              {tx({ vi: "Chiều Dài Ban Công (Đường Ống)", en: "Tubing Run Length", zh: "阳台管道长度" })}
            </label>
            <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-800">
              {balconyLength} {tx({ vi: "mét", en: "m", zh: "米" })}
            </span>
          </div>
          <input
            type="range"
            min="1.5"
            max="10.0"
            step="0.5"
            value={balconyLength}
            onChange={(e) => setBalconyLength(Number(e.target.value))}
            className="w-full accent-blue-600 h-2 bg-cream-200 dark:bg-charcoal-700 rounded-lg cursor-pointer"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-forest-900 dark:text-cream-100 mb-1.5 block">
            {tx({ vi: "Loại Cây Trồng", en: "Plant Water Demand", zh: "植物需水量" })}
          </label>
          <select
            value={waterDemand}
            onChange={(e) => setWaterDemand(e.target.value as 'low_succulent' | 'medium_herbal' | 'high_vegetable')}
            className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 bg-cream-50 dark:bg-charcoal-800 text-xs font-semibold text-forest-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-herbal-500"
          >
            <option value="low_succulent">{tx({ vi: "Sen đá, xương rồng (Ít nước)", en: "Succulents & cacti (Low water)", zh: "多肉与仙人掌 (低需水)" })}</option>
            <option value="medium_herbal">{tx({ vi: "Thảo dược, cây thuốc (Vừa phải)", en: "Herbs & medicinal plants (Medium)", zh: "草药与药用植物 (中需水)" })}</option>
            <option value="high_vegetable">{tx({ vi: "Rau ăn lá, cây ăn quả (Nhiều nước)", en: "Leafy greens & fruit trees (High)", zh: "叶菜与果树 (高需水)" })}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        <div className="lg:col-span-7 space-y-4">
          <h4 className="font-serif font-bold text-base text-forest-950 dark:text-cream-50 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-600" />
            <span>{tx({ vi: "Sơ Đồ Kết Nối Điện Mặt Trời & Thủy Lực Tự Động", en: "Solar Power & Automated Drip Wiring Diagram", zh: "太阳能供电与自动滴灌接线示意图" })}</span>
          </h4>

          <div className="p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-800/60 border border-forest-100 dark:border-forest-800">
            <svg viewBox="0 0 500 160" className="w-full h-auto text-xs">
              <rect x="15" y="30" width="90" height="90" rx="8" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="2" />
              <text x="60" y="70" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="10">{tx({ vi: "Pin Solar", en: "Solar Panel", zh: "太阳能板" })}</text>
              <text x="60" y="85" textAnchor="middle" fill="#93C5FD" fontWeight="bold" fontSize="12">{sizing.solarPanelWattageRecommendation}W</text>

              <line x1="105" y1="75" x2="145" y2="75" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />

              <rect x="145" y="45" width="80" height="60" rx="8" fill="#15803D" stroke="#22C55E" strokeWidth="2" />
              <text x="185" y="72" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="9">{tx({ vi: "Sạc PWM 10A", en: "PWM 10A Charger", zh: "PWM 10A 充电器" })}</text>
              <text x="185" y="86" textAnchor="middle" fill="#BBF7D0" fontSize="8">{tx({ vi: "Bảo vệ nạp/xả", en: "Charge/discharge guard", zh: "充放电保护" })}</text>

              <line x1="185" y1="105" x2="185" y2="125" stroke="#EF4444" strokeWidth="2" />
              <rect x="145" y="125" width="80" height="30" rx="4" fill="#374151" stroke="#9CA3AF" />
              <text x="185" y="143" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">{tx({ vi: "Ắc quy 12V", en: "Battery 12V", zh: "蓄电池 12V" })} {sizing.batteryCapacityAhRecommendation}Ah</text>

              <line x1="225" y1="75" x2="265" y2="75" stroke="#10B981" strokeWidth="2" />

              <rect x="265" y="45" width="95" height="60" rx="8" fill="#4338CA" stroke="#6366F1" strokeWidth="2" />
              <text x="312" y="70" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="9">IoT ESP32 Node</text>
              <text x="312" y="84" textAnchor="middle" fill="#C7D2FE" fontSize="8">{tx({ vi: "Cảm biến ẩm đất", en: "Soil moisture sensor", zh: "土壤湿度传感器" })}</text>

              <line x1="360" y1="75" x2="400" y2="75" stroke="#06B6D4" strokeWidth="2" />

              <rect x="400" y="45" width="85" height="60" rx="8" fill="#0E7490" stroke="#06B6D4" strokeWidth="2" />
              <text x="442" y="70" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="9">{tx({ vi: "Bơm 12V DC", en: "12V DC Pump", zh: "12V 直流水泵" })}</text>
              <text x="442" y="84" textAnchor="middle" fill="#CFFAFE" fontSize="8">{sizing.pumpRuntimeMinutesDaily} {tx({ vi: "phút/ngày", en: "min/day", zh: "分钟/天" })}</text>
            </svg>
          </div>

          <div className="space-y-1.5 text-xs">
            <span className="font-bold text-forest-900 dark:text-cream-100 uppercase tracking-wider block">
              {tx({ vi: "Bản Đồ Chân Cắm ESP32 Chuẩn:", en: "Standard ESP32 GPIO Pinout:", zh: "标准 ESP32 GPIO 引脚映射：" })}
            </span>
            {sizing.esp32PinoutGuide.map((pin, pIdx) => (
              <div key={pIdx} className="p-2.5 rounded-xl bg-white dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800 flex items-start gap-2">
                <span className="font-mono font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded text-[11px] shrink-0">
                  {pin.pinName}
                </span>
                <span className="text-charcoal-700 dark:text-forest-200 text-[11px]">
                  <strong>{pin.component}</strong>: {isEn ? pin.functionEn : pin.functionVi}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800">
              <span className="text-[11px] text-blue-900 dark:text-blue-300 font-semibold block">{tx({ vi: "Nước Cần Tưới/Ngày", en: "Daily Water Needed", zh: "每日需水量" })}</span>
              <p className="text-lg font-bold font-mono text-blue-950 dark:text-blue-100 mt-0.5">
                {sizing.dailyWaterRequirementLiters} <span className="text-xs font-normal">{tx({ vi: "Lít/ngày", en: "L/day", zh: "升/天" })}</span>
              </p>
              <span className="text-[10px] text-blue-700 dark:text-blue-400">{tx({ vi: "Tiết kiệm 55% nước", en: "Saves ~55% water", zh: "约节水 55%" })}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
              <span className="text-[11px] text-amber-900 dark:text-amber-300 font-semibold block">{tx({ vi: "Tấm Pin Năng Lượng", en: "Solar Panel Size", zh: "太阳能板功率" })}</span>
              <p className="text-lg font-bold font-mono text-amber-950 dark:text-amber-100 mt-0.5">
                {sizing.solarPanelWattageRecommendation} W
              </p>
              <span className="text-[10px] text-amber-700 dark:text-amber-400">{tx({ vi: "Bình ắc quy", en: "Battery", zh: "蓄电池" })} {sizing.batteryCapacityAhRecommendation}Ah</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-forest-900 dark:text-cream-50 uppercase flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-amber-600" />
                <span>{tx({ vi: "Bảng Kê Vật Tư Tự Ráp (BOM)", en: "DIY Bill of Materials (BOM)", zh: "DIY 物料清单 (BOM)" })}</span>
              </span>
              <span className="text-xs font-bold font-mono text-herbal-700 dark:text-herbal-300">
                {tx({ vi: "Tổng:", en: "Total:", zh: "总计：" })} {sizing.totalKitCostVnd.toLocaleString('vi-VN')} VND
              </span>
            </div>

            <div className="divide-y divide-forest-50 dark:divide-forest-700/60 text-xs">
              {sizing.billOfMaterials.map((item, bIdx) => (
                <div key={bIdx} className="py-2 flex justify-between items-center text-[11px]">
                  <span className="text-charcoal-700 dark:text-forest-200 pr-2">
                    {isEn ? item.itemEn : item.itemVi}
                  </span>
                  <span className="font-mono font-semibold shrink-0 text-forest-950 dark:text-cream-50">
                    {item.estimatedCostVnd.toLocaleString('vi-VN')} VND
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-forest-900 text-white text-xs">
            <p className="text-herbal-300 font-bold mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-herbal-400" />
              <span>{tx({ vi: "Chống Ăn Mòn Điện Phân:", en: "Anti-Corrosion Tip:", zh: "防电解腐蚀提示：" })}</span>
            </p>
            <p className="text-forest-200 leading-relaxed text-[11px]">
              {tx({ vi: "Bắt buộc dùng cảm biến độ ẩm điện dung (Capacitive v1.2) bọc sơn chống thấm. Tuyệt đối không dùng cảm biến điện trở chân trần sẽ bị rỉ sét mục gãy sau 2 tuần cắm trong đất ẩm!", en: "Always use waterproof-coated capacitive soil sensors (v1.2). Avoid exposed resistive probes—they corrode within weeks in moist potting mix.", zh: "请务必使用防水涂层的电容式土壤湿度传感器 (v1.2)。避免使用裸露金属电阻探头，以免在潮湿基质中迅速腐蚀。" })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
