import { useEffect, useState } from 'react';
import { isMarketData, type MarketData } from '../../engines/market/priceEngine.ts';
import { isWorldData, type WorldData } from '../../engines/market/worldEngine.ts';

/** Lấy từ API, hỏng thì dùng bản lưu kèm trong mã nguồn. Tải một lần cho cả phiên */
function makeLoader<T>(api: string, seed: string, isValid: (v: unknown) => v is T): () => Promise<T> {
  let cached: Promise<T> | null = null;
  const getJson = async (url: string): Promise<T> => {
    const res = await fetch(url);
    const data: unknown = res.ok ? await res.json() : null;
    if (!isValid(data)) throw new Error(`Bad market data: ${url}`);
    return data;
  };
  return () =>
    (cached ??= getJson(api)
      .catch(() => getJson(seed))
      .catch((e) => {
        cached = null;
        throw e;
      }));
}

interface Loaded<T> {
  data: T | null;
  failed: boolean;
  retry: () => void;
}

function useLoader<T>(load: () => Promise<T>): Loaded<T> {
  const [data, setData] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let alive = true;
    setFailed(false);
    load().then(
      (d) => alive && setData(d),
      () => alive && setFailed(true),
    );
    return () => {
      alive = false;
    };
  }, [attempt, load]);
  return { data, failed, retry: () => setAttempt((n) => n + 1) };
}

export const loadPrices = makeLoader('/api/market_prices.php', '/market/prices-seed.json', isMarketData);
export const loadWorld = makeLoader('/api/market_world.php', '/market/world-seed.json', isWorldData);

export const useMarketPrices = (): Loaded<MarketData> => useLoader(loadPrices);
export const useWorldPrices = (): Loaded<WorldData> => useLoader(loadWorld);
