'use client';

import React, { useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, ChevronLeft, ChevronRight, Clock, Eye, Heart, LayoutGrid, List, Megaphone, MessageCircle, Search, SlidersHorizontal } from 'lucide-react';
import { Spinner } from '@/presentation/components/ui/Spinner';
import type { UserActivity } from '@/core/domain/entities/Analytics';

const TYPE_OPTIONS = [
  { value: 'all', label: 'Todos los tipos' },
  { value: 'contact', label: 'Contacto' },
  { value: 'favorite', label: 'Favorito' },
  { value: 'view', label: 'Vista' },
  { value: 'publication', label: 'Publicación' },
];

const TYPE_META: Record<string, { label: string; badge: string }> = {
  contact: { label: 'Contacto', badge: 'bg-sky-50 text-sky-700' },
  favorite: { label: 'Favorito', badge: 'bg-rose-50 text-rose-700' },
  view: { label: 'Vista', badge: 'bg-emerald-50 text-emerald-700' },
  publication: { label: 'Publicación', badge: 'bg-slate-100 text-slate-700' },
};

function ActivityGlyph({ type }: { type: string }) {
  if (type === 'contact') return <MessageCircle className="h-4 w-4 text-sky-600" aria-hidden="true" />;
  if (type === 'favorite') return <Heart className="h-4 w-4 text-rose-600" aria-hidden="true" />;
  if (type === 'publication') return <Megaphone className="h-4 w-4 text-slate-700" aria-hidden="true" />;
  return <Eye className="h-4 w-4 text-emerald-600" aria-hidden="true" />;
}

interface ActivityFeedSectionProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedType: string;
  onSelectType: (type: string) => void;
  startDate: string;
  endDate: string;
  onStartDateChange: (val: string) => void;
  onEndDateChange: (val: string) => void;
  onApplyFilters: () => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  activities: UserActivity[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageSizeChange: (nextSize: number) => void;
  onPageChange: (nextPage: number) => void;
  isLoading: boolean;
  error: unknown;
}

