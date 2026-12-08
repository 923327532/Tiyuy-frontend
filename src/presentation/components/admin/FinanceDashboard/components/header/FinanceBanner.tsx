'use client';

import Link from 'next/link';
import { CalendarDays, FileSpreadsheet, RefreshCw, ShieldCheck, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatShortDate } from '@/presentation/components/admin/users/utils/users.utils';

interface Props {
  className?: string;
  onRefresh: () => void;
  onExport: () => void;
  isRefreshing?: boolean;
}

export function FinanceBanner({
  className = '',
  onRefresh,
  onExport,
  isRefreshing = false,
}: Props) {
  const [dateLabel, setDateLabel] = useState('');

  useEffect(() => {
    const id = window.setTimeout(() => setDateLabel(formatShortDate()), 0);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <header
      className={`users-header-banner relative isolate w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-r from-[#F8FAFC] via-[#F0F7FA] to-[#EDF5F5] px-5 py-4 sm:px-7 sm:py-5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-cyan-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/3 h-40 w-40 rounded-full bg-emerald-200/20 blur-3xl"
      />

      <div className="relative flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-200/70 bg-white/70 px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal-800">
              Administración TIYUY
            </span>
            <span className="flex items-center gap-1 border-l border-slate-200 pl-2 text-[10px] font-medium text-slate-500">
              <CalendarDays className="h-3 w-3 text-teal-700" aria-hidden="true" />
              <time>{dateLabel}</time>
            </span>
          </div>

          <h1 className="text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">
            Finanzas<span className="text-teal-700">.</span>
          </h1>

          <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-500">
            Supervisa ingresos, suscripciones, comisiones y transacciones en tiempo real
            desde un solo lugar.
          </p>
        </div>

        <div className="relative flex shrink-0 flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/80 px-3 py-2 shadow-sm shadow-slate-200/30">
            <span className="h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-100" />
            <div>
              <p className="text-[11px] font-semibold text-slate-700">Gestión financiera</p>
              <p className="text-[10px] text-slate-400">Ingresos, planes y transacciones</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-teal-100 bg-white/70 px-2.5 py-2">
            <ShieldCheck className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            <span className="text-[11px] font-semibold text-teal-800">Administración</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} aria-hidden="true" />
              Actualizar
            </button>
            <Link
              href="/admin/plans"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
              Planes
            </Link>
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2e3a] px-3 py-2 text-xs font-medium text-white shadow-sm hover:bg-[#164453]"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              Exportar
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
