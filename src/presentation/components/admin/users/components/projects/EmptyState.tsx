'use client';

import { Building2, FolderOpen } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
  actionText?: string;
  onAction?: () => void;
}

export function EmptyState({
  message = 'Este usuario todavía no tiene proyectos asociados a su cuenta.',
  actionText,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border px-5 py-12 text-center">
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-secondary">
        <Building2 className="h-6 w-6 text-content-secondary" aria-hidden="true" />
      </div>

      <h4 className="text-sm font-semibold text-content">
        Sin proyectos registrados
      </h4>

      <p className="mt-1 max-w-xs text-xs leading-5 text-content-secondary">
        {message}
      </p>

      {actionText && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[var(--admin-metric-total-text)] px-3 py-1.5 text-xs font-medium text-[color:var(--text-on-brand)] hover:bg-[var(--bg-admin-sidebar-hover)]"
        >
          <FolderOpen className="h-3.5 w-3.5" />
          {actionText}
        </button>
      )}
    </div>
  );
}

export function ErrorState({
  message = 'No fue posible obtener la información de los proyectos.',
  onRetry,
}: { message?: string; onRetry?: () => void } = {}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <FolderOpen className="mb-3 h-8 w-8 text-content-secondary" />

      <p className="text-sm font-semibold text-content">
        No hay datos disponibles
      </p>

      <p className="mt-1 text-xs text-content-secondary">
        {message}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-card px-3 py-1.5 text-xs font-medium text-content hover:bg-surface-secondary"
        >
          Reintentar
        </button>
      )}
    </div>
  );
}