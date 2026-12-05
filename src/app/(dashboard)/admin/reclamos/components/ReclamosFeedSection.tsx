'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, FileSpreadsheet, FileText, Inbox, LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { FilterDropdown } from '../../communications/components/FilterDropdown';
import { type Complaint, STATUS_META, STATUS_OPTIONS } from './types';

interface ReclamosFeedProps {
  complaints: Complaint[];
  loading: boolean;
  search: string;
  onSearch: (v: string) => void;
  estado: string;
  onEstado: (v: string) => void;
  fechaDesde: string;
  onFechaDesde: (v: string) => void;
  fechaHasta: string;
  onFechaHasta: (v: string) => void;
  onExport: (format: 'excel' | 'pdf') => void;
  exporting: boolean;
  page: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  onPageChange: (p: number) => void;
  onPageSizeChange: (s: number) => void;
  onSelect: (c: Complaint) => void;
}

export function ReclamosFeedSection(p: ReclamosFeedProps) {
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const hasFilters = Boolean(p.search || p.estado || p.fechaDesde || p.fechaHasta);
  const fromItem = p.totalElements === 0 ? 0 : p.page * p.pageSize + 1;
  const toItem = Math.min(p.totalElements, (p.page + 1) * p.pageSize);

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)]">
      {/* Barra superior compacta y pulida */}
      <div className="space-y-2.5 rounded-t-2xl border-b border-slate-100 bg-slate-50/40 p-3 sm:px-5 sm:py-3.5">
        <div className="grid grid-cols-1 gap-2 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-6">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input type="text" value={p.search} onChange={(e) => p.onSearch(e.target.value)} placeholder="Buscar código, DNI, correo o consumidor..." className="h-9 w-full rounded-xl border border-slate-200/90 bg-white pr-3 pl-9 text-xs text-slate-800 shadow-2xs placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none" />
          </div>

          <div className="flex items-center gap-2 lg:col-span-6">
            <div className="min-w-0 flex-1">
              <FilterDropdown value={p.estado} onChange={p.onEstado} options={STATUS_OPTIONS} icon={<SlidersHorizontal className="h-3 w-3 shrink-0 text-teal-700" />} />
            </div>

            {hasFilters && (
              <button type="button" onClick={() => { p.onSearch(''); p.onEstado(''); p.onFechaDesde(''); p.onFechaHasta(''); }} title="Limpiar filtros" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-100">
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            <div className="inline-flex h-9 shrink-0 items-center rounded-xl border border-slate-200/90 bg-white p-0.5 shadow-2xs">
              <button type="button" onClick={() => setViewMode('table')} className={`inline-flex h-full items-center gap-1.5 rounded-[10px] px-2.5 text-xs font-semibold transition-all ${viewMode === 'table' ? 'bg-[#0f2e3a] text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}>
                <List className="h-3.5 w-3.5" /><span>Tabla</span>
              </button>
              <button type="button" onClick={() => setViewMode('cards')} className={`inline-flex h-full items-center gap-1.5 rounded-[10px] px-2.5 text-xs font-semibold transition-all ${viewMode === 'cards' ? 'bg-[#0f2e3a] text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}>
                <LayoutGrid className="h-3.5 w-3.5" /><span>Tarjetas</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sub-barra de rango de fechas + exportación Excel / PDF */}
        <div className="flex flex-col gap-2 border-t border-slate-200/60 pt-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
            <input type="date" aria-label="Fecha desde" value={p.fechaDesde} onChange={(e) => p.onFechaDesde(e.target.value)} className="h-8 w-full rounded-xl border border-slate-200/90 bg-white px-2.5 text-xs text-slate-700 shadow-2xs transition focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none sm:w-auto" />
            <input type="date" aria-label="Fecha hasta" value={p.fechaHasta} onChange={(e) => p.onFechaHasta(e.target.value)} className="h-8 w-full rounded-xl border border-slate-200/90 bg-white px-2.5 text-xs text-slate-700 shadow-2xs transition focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none sm:w-auto" />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
            <button type="button" disabled={p.exporting} onClick={() => p.onExport('excel')} className="inline-flex h-8 items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 text-xs font-semibold text-emerald-800 shadow-2xs transition hover:bg-emerald-600 hover:text-white disabled:opacity-50">
              <FileSpreadsheet className="h-3.5 w-3.5" /><span>Excel</span>
            </button>
            <button type="button" disabled={p.exporting} onClick={() => p.onExport('pdf')} className="inline-flex h-8 items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/80 px-3.5 text-xs font-semibold text-rose-800 shadow-2xs transition hover:bg-rose-600 hover:text-white disabled:opacity-50">
              <FileText className="h-3.5 w-3.5" /><span>PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabla o Tarjetas */}
      <div className="p-3 sm:p-5">
        {p.loading ? (
          <div className="flex items-center justify-center gap-2 py-8 text-xs font-medium text-slate-400">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" /> Cargando registros...
          </div>
        ) : !p.complaints.length ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-8 text-center">
            <Inbox className="mb-2 h-6 w-6 text-teal-700" />
            <p className="text-xs font-bold text-slate-800">No se encontraron reclamos ni quejas</p>
          </div>
        ) : viewMode === 'cards' ? (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {p.complaints.map((c) => {
              const st = STATUS_META[c.estado] ?? STATUS_META.PENDIENTE;
              return (
                <article key={c.id} className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs transition hover:border-teal-300 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-teal-800">{c.codigoReclamo}</span>
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${st.badge}`}><span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />{st.label}</span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-slate-900">{c.nombre}</h3>
                    <p className="text-[11px] text-slate-400">DNI/CE: {c.dniCe} • {c.correo}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600">{c.detalleReclamacion}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
                    <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${c.tipoReclamo === 'RECLAMO' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'}`}>{c.tipoReclamo === 'RECLAMO' ? 'Reclamo' : 'Queja'}</span>
                    <button onClick={() => p.onSelect(c)} className="inline-flex items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1 font-semibold text-teal-700 hover:bg-teal-100"><Eye className="h-3.5 w-3.5" /> Gestionar</button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] font-bold tracking-wider text-slate-400 uppercase sm:text-[11px]">
                <tr>
                  <th className="py-2 pr-2.5">Código</th>
                  <th className="px-2.5 py-2">Consumidor</th>
                  <th className="px-2.5 py-2">Tipo</th>
                  <th className="px-2.5 py-2">Monto</th>
                  <th className="px-2.5 py-2">Fecha</th>
                  <th className="px-2.5 py-2">Estado</th>
                  <th className="py-2 pl-2.5 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {p.complaints.map((c) => {
                  const st = STATUS_META[c.estado] ?? STATUS_META.PENDIENTE;
                  return (
                    <tr key={c.id} className="transition-colors hover:bg-slate-50/80">
                      <td className="whitespace-nowrap py-2 pr-2.5 font-mono text-[11px] font-bold text-teal-800 sm:text-xs">{c.codigoReclamo}</td>
                      <td className="whitespace-nowrap px-2.5 py-2"><span className="font-semibold text-slate-900">{c.nombre}</span> <span className="text-[11px] text-slate-400">({c.dniCe})</span></td>
                      <td className="whitespace-nowrap px-2.5 py-2"><span className={`rounded-md px-2 py-0.5 text-[10px] font-bold sm:text-[11px] ${c.tipoReclamo === 'RECLAMO' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'}`}>{c.tipoReclamo === 'RECLAMO' ? 'Reclamo' : 'Queja'}</span></td>
                      <td className="whitespace-nowrap px-2.5 py-2 font-semibold text-slate-700 tabular-nums">{c.montoReclamado ? `S/ ${Number(c.montoReclamado).toFixed(2)}` : '—'}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-slate-500 tabular-nums">{new Date(c.fechaRegistro).toLocaleDateString('es-PE')}</td>
                      <td className="whitespace-nowrap px-2.5 py-2"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold sm:text-[11px] ${st.badge}`}><span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />{st.label}</span></td>
                      <td className="whitespace-nowrap py-2 pl-2.5 text-right">
                        <button onClick={() => p.onSelect(c)} className="inline-flex items-center gap-1 rounded-lg bg-teal-50 px-2 py-1 text-[11px] font-semibold text-teal-700 transition hover:bg-teal-100 sm:px-2.5 sm:text-xs"><Eye className="h-3.5 w-3.5" /> Gestionar</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Paginación compacta */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-b-2xl border-t border-slate-100 bg-slate-50/40 px-3 py-2.5 text-xs text-slate-500 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="tabular-nums">Mostrando <strong className="text-slate-800">{fromItem}–{toItem}</strong> de <strong className="text-slate-800">{p.totalElements}</strong></span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
            {[5, 10, 20].map((s) => (
              <button key={s} type="button" onClick={() => p.onPageSizeChange(s)} className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold sm:px-2 ${p.pageSize === s ? 'bg-[#0f2e3a] text-white' : 'text-slate-500 hover:text-slate-900'}`}>{s}</button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button disabled={p.page <= 0} onClick={() => p.onPageChange(p.page - 1)} className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 sm:px-2.5"><ChevronLeft className="h-3.5 w-3.5" /> Ant.</button>
          <span className="rounded-lg bg-white px-2 py-0.5 text-xs font-bold text-slate-800 ring-1 ring-slate-200/80 tabular-nums">{p.page + 1} / {Math.max(1, p.totalPages)}</span>
          <button disabled={p.page + 1 >= p.totalPages} onClick={() => p.onPageChange(p.page + 1)} className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 sm:px-2.5">Sig. <ChevronRight className="h-3.5 w-3.5" /></button>
        </div>
      </div>
    </section>
  );
}
