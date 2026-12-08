'use client';

import React from 'react';
import { CreditCard, FileText, FolderKanban, Image as ImageIcon, SlidersHorizontal } from 'lucide-react';

interface PlanCardProps {
  plan: any;
  onEdit: () => void;
  onManageDiscounts: () => void;
  onToggle: () => void;
  onDelete?: () => void;
}

const CYCLE_MAP: Record<string, string> = {
  MONTHLY: 'mensual',
  QUARTERLY: 'trimestral',
  YEARLY: 'anual',
  LIFETIME: 'vitalicio',
};

export const PlanCard: React.FC<PlanCardProps> = ({
  plan,
  onEdit,
  onManageDiscounts,
  onToggle,
  onDelete,
}) => {
  const cycleLabel = CYCLE_MAP[plan.billingCycle as string] || 'mes';
  const isFeatured = Boolean(plan.isFeatured || (plan.priceInPen ?? 0) >= 99);

  return (
    <article
      className={`group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${
        isFeatured ? 'border-teal-200/90 ring-1 ring-teal-500/10' : 'border-slate-200/80 hover:border-slate-300'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
              isFeatured
                ? 'border-teal-100 bg-teal-50/80 text-teal-700'
                : 'border-slate-200/80 bg-slate-50 text-slate-700'
            }`}
          >
            <CreditCard className="h-4 w-4" aria-hidden="true" />
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${
              plan.isActive
                ? 'border-emerald-200/80 bg-emerald-50/90 text-emerald-700'
                : 'border-rose-200/80 bg-rose-50/90 text-rose-700'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                plan.isActive ? 'bg-emerald-500' : 'bg-rose-500'
              }`}
            />
            {plan.isActive ? 'Activo' : 'Inactivo'}
          </span>
        </div>

        <div className="mt-3.5">
          <h3 className="truncate text-base font-bold tracking-tight text-slate-900">
            {plan.displayName}
          </h3>
          <p className="mt-0.5 truncate font-mono text-[11px] text-slate-400">
            {plan.name}
          </p>
        </div>

        <div className="mt-4 flex items-baseline gap-1.5 border-y border-slate-100 py-3">
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            S/ {(plan.priceInPen ?? 0).toLocaleString()}
          </span>
          <span className="text-xs font-medium text-slate-400">/{cycleLabel}</span>
        </div>

        <div className="mt-3.5 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
            Límites incluidos
          </p>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-slate-600">
                <FileText className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>Publicaciones</span>
              </span>
              <span className="font-bold text-slate-900">{plan.publicationsLimit ?? 0}</span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-slate-600">
                <FolderKanban className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>Proyectos</span>
              </span>
              <span className="font-bold text-slate-900">{plan.projectsLimit ?? 0}</span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-slate-600">
                <ImageIcon className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>Fotos</span>
              </span>
              <span className="font-bold text-slate-900">{plan.photosLimit ?? 0}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5">
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0f2e3a] px-3 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#164453] active:scale-[0.99]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Configurar</span>
        </button>

        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={onManageDiscounts}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 active:scale-[0.99]"
          >
            Descuentos
          </button>

          <button
            type="button"
            onClick={onToggle}
            className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition-colors active:scale-[0.99] ${
              plan.isActive
                ? 'border-amber-200/90 bg-amber-50/60 text-amber-800 hover:bg-amber-50'
                : 'border-emerald-200/90 bg-emerald-50/60 text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            {plan.isActive ? 'Desactivar' : 'Activar'}
          </button>

          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-rose-600 transition-colors hover:border-rose-200 hover:bg-rose-50/70 active:scale-[0.99]"
            >
              Eliminar
            </button>
          )}
        </div>
      </div>
    </article>
  );
};