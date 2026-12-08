'use client';

import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface SummaryMetricProps {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
  iconBackground: string;
  iconColor: string;
  children?: ReactNode;
}

export function SummaryMetric({
  label,
  value,
  description,
  icon: Icon,
  iconBackground,
  iconColor,
  children,
}: SummaryMetricProps) {
  return (
    <div className="rounded-2xl border border-[#E2EAF0] bg-[#F8FAFC]/80 p-3.5 transition-colors hover:border-[#CBD5E1] sm:p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBackground}`}>
            <Icon className={`h-5 w-5 ${iconColor}`} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <dt className="truncate text-xs font-semibold text-slate-700 sm:text-sm">
              {label}
            </dt>
            <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
              {description}
            </p>
          </div>
        </div>

        <dd className="shrink-0 text-xl font-bold tracking-tight text-[#164E63] tabular-nums sm:text-2xl">
          {value}
        </dd>
      </div>

      {children && (
        <div className="mt-2.5 flex items-center justify-end border-t border-[#E8EEF3] pt-2">
          {children}
        </div>
      )}
    </div>
  );
}