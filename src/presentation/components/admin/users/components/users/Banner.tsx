'use client';

import { useEffect, useState } from 'react';

import { CalendarDays, ShieldCheck } from 'lucide-react';

import { formatShortDate } from '@/presentation/components/admin/users/utils/users.utils';

interface BannerProps {
  className?: string;
}

export function Banner({ className = '' }: BannerProps) {
  const [dateLabel, setDateLabel] = useState('');

  useEffect(() => {
    const id = window.setTimeout(() => setDateLabel(formatShortDate()), 0);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <header
      className={`users-header-banner flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface-card px-5 py-4 shadow-card sm:px-7 sm:py-5 ${className}`}
    >
      <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--admin-metric-total-soft)] text-[color:var(--admin-metric-total-text)]">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-content sm:text-2xl">
            Gestión de usuarios
          </h1>
          <p className="mt-1 text-sm text-content-secondary">
            Administra cuentas, roles y verificaciones de usuarios.
          </p>
        </div>
      </div>
      <div className="flex min-h-8 items-center gap-2 rounded-lg border border-border bg-surface-secondary px-3 text-xs font-medium text-content-secondary">
        <CalendarDays className="size-4" aria-hidden="true" />
        <time>{dateLabel}</time>
      </div>
    </header>
  );
}
