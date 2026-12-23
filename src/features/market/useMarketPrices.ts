import { useEffect, useState } from 'react';
import { isMarketData, type MarketData } from '../../engines/market/priceEngine.ts';

let cached: Promise<MarketData> | null = null;

async function getJson(url: string): Promise<MarketData> {
  const res = await fetch(url);
  const data: unknown = res.ok ? await res.json() : null;
  if (!isMarketData(data)) throw new Error(`Bad market data: ${url}`);
  return data;
}

const load = () =>
  (cached ??= getJson('/api/market_prices.php')
    .catch(() => getJson('/market/prices-seed.json'))
    .catch((e) => {
      cached = null;
      throw e;
    }));

export function useMarketPrices(): { data: MarketData | null; failed: boolean; retry: () => void } {
  const [data, setData] = useState<MarketData | null>(null);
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
  }, [attempt]);
  return { data, failed, retry: () => setAttempt((n) => n + 1) };
}
