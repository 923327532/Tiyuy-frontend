'use client';

import { FILTERS, PERIODS, type FilterKey } from '../types';

interface ChartControlsProps {
  activeFilter: FilterKey;
  activePeriod: string;
  onFilterChange: (key: FilterKey) => void;
  onPeriodChange: (period: string) => void;
}

export function ChartControls({
  activeFilter,
  activePeriod,
  onFilterChange,
  onPeriodChange,
}: ChartControlsProps) {
  return (
    <div className="border-b border-slate-100 px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100/90 p-1">
          {FILTERS.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={() => onFilterChange(filter.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150 sm:px-3.5 sm:py-2 sm:text-sm ${
                activeFilter === filter.key
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {PERIODS.map((period) => (
            <button
              key={period.key}
              type="button"
              onClick={() => onPeriodChange(period.key)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-150 sm:px-3 ${
                activePeriod === period.key
                  ? 'bg-[#0f2e3a] text-white shadow-2xs'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}