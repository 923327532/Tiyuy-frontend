'use client';

import React, { useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Bell, ChevronLeft, ChevronRight, Inbox, LayoutGrid, List, Search, ShieldAlert, SlidersHorizontal, X } from 'lucide-react';
import type { SupportTicket } from '@/core/domain/entities/Admin';
import { FilterDropdown } from './FilterDropdown';

interface SupportFeedSectionProps {
  search: string;
  onSearchChange: (v: string) => void;
  status: string;
  onStatusChange: (v: string) => void;
  category: string;
  onCategoryChange: (v: string) => void;
  severity: string;
  onSeverityChange: (v: string) => void;
  onClearFilters: () => void;
  tickets: SupportTicket[];
  totalElements: number;
  totalPages: number;
  page: number;
  pageSize: number;
  onPageChange: (p: number) => void;
  onPageSizeChange: (s: number) => void;
  isLoading: boolean;
  onSelectDetail: (t: SupportTicket) => void;
  onSelectNotify: (t: SupportTicket) => void;
}

const STATUS_OPTS = [
  { value: '', label: 'Estados' },
  { value: 'OPEN', label: 'Abiertas', dot: 'bg-sky-500' },
  { value: 'IN_PROGRESS', label: 'En Progreso', dot: 'bg-amber-500' },
  { value: 'RESOLVED', label: 'Resueltas', dot: 'bg-emerald-500' },
  { value: 'CLOSED', label: 'Cerradas', dot: 'bg-slate-400' },
];

const CATEGORY_OPTS = [
  { value: '', label: 'Categorías' },
  { value: 'SYSTEM_ERROR', label: 'Error de Sistema' },
  { value: 'PAYMENT_ISSUE', label: 'Pagos' },
  { value: 'ACCOUNT_ISSUE', label: 'Cuenta' },
  { value: 'PROPERTY_ISSUE', label: 'Propiedades' },
  { value: 'PASSWORD_CHANGE', label: 'Contraseña' },
  { value: 'WRONG_EMAIL', label: 'Correo' },
  { value: 'OTHER', label: 'Otro' },
];

const SEVERITY_OPTS = [
  { value: '', label: 'Severidad' },
  { value: 'LOW', label: 'Baja', dot: 'bg-slate-400' },
  { value: 'MEDIUM', label: 'Media', dot: 'bg-sky-500' },
  { value: 'HIGH', label: 'Alta', dot: 'bg-amber-500' },
  { value: 'CRITICAL', label: 'Crítica', dot: 'bg-rose-500' },
];

const CATEGORY_LABELS: Record<string, string> = {
  SYSTEM_ERROR: 'Error de Sistema',
  PAYMENT_ISSUE: 'Pagos y Facturación',
  ACCOUNT_ISSUE: 'Cuenta de Usuario',
  PROPERTY_ISSUE: 'Propiedades',
  PASSWORD_CHANGE: 'Cambio de Clave',
  WRONG_EMAIL: 'Correo Incorrecto',
  OTHER: 'Otro',
};

