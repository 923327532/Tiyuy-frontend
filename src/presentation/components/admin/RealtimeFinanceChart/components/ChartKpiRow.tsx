'use client';

import type { FilterConfig, KpiCardItem } from '../types';

interface ChartKpiRowProps {
  cards: KpiCardItem[];
  activeConfig: FilterConfig;
}

export function ChartKpiRow({ cards, activeConfig }: ChartKpiRowProps) {
  return (
    <div className="px-3 pt-3.5 pb-2 sm:px-6 sm:pt-5 sm:pb-3">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
        {cards.map((card, i) => {
          const hasGrowth = card.growth !== '—';
          const isPositive = parseFloat(card.growth) >= 0 || card.growth === '↑';

          return (
            <div
              key={i}
              className="group relative flex min-w-0 flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-3 shadow-2xs transition-all duration-200 hover:border-slate-300 hover:shadow-xs sm:p-4"
            >
              <div className="flex items-center justify-between gap-1.5">
                <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[11px]">
                  {card.label}
                </p>
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: activeConfig.color }}
                  aria-hidden="true"
                />
              </div>

              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-1.5 sm:mt-2.5 sm:flex-nowrap sm:gap-2">
                <p className="truncate text-base font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-xl">
                  {card.value}
                </p>

                {hasGrowth && (
                  <span
                    className={`inline-flex shrink-0 items-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums sm:px-2 sm:text-[11px] ${
                      isPositive
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {card.growth}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}