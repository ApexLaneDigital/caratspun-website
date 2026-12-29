'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, Gem, LoaderCircle, Sparkles } from 'lucide-react';
import { EMPTY_MARKET_RATES, subscribeToMarketRates } from '@/services/marketRates';

type RateKind = 'gold' | 'silver' | 'diamond';
type RateData = { pricePerGram?: number; pricePerCarat?: number; currency?: string; purity?: string; source?: string; updatedAt?: string; checkedAt?: string; status?: string; statusNote?: string; lastError?: string };

const config = {
  gold: { title: 'Gold Live Rate', subtitle: '24K gold price', unit: 'gram', Icon: Sparkles, staleAfter: 45 * 60 * 1000 },
  silver: { title: 'Silver Live Rate', subtitle: 'Silver spot price', unit: 'gram', Icon: Sparkles, staleAfter: 45 * 60 * 1000 },
  diamond: { title: 'Diamond Live Rate', subtitle: '1 ct · G / VS2 · round benchmark', unit: 'carat', Icon: Gem, staleAfter: 48 * 60 * 60 * 1000 },
} as const;

function formatPrice(value: number) {
  return new Intl.NumberFormat('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

function formatDate(value?: string) {
  if (!value || !Number.isFinite(new Date(value).getTime())) return 'Not updated yet';
  return new Intl.DateTimeFormat('en-AE', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Dubai' }).format(new Date(value)) + ' GST';
}

export function RateCard({ kind }: { kind: RateKind }) {
  const details = config[kind];
  const [rate, setRate] = useState<RateData>(EMPTY_MARKET_RATES[kind]);
  const [loading, setLoading] = useState(true);
  const [connectionError, setConnectionError] = useState(false);

  useEffect(() => subscribeToMarketRates(
    (data) => { setRate((data[kind] as RateData | undefined) || EMPTY_MARKET_RATES[kind]); setLoading(false); setConnectionError(false); },
    () => { setLoading(false); setConnectionError(true); },
  ), [kind]);

  const [, refreshStaleness] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => refreshStaleness((value) => value + 1), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const price = kind === 'diamond' ? rate.pricePerCarat : rate.pricePerGram;
  const timestamp = rate.updatedAt;
  const stale = Boolean(timestamp && Date.now() - new Date(timestamp).getTime() > details.staleAfter);
  const unavailable = !Number.isFinite(price) || Number(price) <= 0;
  const error = connectionError || rate.status === 'error';
  const { Icon } = details;

  return (
    <article className="flex min-h-[92px] min-w-0 items-center gap-3 px-3 py-4 sm:gap-4 sm:px-5" aria-label={details.title}>
      <Icon size={22} strokeWidth={1.4} className="shrink-0 text-[#164e72]" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-sm leading-tight text-[#162a38] sm:text-lg">{details.title}</h3>
        <p className="mt-1 text-xs text-[#68645d]">{details.subtitle}</p>
        <div className="mt-2 text-xs text-[#3e4a50]" aria-live="polite">
          {loading ? <span className="inline-flex items-center gap-1.5"><LoaderCircle size={13} className="animate-spin" /> Loading rate</span> : unavailable ? <span className="text-[#68645d]">{kind === 'diamond' ? 'Rate unavailable' : 'Rate unavailable'}</span> : <strong className="font-medium text-[#162a38]">AED {formatPrice(Number(price))} / {details.unit}</strong>}
        </div>
        {!loading && <p className="mt-1 truncate text-[10px] text-[#68645d]" title={rate.source || undefined}>
          {kind === 'diamond' && rate.source ? <><a href="https://caratatlas.com/api" target="_blank" rel="noreferrer" className="underline underline-offset-2">CaratAtlas · CC BY 4.0</a> · CBUAE FX · benchmark dated {timestamp ? new Date(timestamp).toISOString().slice(0, 10) : ''}</> : kind !== 'diamond' && rate.source ? <><a href="https://goldapi.dev/" target="_blank" rel="noreferrer" className="underline underline-offset-2">goldApi.dev</a> · {kind === 'gold' ? 'XAU/AED · 24K spot' : 'XAG/AED · spot'}</> : 'Source pending'}
        </p>}
        {!loading && <p className="mt-0.5 text-[10px] text-[#68645d]">{unavailable ? `Checked ${formatDate(rate.checkedAt)}` : `Updated ${formatDate(timestamp)}`}</p>}
        {!loading && (error || stale) && <p className="mt-1 flex items-center gap-1 text-[10px] text-amber-800"><AlertCircle size={12} />{stale ? 'Showing stale data' : 'Latest update failed; showing last valid rate'}</p>}
        {!loading && error && unavailable && <p className="mt-1 text-[10px] text-amber-800">Rate feed is unavailable</p>}
      </div>
    </article>
  );
}