const STATUS_META: Record<string, { label: string; badge: string; dot: string }> = {
  OPEN: { label: 'Abierta', badge: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200/70', dot: 'bg-sky-500' },
  IN_PROGRESS: { label: 'En Progreso', badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/70', dot: 'bg-amber-500' },
  RESOLVED: { label: 'Resuelta', badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70', dot: 'bg-emerald-500' },
  CLOSED: { label: 'Cerrada', badge: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200/80', dot: 'bg-slate-400' },
};

const SEVERITY_META: Record<string, { label: string; badge: string }> = {
  LOW: { label: 'Baja', badge: 'bg-slate-100 text-slate-600' },
  MEDIUM: { label: 'Media', badge: 'bg-sky-50 text-sky-700' },
  HIGH: { label: 'Alta', badge: 'bg-amber-50 text-amber-700' },
  CRITICAL: { label: 'Crítica', badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70' },
};

export function SupportFeedSection(p: SupportFeedSectionProps) {
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const hasFilters = Boolean(p.search || p.status || p.category || p.severity);
  const fromItem = p.totalElements === 0 ? 0 : p.page * p.pageSize + 1;
  const toItem = Math.min(p.totalElements, (p.page + 1) * p.pageSize);

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)]">
      {/* Barra de filtros + Switch Tabla / Tarjetas */}
      <div className="rounded-t-2xl border-b border-slate-100 bg-slate-50/40 p-3.5 sm:px-5 sm:py-4">
        <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input type="text" value={p.search} onChange={(e) => p.onSearchChange(e.target.value)} placeholder="Buscar por asunto, usuario o correo..." className="h-9 w-full rounded-xl border border-slate-200/90 bg-white pr-3 pl-9 text-xs text-slate-800 shadow-2xs placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none" />
          </div>

          <div className="grid grid-cols-3 gap-2 lg:col-span-5">
            <FilterDropdown value={p.status} onChange={p.onStatusChange} options={STATUS_OPTS} icon={<SlidersHorizontal className="h-3 w-3 shrink-0 text-teal-700" />} />
            <FilterDropdown value={p.category} onChange={p.onCategoryChange} options={CATEGORY_OPTS} />
            <FilterDropdown value={p.severity} onChange={p.onSeverityChange} options={SEVERITY_OPTS} />
          </div>

          <div className="flex items-center justify-end gap-2 lg:col-span-2">
            {hasFilters && (
              <button type="button" onClick={p.onClearFilters} title="Limpiar filtros" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100">
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <div className="inline-flex h-9 w-full items-center rounded-xl border border-slate-200/90 bg-white p-0.5 shadow-2xs lg:w-auto">
              <button type="button" onClick={() => setViewMode('table')} className={`inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-[10px] px-3 text-xs font-semibold transition-all ${viewMode === 'table' ? 'bg-[#0f2e3a] text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}>
                <List className="h-3.5 w-3.5" /><span>Tabla</span>
              </button>
              <button type="button" onClick={() => setViewMode('cards')} className={`inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-[10px] px-3 text-xs font-semibold transition-all ${viewMode === 'cards' ? 'bg-[#0f2e3a] text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}>
                <LayoutGrid className="h-3.5 w-3.5" /><span>Tarjetas</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Vista Tabla o Tarjetas según el switch */}
      <div className="p-3.5 sm:p-5">
        {p.isLoading ? (
          <div className="flex items-center justify-center gap-2 py-10 text-xs font-medium text-slate-400">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" /> Sincronizando incidencias...
          </div>
        ) : !p.tickets.length ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-10 text-center">
            <Inbox className="mb-2 h-6 w-6 text-teal-700" />
            <p className="text-xs font-bold text-slate-800">No se encontraron incidencias</p>
            {hasFilters && <button type="button" onClick={p.onClearFilters} className="mt-3 rounded-lg bg-[#0f2e3a] px-3 py-1.5 text-xs font-semibold text-white">Restablecer filtros</button>}
          </div>
        ) : viewMode === 'cards' ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {p.tickets.map((t) => {
              const st = STATUS_META[t.status] ?? { label: t.status, badge: 'bg-slate-100 text-slate-700', dot: 'bg-slate-400' };
              const sev = SEVERITY_META[t.severity] ?? { label: t.severity, badge: 'bg-slate-100 text-slate-600' };
              const dt = t.createdAt ? format(new Date(t.createdAt), 'd MMM yyyy', { locale: es }) : 'Reciente';
              return (
                <article key={t.id} className="group flex flex-col justify-between gap-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs transition-all hover:border-teal-300/80 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-slate-400">#{t.id} • {CATEGORY_LABELS[t.category] ?? t.category}</span>
                      <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${st.badge}`}><span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />{st.label}</span>
                    </div>
                    <h3 className="mt-2 line-clamp-1 text-sm font-bold text-slate-900 group-hover:text-teal-800">{t.subject}</h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-500">{t.description}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs">
                    <span className="truncate font-medium text-slate-600">{t.userName || t.guestName} • <span className="text-slate-400">{dt}</span></span>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${sev.badge}`}>{sev.label}</span>
                      <button onClick={() => p.onSelectDetail(t)} className="rounded-lg bg-teal-50 p-1.5 text-teal-700 hover:bg-teal-100" title="Gestionar"><ShieldAlert className="h-3.5 w-3.5" /></button>
                      <button onClick={() => p.onSelectNotify(t)} className="rounded-lg bg-slate-100 p-1.5 text-slate-700 hover:bg-slate-200" title="Notificar"><Bell className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                <tr>
                  <th className="py-2.5 pr-3">ID</th>
                  <th className="py-2.5 px-3">Asunto</th>
                  <th className="py-2.5 px-3">Usuario / Invitado</th>
                  <th className="py-2.5 px-3">Categoría</th>
                  <th className="py-2.5 px-3">Estado</th>
                  <th className="py-2.5 px-3">Severidad</th>
                  <th className="py-2.5 pl-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {p.tickets.map((t) => {
                  const st = STATUS_META[t.status] ?? { label: t.status, badge: 'bg-slate-100 text-slate-700', dot: 'bg-slate-400' };
                  const sev = SEVERITY_META[t.severity] ?? { label: t.severity, badge: 'bg-slate-100 text-slate-600' };
                  return (
                    <tr key={t.id} className="transition-colors hover:bg-slate-50/80">
                      <td className="whitespace-nowrap py-2.5 pr-3 font-mono text-[11px] text-slate-400">#{t.id}</td>
                      <td className="whitespace-nowrap py-2.5 px-3 font-semibold text-slate-900">{t.subject}</td>
                      <td className="whitespace-nowrap py-2.5 px-3 text-slate-600">{t.userName || t.guestName} <span className="text-[11px] text-slate-400">({t.userEmail || t.guestEmail})</span></td>
                      <td className="whitespace-nowrap py-2.5 px-3 font-medium text-slate-600">{CATEGORY_LABELS[t.category] ?? t.category}</td>
                      <td className="whitespace-nowrap py-2.5 px-3"><span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${st.badge}`}><span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />{st.label}</span></td>
                      <td className="whitespace-nowrap py-2.5 px-3"><span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${sev.badge}`}>{sev.label}</span></td>
                      <td className="whitespace-nowrap py-2.5 pl-3 text-right">
                        <div className="inline-flex items-center gap-1.5 font-semibold">
                          <button onClick={() => p.onSelectDetail(t)} className="rounded-lg bg-teal-50 px-2.5 py-1 text-teal-700 transition hover:bg-teal-100">Gestionar</button>
                          <button onClick={() => p.onSelectNotify(t)} className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 transition hover:bg-slate-200">Notificar</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Paginación */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-b-2xl border-t border-slate-100 bg-slate-50/40 px-4 py-3 text-xs text-slate-500 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="tabular-nums">Mostrando <strong className="text-slate-800">{fromItem}–{toItem}</strong> de <strong className="text-slate-800">{p.totalElements}</strong></span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
            {[5, 10, 20].map((s) => (
              <button key={s} type="button" onClick={() => p.onPageSizeChange(s)} className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${p.pageSize === s ? 'bg-[#0f2e3a] text-white' : 'text-slate-500 hover:text-slate-900'}`}>{s}</button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button disabled={p.page <= 0} onClick={() => p.onPageChange(p.page - 1)} className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"><ChevronLeft className="h-3.5 w-3.5" /> Anterior</button>
          <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-slate-800 ring-1 ring-slate-200/80 tabular-nums">{p.page + 1} / {Math.max(1, p.totalPages)}</span>
          <button disabled={p.page + 1 >= p.totalPages} onClick={() => p.onPageChange(p.page + 1)} className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40">Siguiente <ChevronRight className="h-3.5 w-3.5" /></button>
        </div>
      </div>
    </section>
  );
}
