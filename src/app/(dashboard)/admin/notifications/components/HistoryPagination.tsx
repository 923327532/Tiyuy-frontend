'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HistoryPaginationProps {
  page: number;
  size: number;
  totalPages: number;
  totalRecords: number;
  visibleCount: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export function HistoryPagination({
  page,
  size,
  totalPages,
  totalRecords,
  visibleCount,
  onPageChange,
  onPageSizeChange,
}: HistoryPaginationProps) {
  const safeTotalPages = Math.max(1, totalPages);
  const start = totalRecords === 0 ? 0 : page * size + 1;
  const end = Math.min(totalRecords, page * size + visibleCount);

  const getVisiblePages = () => {
    const pages: number[] = [];
    const maxButtons = 5;
    let first = Math.max(0, page - Math.floor(maxButtons / 2));
    const last = Math.min(safeTotalPages - 1, first + maxButtons - 1);
    if (last - first + 1 < maxButtons) {
      first = Math.max(0, last - maxButtons + 1);
    }
    for (let i = first; i <= last; i++) pages.push(i);
    return pages;
  };

  return (
    <div className="flex flex-col gap-3 rounded-b-2xl border-t border-slate-100 bg-slate-50/50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      {/* Info + Selector de tamaño */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 sm:justify-start">
        <span>
          Mostrando <strong className="font-semibold text-slate-800">{start}–{end}</strong> de{' '}
          <strong className="font-semibold text-slate-800">{totalRecords}</strong> registros
        </span>

        <div className="flex items-center gap-1.5">
          <label htmlFor="notif-page-size" className="text-[11px] text-slate-400">
            Filas:
          </label>
          <select
            id="notif-page-size"
            value={size}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="h-8 rounded-xl border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 focus:border-teal-600 focus:outline-none"
          >
            {[10, 20, 50].map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Controles de página */}
      <div className="flex items-center justify-center gap-1 sm:justify-end">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(0, page - 1))}
          disabled={page === 0}
          className="inline-flex h-8 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Anterior</span>
        </button>

        {getVisiblePages().map((pIdx) => {
          const active = pIdx === page;
          return (
            <button
              key={pIdx}
              type="button"
              onClick={() => onPageChange(pIdx)}
              className={`inline-flex h-8 min-w-[2rem] items-center justify-center rounded-xl px-2 text-xs font-semibold transition ${
                active
                  ? 'bg-[#0f2e3a] text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {pIdx + 1}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(safeTotalPages - 1, page + 1))}
          disabled={page >= safeTotalPages - 1}
          className="inline-flex h-8 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="hidden sm:inline">Siguiente</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
