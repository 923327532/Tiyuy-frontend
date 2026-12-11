'use client';

import { Building2, FolderOpen } from 'lucide-react';

interface ModalHeaderProps {
  totalProjects: number;
}

export function ModalHeader({ totalProjects }: ModalHeaderProps) {
  return (
    <div>
      {/* HEADER */}
      <div className="border-b border-border bg-gradient-to-r from-[var(--bg-secondary)] to-[var(--bg-card)] px-5 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--admin-metric-total-soft)]">
            <Building2
              className="h-5 w-5 text-[color:var(--admin-metric-total-text)]"
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0">
            <h3 className="text-lg font-bold tracking-tight text-content">
              Proyectos del usuario
            </h3>

            <p className="mt-0.5 text-sm text-content-secondary">
              Consulta los proyectos asociados a esta cuenta.
            </p>
          </div>
        </div>

        {/* RESUMEN */}
        <div className="mt-5 flex items-center justify-between rounded-xl border border-border bg-surface-secondary p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--admin-metric-total-soft)]">
              <FolderOpen
                className="h-4 w-4 text-[color:var(--admin-metric-total-text)]"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-content">
                Total de proyectos
              </p>

              <p className="text-xs text-content-secondary">
                Proyectos registrados
              </p>
            </div>
          </div>

          <span className="text-2xl font-bold tabular-nums text-content">
            {totalProjects}
          </span>
        </div>
      </div>
    </div>
  );
}