export function ActivityFeedSection(props: ActivityFeedSectionProps) {
  const {
    searchQuery, onSearchChange, selectedType, onSelectType, startDate, endDate,
    onStartDateChange, onEndDateChange, onApplyFilters, onClearFilters, hasActiveFilters,
    activities, totalCount, page, pageSize, onPageSizeChange, onPageChange, isLoading, error,
  } = props;

  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [showDates, setShowDates] = useState(false);
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const fromItem = totalCount === 0 ? 0 : page * pageSize + 1;
  const toItem = Math.min(totalCount, (page + 1) * pageSize);

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-2xs sm:p-5 space-y-4">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input type="text" value={searchQuery} onChange={(e) => onSearchChange(e.target.value)} placeholder="Buscar por actividad, propiedad, detalle o usuario..." className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3.5 pl-10 text-xs text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none sm:text-sm" />
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-44 sm:flex-initial">
            <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" aria-hidden="true" />
            <select value={selectedType} onChange={(e) => onSelectType(e.target.value)} className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pr-8 pl-8 text-xs font-medium text-slate-700 focus:border-teal-600 focus:outline-none sm:text-sm">
              {TYPE_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          </div>
          <button type="button" onClick={() => setShowDates((prev) => !prev)} className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${showDates || startDate || endDate ? 'border-[#0f2e3a] bg-[#0f2e3a] text-white' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}>
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Fechas</span>
          </button>
        </div>
      </div>

      {showDates && (
        <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3 sm:grid-cols-4 sm:items-end">
          <div className="space-y-1"><label className="text-[11px] font-semibold text-slate-500">Desde</label><input type="date" value={startDate} onChange={(e) => onStartDateChange(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800" /></div>
          <div className="space-y-1"><label className="text-[11px] font-semibold text-slate-500">Hasta</label><input type="date" value={endDate} onChange={(e) => onEndDateChange(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800" /></div>
          <button type="button" onClick={onApplyFilters} className="rounded-lg bg-[#0f2e3a] px-3 py-2 text-xs font-semibold text-white hover:bg-[#164453]">Aplicar</button>
          <button type="button" onClick={onClearFilters} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">Limpiar</button>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 pt-0.5">
        <span className="text-xs font-medium text-slate-500 tabular-nums">{totalCount.toLocaleString()} {totalCount === 1 ? 'actividad' : 'actividades'}</span>
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50/80 p-0.5">
          <button type="button" onClick={() => setViewMode('table')} className={`inline-flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-xs font-semibold transition-all ${viewMode === 'table' ? 'bg-[#0f2e3a] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'}`}><List className="h-3.5 w-3.5" aria-hidden="true" /><span>Tabla</span></button>
          <button type="button" onClick={() => setViewMode('cards')} className={`inline-flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-xs font-semibold transition-all ${viewMode === 'cards' ? 'bg-[#0f2e3a] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'}`}><LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" /><span>Tarjetas</span></button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12"><Spinner size="lg" /></div>
      ) : error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-xs font-medium text-rose-700">No se pudieron cargar las actividades recientes. Intenta refrescar.</div>
      ) : !activities.length ? (
        <div className="rounded-xl border border-slate-200/80 px-6 py-12 text-center">
          <p className="text-sm font-semibold text-slate-700">No se encontraron actividades</p>
          <p className="mt-1 text-xs text-slate-500">{hasActiveFilters ? 'Intenta ajustar tu búsqueda o filtros.' : 'Aún no hay interacciones registradas.'}</p>
          {hasActiveFilters && <button type="button" onClick={onClearFilters} className="mt-3 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">Limpiar filtros</button>}
        </div>
      ) : viewMode === 'cards' ? (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((item) => {
            const dt = item.date ? format(new Date(item.date), 'd MMM yyyy', { locale: es }) : 'Sin fecha';
            const ok = item.status === 'completed';
            const meta = TYPE_META[item.type] ?? { label: item.type, badge: 'bg-slate-100 text-slate-700' };
            return (
              <div key={item.id} className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs hover:border-slate-300">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${ok ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${ok ? 'bg-emerald-500' : 'bg-blue-500'}`} />{ok ? 'Completada' : 'Pendiente'}
                    </span>
                    <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${meta.badge}`}>{meta.label}</span>
                  </div>
                  <div className="mt-3 flex items-start gap-2.5">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50"><ActivityGlyph type={item.type} /></div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-slate-900">{item.title || item.propertyTitle || 'Actividad'}</h3>
                      <p className="truncate text-xs text-slate-500">{item.propertyTitle || `Usuario #${item.userId}`}</p>
                    </div>
                  </div>
                  {item.details && <p className="mt-2 line-clamp-2 text-xs text-slate-600">{item.details}</p>}
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] text-slate-400 tabular-nums">
                  <span>Usuario #{item.userId}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{dt}</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200/80">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Actividad</th><th className="py-3 px-4">Usuario</th><th className="py-3 px-4">Tipo</th><th className="py-3 px-4">Estado</th><th className="py-3 px-4 text-right">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {activities.map((item) => {
                const dt = item.date ? format(new Date(item.date), 'd MMM yyyy', { locale: es }) : 'Sin fecha';
                const ok = item.status === 'completed';
                const meta = TYPE_META[item.type] ?? { label: item.type, badge: 'bg-slate-100 text-slate-700' };
                return (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50"><ActivityGlyph type={item.type} /></div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-900">{item.title || item.propertyTitle || 'Actividad'}</p>
                          <p className="truncate text-xs text-slate-500">{item.details || item.propertyTitle || '-'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">Usuario #{item.userId}</td>
                    <td className="py-3 px-4 whitespace-nowrap"><span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${meta.badge}`}>{meta.label}</span></td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${ok ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${ok ? 'bg-emerald-500' : 'bg-blue-500'}`} />{ok ? 'Completada' : 'Pendiente'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-xs text-slate-500 tabular-nums whitespace-nowrap">{dt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {totalCount > 0 && (
        <div className="flex flex-col gap-2.5 border-t border-slate-100 pt-3.5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="text-slate-500 tabular-nums">Mostrando <strong className="font-semibold text-slate-700">{fromItem}</strong> a <strong className="font-semibold text-slate-700">{toItem}</strong> de <strong className="font-semibold text-slate-700">{totalCount.toLocaleString()}</strong> actividades</div>
          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <label className="inline-flex items-center gap-1.5 text-slate-500">
              <span>Por página:</span>
              <select value={pageSize} onChange={(e) => onPageSizeChange(Number(e.target.value))} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
                {[10, 20, 50].map((sz) => <option key={sz} value={sz}>{sz}</option>)}
              </select>
            </label>
            <div className="inline-flex items-center gap-1">
              <button type="button" disabled={page === 0} onClick={() => onPageChange(Math.max(0, page - 1))} className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40" aria-label="Página anterior"><ChevronLeft className="h-4 w-4" aria-hidden="true" /></button>
              <span className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded-lg bg-[#0f2e3a] px-2.5 text-xs font-bold text-white tabular-nums">{page + 1}</span>
              <button type="button" disabled={page + 1 >= totalPages} onClick={() => onPageChange(page + 1)} className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40" aria-label="Página siguiente"><ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}