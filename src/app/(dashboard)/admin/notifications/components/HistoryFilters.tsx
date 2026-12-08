'use client';

import { Filter, LayoutGrid, List, Search } from 'lucide-react';

interface HistoryFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  typeFilter: string;
  onTypeFilterChange: (filter: string) => void;
  viewMode: 'list' | 'cards';
  onViewModeChange: (mode: 'list' | 'cards') => void;
}

const FILTER_OPTIONS = [
  { id: '', label: 'Todos' },
  { id: 'notification', label: 'Notificaciones' },
  { id: 'alert', label: 'Alertas' },
];

export function HistoryFilters({
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  viewMode,
  onViewModeChange,
}: HistoryFiltersProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      {/* Buscador */}
      <div className="relative flex-1 sm:w-56 sm:flex-initial">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar asunto o mensaje..."
          className="h-9 w-full rounded-xl border border-slate-200/90 bg-white pr-3 pl-9 text-xs text-slate-800 shadow-2xs placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none"
        />
      </div>

      {/* Pills de tipo */}
      <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200/80 bg-white p-1">
        <Filter className="ml-1.5 h-3 w-3 text-slate-400" />
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onTypeFilterChange(opt.id)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
              typeFilter === opt.id
                ? 'bg-[#0f2e3a] text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Toggle Lista / Tarjetas */}
      <div className="inline-flex self-start rounded-xl border border-slate-200/80 bg-white p-1 sm:self-auto">
        <button
          type="button"
          onClick={() => onViewModeChange('list')}
          title="Vista Lista"
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
            viewMode === 'list' ? 'bg-teal-50 text-teal-800 ring-1 ring-teal-200/70' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <List className="h-3.5 w-3.5" />
          <span>Lista</span>
        </button>
        <button
          type="button"
          onClick={() => onViewModeChange('cards')}
          title="Vista Tarjetas"
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
            viewMode === 'cards' ? 'bg-teal-50 text-teal-800 ring-1 ring-teal-200/70' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span>Tarjetas</span>
        </button>
      </div>
    </div>
  );
}
