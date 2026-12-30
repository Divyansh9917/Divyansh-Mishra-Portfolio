'use client';

import { useEffect, useMemo, useState } from 'react';
import { TrendingUp, TrendingDown, Shield, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CandlePoint {
  price: number;
  sma: number;
  rsi: number;
}

const SEED_PRICES = [
  91420, 91610, 91540, 91780, 91920, 91810, 92040, 92210, 92090, 92340,
  92480, 92390, 92610, 92520, 92760, 92890, 92740, 92980, 93110, 93020,
  93260, 93190, 93410, 93350,
];

function computeSeries(prices: number[]): CandlePoint[] {
  return prices.map((price, idx) => {
    const window = prices.slice(Math.max(0, idx - 5), idx + 1);
    const sma = window.reduce((sum, v) => sum + v, 0) / window.length;
    const prev = prices[Math.max(0, idx - 1)];
    const delta = price - prev;
    const rsi = Math.min(82, Math.max(24, 52 + delta * 0.065 + Math.sin(idx * 0.7) * 8));
    return { price, sma, rsi };
  });
}

/**
 * Miniature trading-terminal preview built purely with client-side simulated
 * data to illustrate TRADE's UI concepts without fabricating live market feeds.
 */
export function TradePreview() {
  const [prices, setPrices] = useState<number[]>(SEED_PRICES);
  const [orderType, setOrderType] = useState<'Market' | 'Limit'>('Market');
  const [mode, setMode] = useState<'Intraday' | 'Delivery'>('Intraday');
  const [showSma, setShowSma] = useState(true);
  const [showRsi, setShowRsi] = useState(true);
  const [positionQty, setPositionQty] = useState(0.25);
  const [entryPrice, setEntryPrice] = useState(92450);

  // Subtle deterministic-feeling simulated tick
  useEffect(() => {
    const id = setInterval(() => {
      setPrices((prev) => {
        const last = prev[prev.length - 1];
        const drift = (Math.random() - 0.48) * 260;
        const next = Math.max(90200, Math.min(95500, Math.round(last + drift)));
        return [...prev.slice(1), next];
      });
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const series = useMemo(() => computeSeries(prices), [prices]);
  const latest = series[series.length - 1];
  const open = series[0].price;
  const changePct = ((latest.price - open) / open) * 100;
  const isUp = changePct >= 0;
  const unrealizedPnl = (latest.price - entryPrice) * positionQty;

  // Build SVG coordinates
  const width = 460;
  const height = 160;
  const minP = Math.min(...prices) - 180;
  const maxP = Math.max(...prices) + 180;
  const rangeP = maxP - minP || 1;

  const toXY = (value: number, idx: number) => ({
    x: (idx / (series.length - 1)) * width,
    y: height - ((value - minP) / rangeP) * height,
  });

  const pricePath = series
    .map((pt, i) => {
      const { x, y } = toXY(pt.price, i);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  const areaPath = `${pricePath} L ${width} ${height} L 0 ${height} Z`;

  const smaPath = series
    .map((pt, i) => {
      const { x, y } = toXY(pt.sma, i);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  const rsiPath = series
    .map((pt, i) => {
      const x = (i / (series.length - 1)) * width;
      const y = 42 - ((pt.rsi - 15) / 75) * 42;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  const simulateOrder = (side: 'BUY' | 'SELL') => {
    if (side === 'BUY') {
      const totalCost = entryPrice * positionQty + latest.price * 0.1;
      const newQty = +(positionQty + 0.1).toFixed(2);
      setEntryPrice(Math.round(totalCost / newQty));
      setPositionQty(newQty);
    } else {
      setPositionQty((q) => Math.max(0.05, +(q - 0.1).toFixed(2)));
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060911]/95">
      {/* Top terminal bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-white">
            BTC / USDT
          </span>
          <span className="font-mono text-sm font-semibold tabular-nums text-white">
            ${latest.price.toLocaleString('en-US')}
          </span>
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium tabular-nums',
              isUp
                ? 'bg-emerald-500/15 text-emerald-300'
                : 'bg-rose-500/15 text-rose-300'
            )}
          >
            {isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {isUp ? '+' : ''}
            {changePct.toFixed(2)}%
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-200">
          <Info className="h-3 w-3" />
          Simulated Preview Data
        </span>
      </div>

      {/* Main terminal split */}
      <div className="grid gap-4 p-4 lg:grid-cols-12">
        {/* Chart canvas area */}
        <div className="lg:col-span-8">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400">
              <span>Live app: Binance WebSocket + TradingView Charts</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowSma((v) => !v)}
                className={cn(
                  'rounded-md border px-2 py-0.5 font-mono text-[10px] transition-colors',
                  showSma
                    ? 'border-cyan-accent/40 bg-cyan-accent/15 text-cyan-200'
                    : 'border-white/10 text-slate-500'
                )}
              >
                SMA
              </button>
              <button
                type="button"
                onClick={() => setShowRsi((v) => !v)}
                className={cn(
                  'rounded-md border px-2 py-0.5 font-mono text-[10px] transition-colors',
                  showRsi
                    ? 'border-violet-400/40 bg-violet-500/15 text-violet-200'
                    : 'border-white/10 text-slate-500'
                )}
              >
                RSI
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-black/40 p-3">
            <svg viewBox={`0 0 ${width} ${height}`} className="h-40 w-full">
              <defs>
                <linearGradient id="tradeFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={isUp ? '#22D3EE' : '#F43F5E'} stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#050505" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0.25, 0.5, 0.75].map((ratio) => (
                <line
                  key={ratio}
                  x1="0"
                  x2={width}
                  y1={height * ratio}
                  y2={height * ratio}
                  stroke="rgba(255,255,255,0.05)"
                  strokeDasharray="3 5"
                />
              ))}
              <path d={areaPath} fill="url(#tradeFill)" />
              <path
                d={pricePath}
                fill="none"
                stroke={isUp ? '#22D3EE' : '#F43F5E'}
                strokeWidth="2"
              />
              {showSma && (
                <path
                  d={smaPath}
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.3"
                  strokeDasharray="4 3"
                  opacity="0.85"
                />
              )}
            </svg>

            {showRsi && (
              <div className="mt-2 border-t border-white/[0.06] pt-2">
                <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-slate-500">
                  <span>RSI (14)</span>
                  <span className="text-violet-300 tabular-nums">
                    {latest.rsi.toFixed(1)}
                  </span>
                </div>
                <svg viewBox={`0 0 ${width} 44`} className="h-10 w-full">
                  <line x1="0" x2={width} y1="12" y2="12" stroke="rgba(167,139,250,0.22)" strokeDasharray="3 4" />
                  <line x1="0" x2={width} y1="32" y2="32" stroke="rgba(167,139,250,0.22)" strokeDasharray="3 4" />
                  <path d={rsiPath} fill="none" stroke="#A78BFA" strokeWidth="1.5" />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Order ticket & PnL panel */}
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 lg:col-span-4">
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-black/40 p-1">
              {(['Market', 'Limit'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setOrderType(tab)}
                  className={cn(
                    'rounded-md py-1.5 font-mono text-[10px] font-medium transition-colors',
                    orderType === tab
                      ? 'bg-blue-500/25 text-white'
                      : 'text-slate-400 hover:text-white'
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1">
              {(['Intraday', 'Delivery'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={cn(
                    'rounded-md border py-1 font-mono text-[10px] transition-colors',
                    mode === m
                      ? 'border-cyan-accent/45 bg-cyan-accent/10 text-cyan-200'
                      : 'border-white/10 text-slate-500 hover:text-slate-300'
                  )}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="rounded-lg border border-white/[0.06] bg-black/35 p-2.5 font-mono text-[11px]">
              <div className="flex justify-between text-slate-400">
                <span>Order</span>
                <span className="text-white">{orderType} · {mode}</span>
              </div>
              <div className="mt-1.5 flex justify-between text-slate-400">
                <span>Position</span>
                <span className="text-white tabular-nums">{positionQty} BTC</span>
              </div>
              <div className="mt-1.5 flex justify-between text-slate-400">
                <span>Avg Entry</span>
                <span className="text-white tabular-nums">
                  ${entryPrice.toLocaleString('en-US')}
                </span>
              </div>
              <div className="mt-1.5 flex justify-between border-t border-white/[0.06] pt-1.5 text-slate-400">
                <span>Mock PnL</span>
                <span
                  className={cn(
                    'font-semibold tabular-nums',
                    unrealizedPnl >= 0 ? 'text-emerald-300' : 'text-rose-300'
                  )}
                >
                  {unrealizedPnl >= 0 ? '+' : '-'}$
                  {Math.abs(unrealizedPnl).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => simulateOrder('BUY')}
                className="rounded-lg bg-emerald-500/20 py-2 font-mono text-[11px] font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/30"
              >
                Buy +0.1
              </button>
              <button
                type="button"
                onClick={() => simulateOrder('SELL')}
                className="rounded-lg bg-rose-500/20 py-2 font-mono text-[11px] font-semibold text-rose-300 transition-colors hover:bg-rose-500/30"
              >
                Sell -0.1
              </button>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
              <Shield className="h-3 w-3 text-cyan-accent" />
              <span>Clerk JWT &amp; MongoDB atomic execution in repo.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
