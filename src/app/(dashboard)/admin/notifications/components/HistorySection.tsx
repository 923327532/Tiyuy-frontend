'use client';

import { useState } from 'react';
import { HistoryFilters } from './HistoryFilters';
import { HistoryList } from './HistoryList';

export function HistorySection(p: any) {
  const [viewMode, setViewMode] = useState<'list' | 'cards'>('list');

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)]">
      <div className="flex flex-col gap-3 rounded-t-2xl border-b border-slate-100 bg-slate-50/40 p-4 lg:flex-row lg:items-center lg:justify-between lg:px-5 lg:py-3.5">
        <div>
          <h2 className="text-sm font-bold text-slate-800 sm:text-base">Historial de Envíos</h2>
          <p className="text-xs text-slate-500">Auditoría de notificaciones y alertas emitidas</p>
        </div>

        <HistoryFilters
          searchQuery={p.historyFilters.searchQuery}
          onSearchChange={p.onSearchChange}
          typeFilter={p.historyFilters.typeFilter}
          onTypeFilterChange={p.onTypeFilterChange}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />
      </div>

      <HistoryList {...p} viewMode={viewMode} />
    </section>
  );
}
