'use client';

import React, { useMemo, useState } from 'react';
import { TrendingUp } from 'lucide-react';
import type { SupportTicket, SupportTicketStats } from '@/core/domain/entities/Admin';
import { RealtimeFlowCanvas } from '../../activities/components/RealtimeFlowCanvas';

const TABS = [
  { key: 'ALL', label: 'Todos' },
  { key: 'OPEN', label: 'Abiertos' },
  { key: 'IN_PROGRESS', label: 'En Progreso' },
  { key: 'RESOLVED', label: 'Resueltos' },
];

const RANGES = [
  { key: '7d', label: '7d', full: '7 días', days: 7 },
  { key: '30d', label: '30d', full: '30 días', days: 30 },
  { key: '3m', label: '3m', full: '3 meses', days: 90 },
  { key: '1y', label: '1a', full: '1 año', days: 365 },
];

export function SupportChartSection({ tickets, stats }: { tickets: SupportTicket[]; stats?: SupportTicketStats }) {
  const [tab, setTab] = useState('ALL');
  const [rangeKey, setRangeKey] = useState('30d');
  const range = RANGES.find((r) => r.key === rangeKey) ?? RANGES[1];

  const series = useMemo(() => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - (range.days - 1));
    const counts = new Map<string, number>();

    tickets.forEach((t) => {
      if (tab !== 'ALL' && t.status !== tab) return;
      const k = (t.createdAt || new Date().toISOString()).slice(0, 10);
      counts.set(k, (counts.get(k) ?? 0) + 1);
    });

    return Array.from({ length: Math.min(range.days, 30) }, (_, i) => {
      const cur = new Date(start);
      cur.setDate(start.getDate() + i);
      const k = cur.toISOString().slice(0, 10);
      return { date: k, label: cur.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }), value: counts.get(k) ?? 0 };
    });
  }, [tickets, range.days, tab]);

  const maxVal = Math.max(1, ...series.map((s) => s.value));
  const summary = [
    { short: '7 DÍAS', full: 'Últimos 7 días', value: (stats?.ticketsLast7Days ?? 0).toLocaleString(), dot: 'bg-emerald-500' },
    { short: '30 DÍAS', full: 'Últimos 30 días', value: (stats?.ticketsLast30Days ?? 0).toLocaleString(), dot: 'bg-teal-500' },
    { short: 'PROMEDIO', full: 'Tiempo promedio', value: stats?.averageResolutionTimeHours ? `${stats.averageResolutionTimeHours.toFixed(1)}h` : '0.0h', dot: 'bg-cyan-500' },
  ];

  return (
    <section className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] sm:p-5">
      {/* Cabecera y controles en una estructura limpia */}
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/60">
            <TrendingUp className="h-3.5 w-3.5" />
          </span>
          <div>
            <h2 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
              Historial de Tickets en Tiempo Real<span className="text-emerald-600">.</span>
            </h2>
            <p className="text-[11px] text-slate-400">Incidencias abiertas, en progreso y resueltas</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
          <div className="inline-flex items-center rounded-xl border border-slate-200/80 bg-slate-50/90 p-0.5">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`whitespace-nowrap rounded-[9px] px-2.5 py-1 text-[11px] font-semibold transition-all ${tab === t.key ? 'bg-white text-slate-900 shadow-2xs ring-1 ring-slate-200/70' : 'text-slate-500 hover:text-slate-800'}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center rounded-xl border border-slate-200/80 bg-white p-0.5 shadow-2xs">
            {RANGES.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setRangeKey(r.key)}
                className={`rounded-[9px] px-2 py-1 text-[11px] font-semibold transition-colors ${rangeKey === r.key ? 'bg-[#0f2e3a] text-white' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
              >
                <span className="sm:hidden">{r.label}</span>
                <span className="hidden sm:inline">{r.full}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3 mini-tarjetas métricas legibles sin cortes en móvil ni desktop */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {summary.map((item) => (
          <div key={item.short} className="rounded-xl border border-slate-200/80 bg-gradient-to-b from-slate-50/60 to-white px-2.5 py-2 sm:px-3.5 sm:py-2.5">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase sm:hidden">{item.short}</span>
              <span className="hidden text-[10px] font-bold tracking-wider text-slate-400 uppercase sm:inline">{item.full}</span>
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.dot}`} />
            </div>
            <div className="mt-0.5 text-base font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-xl">{item.value}</div>
          </div>
        ))}
      </div>

      {/* Canvas de flujo */}
      <RealtimeFlowCanvas series={series} maxVal={maxVal} />
    </section>
  );
}
