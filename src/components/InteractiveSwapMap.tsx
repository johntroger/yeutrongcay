import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { SwapOffer } from '../types/index.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { ShieldCheck, MapPin, Navigation } from 'lucide-react';
import { getFuzzedH8Coordinates, normalizeSwapImage } from '../engines/swap/swapEngine.ts';
import { tx } from '../utils/localeUtils.ts';

function escapeHtml(raw: string | undefined | null): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getFuzzedCoordinates(
  location: string,
  region: 'north' | 'central' | 'south',
  index: number
): [number, number] {
  return getFuzzedH8Coordinates(location, region, index);
}

interface InteractiveSwapMapProps {
  offers: SwapOffer[];
  onSelectOffer?: (offerId: string) => void;
  selectedRegion?: 'all' | 'north' | 'central' | 'south';
}

export const InteractiveSwapMap: React.FC<InteractiveSwapMapProps> = ({
  offers,
  onSelectOffer,
  selectedRegion = 'all',
}) => {
  const { isEn } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const [activeStationCount, setActiveStationCount] = useState(0);

  // Khởi tạo bản đồ Leaflet
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const initialMap = L.map(mapContainerRef.current, {
        center: [16.0544, 107.8],
        zoom: 6,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
      }).addTo(initialMap);

      const markersGroup = L.layerGroup().addTo(initialMap);
      markersLayerRef.current = markersGroup;
      mapInstanceRef.current = initialMap;

      // Đảm bảo kích thước container được tính đúng khi bật/tắt panel hoặc chuyển tab
      setTimeout(() => {
        initialMap.invalidateSize();
      }, 150);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markersLayerRef.current = null;
      }
    };
  }, []);

  // Cập nhật ghim (markers) khi danh sách offers hoặc vùng thay đổi
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();
    setActiveStationCount(offers.length);

    offers.forEach((offer) => {
      const coords = getFuzzedH8Coordinates(offer.location_name, offer.region_zone, offer.id);
      const isFulfilled =
        offer.fulfillment_status === 'fulfilled' || (offer.quantity_available ?? 1) <= 0;

      const markerColor = isFulfilled
        ? '#64748b'
        : offer.offer_type === 'giveaway'
        ? '#059669'
        : offer.offer_type === 'exchange'
        ? '#2563eb'
        : '#d97706';

      const markerEmoji = isFulfilled
        ? '✓'
        : offer.offer_type === 'giveaway'
        ? '🎁'
        : offer.offer_type === 'exchange'
        ? '🔄'
        : '🔍';

      const customIcon = L.divIcon({
        className: 'custom-swap-marker',
        html: `
          <div style="
            background-color: ${markerColor};
            width: 34px;
            height: 34px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            border: 2px solid #ffffff;
            cursor: pointer;
            transition: transform 0.2s ease;
          ">
            <span style="transform: rotate(45deg); font-size: 14px; color: #fff; font-weight: bold;">${markerEmoji}</span>
          </div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -32],
      });

      const marker = L.marker(coords, { icon: customIcon });

      const offerTypeLabel =
        offer.offer_type === 'giveaway'
          ? tx({ vi: "🎁 Tặng Miễn Phí (0đ)", en: "🎁 Free Giveaway", zh: "🎁 免费赠送 (¥0)" })
          : offer.offer_type === 'exchange'
          ? tx({ vi: "🔄 Trao Đổi Cây", en: "🔄 Plant Swap", zh: "🔄 植物交换站" })
          : tx({ vi: "🔍 Cần Tìm Giống", en: "🔍 Seeking Variety", zh: "🔍 寻找品种" });

      const safeImgUrl = normalizeSwapImage(offer.image_url);
      const isLogoImg = safeImgUrl.includes('logo.jpg') || safeImgUrl.includes('logo-sharpened.png');

      const safePlantName = escapeHtml(offer.plant_name);
      const safeLocation = escapeHtml(offer.location_name);
      const safeItemType = escapeHtml(offer.item_type);
      const safeUserName = escapeHtml(offer.user_name);
      const safeOfferId = escapeHtml(offer.id);
      const qtyAvail = offer.quantity_available ?? 1;
      const qtyTotal = offer.quantity_total ?? Math.max(1, qtyAvail);

      const popupHtml = `
        <div style="font-family: inherit; min-width: 210px; max-width: 245px; padding: 2px;">
          <div style="position: relative; width: 100%; height: 110px; border-radius: 12px; overflow: hidden; margin-bottom: 8px; ${isLogoImg ? 'background: #ffffff; display: flex; align-items: center; justify-content: center; padding: 6px; border: 1px solid #e5e7eb;' : 'background: #143521;'}">
            <img src="${escapeHtml(safeImgUrl)}" alt="${safePlantName}" style="width: 100%; height: 100%; object-fit: ${isLogoImg ? 'contain' : 'cover'};" onerror="this.src='/logo.jpg'; this.style.objectFit='contain'; if(this.parentElement) { this.parentElement.style.background='#ffffff'; this.parentElement.style.padding='6px'; }" />
            <span style="position: absolute; top: 6px; left: 6px; background: rgba(0,0,0,0.75); color: #fff; font-size: 10px; font-weight: bold; padding: 2px 8px; border-radius: 99px;">
              ${offerTypeLabel}
            </span>
          </div>
          <h4 style="margin: 0 0 4px 0; font-size: 13px; font-weight: bold; color: #1e3a27; line-height: 1.3;">
            ${safePlantName}
          </h4>
          <p style="margin: 0 0 4px 0; font-size: 11px; color: #059669; font-weight: 600;">
            📍 ${safeLocation}
          </p>
          <p style="margin: 0 0 8px 0; font-size: 10px; color: #4b5563;">
            ${safeItemType} • ${isFulfilled ? (tx({ vi: "Đã hết suất", en: "Fulfilled", zh: "已兑完" })) : `${tx({ vi: "Còn", en: "Available", zh: "剩余" })} ${qtyAvail}/${qtyTotal}`} • ${safeUserName}
          </p>
          <button id="btn-view-offer-${safeOfferId}" style="
            width: 100%;
            background: #143521;
            color: #ffffff;
            border: none;
            padding: 7px 12px;
            border-radius: 8px;
            font-size: 11px;
            font-weight: 600;
            cursor: pointer;
          ">
            ${tx({ vi: "Xem Chi Tiết & Nhận Giống →", en: "View Details & Request →", zh: "查看详情与申请 →" })}
          </button>
        </div>
      `;

      marker.bindPopup(popupHtml);

      marker.on('popupopen', () => {
        const btn = document.getElementById(`btn-view-offer-${offer.id}`);
        if (btn) {
          btn.onclick = () => {
            if (onSelectOffer) {
              onSelectOffer(offer.id);
            } else {
              const el = document.getElementById(`swap-offer-${offer.id}`);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }
          };
        }
      });

      markersLayer.addLayer(marker);
    });

    if (selectedRegion === 'north') {
      map.flyTo([21.0285, 105.8542], 9, { duration: 0.9 });
    } else if (selectedRegion === 'central') {
      map.flyTo([15.2, 108.3], 7, { duration: 0.9 });
    } else if (selectedRegion === 'south') {
      map.flyTo([10.55, 106.45], 9, { duration: 0.9 });
    } else {
      map.flyTo([16.0544, 107.8], 6, { duration: 0.9 });
    }
  }, [offers, selectedRegion, isEn, onSelectOffer]);

  const handleFlyTo = (region: 'all' | 'north' | 'central' | 'south') => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (region === 'north') {
      map.flyTo([21.0285, 105.8542], 9, { duration: 1.1 });
    } else if (region === 'central') {
      map.flyTo([15.2, 108.3], 7, { duration: 1.1 });
    } else if (region === 'south') {
      map.flyTo([10.55, 106.45], 9, { duration: 1.1 });
    } else {
      map.flyTo([16.0544, 107.8], 6, { duration: 1.1 });
    }
  };

  const clusterStats = React.useMemo(() => {
    const north = offers.filter((o) => o.region_zone === 'north').length;
    const central = offers.filter((o) => o.region_zone === 'central').length;
    const south = offers.filter((o) => o.region_zone === 'south').length;
    return { north, central, south, total: offers.length };
  }, [offers]);

  return (
    <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 sm:p-5 border border-forest-100 dark:border-slate-800 shadow-sm space-y-3.5 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-forest-50 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <h3 className="font-serif font-bold text-base sm:text-lg text-forest-950 dark:text-cream-50 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>{tx({ vi: "Bản Đồ Số Trạm Đổi Cây 63 Tỉnh/Thành", en: "Interactive 63-Province Plant Swap Map", zh: "全国 63 省市互动植物交换站地图" })}</span>
            </h3>
          </div>
          <p className="text-xs text-forest-700 dark:text-slate-300 mt-0.5">
            {isEn
              ? `Synced with filters: displaying ${activeStationCount} exchange stations.`
              : `Đồng bộ theo bộ lọc: đang hiển thị ${activeStationCount} điểm hẹn chia sẻ giống.`}
          </p>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-semibold text-gray-500 dark:text-slate-400 hidden sm:inline mr-1">
            <Navigation className="w-3 h-3 inline mr-1" />
            {tx({ vi: "Phóng tới:", en: "Zoom:", zh: "缩放至：" })}
          </span>
          <button
            type="button"
            onClick={() => handleFlyTo('north')}
            className="px-2.5 py-1 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-slate-700 text-forest-900 dark:text-cream-100 text-xs font-medium border border-forest-200 dark:border-slate-700 transition flex items-center gap-1.5"
          >
            <span>{tx({ vi: "Bắc", en: "North", zh: "越南北部" })}</span>
            <span className="px-1.5 py-0.2 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">{clusterStats.north}</span>
          </button>
          <button
            type="button"
            onClick={() => handleFlyTo('central')}
            className="px-2.5 py-1 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-slate-700 text-forest-900 dark:text-cream-100 text-xs font-medium border border-forest-200 dark:border-slate-700 transition flex items-center gap-1.5"
          >
            <span>{tx({ vi: "Trung", en: "Central", zh: "越南中部" })}</span>
            <span className="px-1.5 py-0.2 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 text-[10px] font-bold">{clusterStats.central}</span>
          </button>
          <button
            type="button"
            onClick={() => handleFlyTo('south')}
            className="px-2.5 py-1 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-slate-700 text-forest-900 dark:text-cream-100 text-xs font-medium border border-forest-200 dark:border-slate-700 transition flex items-center gap-1.5"
          >
            <span>{tx({ vi: "Nam", en: "South", zh: "越南南部" })}</span>
            <span className="px-1.5 py-0.2 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[10px] font-bold">{clusterStats.south}</span>
          </button>
          <button
            type="button"
            onClick={() => handleFlyTo('all')}
            className="px-2.5 py-1 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-medium hover:bg-forest-800 dark:hover:bg-emerald-500 transition flex items-center gap-1.5"
          >
            <span>{tx({ vi: "Toàn Quốc", en: "All Vietnam", zh: "全国" })}</span>
            <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-white text-[10px] font-bold">{clusterStats.total}</span>
          </button>
        </div>
      </div>

      <div className="relative w-full h-[320px] sm:h-[380px] rounded-2xl overflow-hidden border border-forest-100 dark:border-slate-800 shadow-inner z-0">
        <div ref={mapContainerRef} className="w-full h-full" />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1 text-xs text-forest-700 dark:text-slate-300">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-600 border border-white shadow-xs" />
            <span>{tx({ vi: "Tặng Miễn Phí (0đ)", en: "Free Giveaway ($0)", zh: "免费赠送 (¥0)" })}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-600 border border-white shadow-xs" />
            <span>{tx({ vi: "Trao Đổi Cây", en: "Direct Exchange", zh: "直接交换" })}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-600 border border-white shadow-xs" />
            <span>{tx({ vi: "Cần Tìm Giống", en: "Seeking Variety", zh: "寻找品种" })}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-slate-500 border border-white shadow-xs" />
            <span>{tx({ vi: "Đã hết suất", en: "Fulfilled", zh: "已兑完" })}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-forest-600 dark:text-slate-400 text-[11px]">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>
            {tx({ vi: "Chuẩn bảo mật H8: Tọa độ đã làm mờ theo tâm Quận/Huyện—tuyệt đối không lưu GPS nhà riêng.", en: "Privacy Standard H8: Pin locations are fuzzed to district centers—no private home GPS stored.", zh: "H8 隐私标准：定位已模糊至区县中心，绝不存储私人家庭 GPS。" })}
          </span>
        </div>
      </div>
    </div>
  );
};
