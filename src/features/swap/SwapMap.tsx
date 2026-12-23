import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { SwapOffer } from '../../types/index.ts';
import { resolveSwapPlace } from '../../engines/swap/swapEngine.ts';
import { tx } from '../../utils/localeUtils.ts';
import { MUTED } from '../calendar/shared.tsx';
import { placeText, TYPE_UI } from './shared.tsx';

const VIETNAM: L.LatLngBoundsLiteral = [
  [8.5, 102.5],
  [23.3, 109.5],
];

/** Mỗi quận hoặc tỉnh một ghim, ghi số tin ở đó. Nội dung người dùng gõ được đưa vào bằng textContent */
const SwapMap: React.FC<{ offers: SwapOffer[]; onOpen: (offer: SwapOffer) => void }> = ({ offers, onOpen }) => {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const pins = useRef<L.LayerGroup | null>(null);
  const open = useRef(onOpen);
  open.current = onOpen;

  useEffect(() => {
    if (!box.current) return;
    const m = L.map(box.current, { scrollWheelZoom: false }).fitBounds(VIETNAM);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 13,
    }).addTo(m);
    pins.current = L.layerGroup().addTo(m);
    map.current = m;
    return () => {
      m.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    const m = map.current;
    const layer = pins.current;
    if (!m || !layer) return;
    layer.clearLayers();
    const places = new Map<string, { at: [number, number]; items: SwapOffer[] }>();
    for (const o of offers) {
      const { lat, lng } = resolveSwapPlace(o.location_name, o.region_zone);
      const key = `${lat},${lng}`;
      places.set(key, { at: [lat, lng], items: [...(places.get(key)?.items || []), o] });
    }
    for (const { at, items } of places.values()) {
      const types = new Set(items.map((o) => o.offer_type));
      const color = types.size === 1 ? TYPE_UI[items[0].offer_type].pin : '#0f2e1e';
      const label = tx({ vi: `${placeText(items[0])}: ${items.length} tin`, en: `${placeText(items[0])}: ${items.length} listings`, zh: `${placeText(items[0])}：${items.length} 条` });
      const marker = L.marker(at, {
        title: label,
        alt: label,
        icon: L.divIcon({
          className: '',
          iconSize: [40, 40],
          html: `<span style="display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:${color};color:#fff;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35);font:700 15px/1 sans-serif">${items.length}</span>`,
        }),
      });
      const list = document.createElement('div');
      list.style.cssText = 'display:grid;gap:4px;max-height:220px;overflow:auto;min-width:200px';
      for (const o of items) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = `${TYPE_UI[o.offer_type].label()}: ${o.plant_name}`;
        b.style.cssText = 'text-align:left;padding:10px 8px;border-radius:8px;font:600 14px/1.35 inherit;color:#0f2e1e;background:#f2f8f4';
        b.addEventListener('click', () => open.current(o));
        list.append(b);
      }
      marker.bindPopup(list);
      layer.addLayer(marker);
    }
    const points = [...places.values()].map((p) => p.at);
    if (points.length) m.fitBounds(points, { padding: [60, 60], maxZoom: 9 });
    else m.fitBounds(VIETNAM);
  }, [offers]);

  return (
    <div className="space-y-3">
      <div
        ref={box}
        role="region"
        aria-label={tx({ vi: 'Bản đồ tin trao đổi cây', en: 'Map of swap listings', zh: '交换信息地图' })}
        className="relative z-0 h-[420px] w-full overflow-hidden rounded-3xl border border-forest-100 dark:border-white/10 sm:h-[520px]"
      />
      <p className={`text-sm ${MUTED}`}>
        {tx({
          vi: 'Số trên ghim là số tin ở khu vực đó. Ghim đặt ở giữa quận hoặc tỉnh, không phải nhà của người đăng.',
          en: 'The number on a pin is how many listings are in that area. Pins sit at the centre of the district or province, never at someone’s home.',
          zh: '圆点中的数字是该地区的信息数量。圆点位于区县或省的中心，不是发布者的住址。',
        })}
      </p>
    </div>
  );
};

export default SwapMap;
