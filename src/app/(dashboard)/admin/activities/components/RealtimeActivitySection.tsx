'use client';

import React, { useMemo, useState } from 'react';
import { TrendingUp } from 'lucide-react';
import type { ActivityStats, UserActivity } from '@/core/domain/entities/Analytics';
import { RealtimeFlowCanvas, type FlowSeriesPoint } from './RealtimeFlowCanvas';

interface DailyPoint {
  date: string;
  total: number;
  contacts?: number;
  favorites?: number;
  views?: number;
  publications?: number;
}

const TABS = [
  { key: 'all', label: 'Todas' },
  { key: 'view', label: 'Vistas' },
  { key: 'contact', label: 'Contactos' },
  { key: 'favorite', label: 'Favoritos' },
  { key: 'publication', label: 'Publicaciones' },
];

const RANGES = [
  { key: '7d', label: '7 días', days: 7 },
  { key: '30d', label: '30 días', days: 30 },
  { key: '3m', label: '3 meses', days: 90 },
  { key: '6m', label: '6 meses', days: 180 },
  { key: '1y', label: '1 año', days: 365 },
];

function toDayKey(raw: string): string {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw.slice(0, 10);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getFlowValue(point: DailyPoint, tab: string): number {
  if (tab === 'view') return point.views ?? 0;
  if (tab === 'contact') return point.contacts ?? 0;
  if (tab === 'favorite') return point.favorites ?? 0;
  if (tab === 'publication') return point.publications ?? 0;
  return point.total ?? 0;
}

interface RealtimeActivitySectionProps {
  dailyFlow?: DailyPoint[];
  activities?: UserActivity[];
  stats?: ActivityStats;
}

export function RealtimeActivitySection({ dailyFlow, activities = [], stats }: RealtimeActivitySectionProps) {
  const [tab, setTab] = useState('all');
  const [rangeKey, setRangeKey] = useState('30d');
  const range = RANGES.find((r) => r.key === rangeKey) ?? RANGES[1];

  const series: FlowSeriesPoint[] = useMemo(() => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - (range.days - 1));
    const startKey = toDayKey(start.toISOString());

    const counts = new Map<string, number>();
    activities.forEach((a) => {
      if (tab !== 'all' && a.type !== tab) return;
      const k = toDayKey(a.date);
      if (k >= startKey) counts.set(k, (counts.get(k) ?? 0) + 1);
    });

    if (dailyFlow?.length) {
      const flowMap = new Map<string, number>();
      dailyFlow.forEach((d) => {
        const k = toDayKey(d.date);
        if (k >= startKey) flowMap.set(k, (flowMap.get(k) ?? 0) + getFlowValue(d, tab));
      });
      counts.forEach((val, k) => {
        if (!flowMap.has(k) || flowMap.get(k) === 0) flowMap.set(k, val);
      });
      if (flowMap.size > 0) {
        return Array.from(flowMap.entries())
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([k, value]) => ({
            date: k,
            label: new Date(`${k}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }),
            value,
          }));
      }
    }

    const out: FlowSeriesPoint[] = [];
    for (let i = 0; i < range.days; i++) {
      const cur = new Date(start);
      cur.setDate(start.getDate() + i);
      const k = toDayKey(cur.toISOString());
      out.push({
        date: k,
        label: cur.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }),
        value: counts.get(k) ?? 0,
      });
    }
    return out;
  }, [activities, dailyFlow, range.days, tab]);

  const metrics = useMemo(() => {
    const seriesSum = series.reduce((acc, item) => acc + item.value, 0);
    const statFallback =
      tab === 'view' ? stats?.totalViews ?? 0 :
      tab === 'contact' ? stats?.totalContacts ?? 0 :
      tab === 'favorite' ? stats?.totalFavorites ?? 0 :
      tab === 'publication' ? stats?.totalPublications ?? 0 : 0;
    const total = seriesSum > 0 ? seriesSum : statFallback;
    const todayKey = toDayKey(new Date().toISOString());
    const today = series.find((s) => s.date === todayKey)?.value ?? 0;
    const half = Math.max(1, Math.floor(series.length / 2));
    const prevSum = series.slice(0, half).reduce((a, b) => a + b.value, 0);
    const currSum = series.slice(half).reduce((a, b) => a + b.value, 0);
    const growthPct = prevSum > 0 ? ((currSum - prevSum) / prevSum) * 100 : currSum > 0 ? 100 : 0;
    const max = Math.max(0, ...series.map((s) => s.value));
    return { total, today, growthPct, max };
  }, [series, stats, tab]);

  const growthLabel = `${metrics.growthPct >= 0 ? '+' : ''}${metrics.growthPct.toFixed(1)}%`;

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs sm:p-6 space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
            Historial de Actividad en Tiempo Real<span className="text-emerald-600">.</span>
          </h2>
        </div>
        <p className="mt-0.5 text-xs text-slate-500">Vistas, contactos, favoritos y publicaciones - Datos en tiempo real</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1 rounded-xl border border-slate-100 bg-slate-50/90 p-1">
          {TABS.map((t) => (
            <button key={t.key} type="button" onClick={() => setTab(t.key)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${tab === t.key ? 'border border-slate-200/70 bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'}`}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {RANGES.map((r) => (
            <button key={r.key} type="button" onClick={() => setRangeKey(r.key)} className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${rangeKey === r.key ? 'bg-[#0e2229] text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'}`}>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Total Actividades</span>
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="text-2xl font-extrabold text-slate-900 tabular-nums">{metrics.total.toLocaleString()}</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 tabular-nums">{growthLabel}</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Hoy</span>
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-extrabold text-slate-900 tabular-nums">{metrics.today.toLocaleString()}</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Crecimiento</span>
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="text-2xl font-extrabold text-slate-900 tabular-nums">{growthLabel}</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-xs font-bold text-emerald-600">{metrics.growthPct >= 0 ? '↑' : '↓'}</span>
          </div>
        </div>
      </div>

      <RealtimeFlowCanvas series={series} maxVal={metrics.max} />
    </section>
  );
}