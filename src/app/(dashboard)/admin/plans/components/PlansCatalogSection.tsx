'use client';

import { CreditCard, Plus, RefreshCw } from 'lucide-react';
import { PlanCard } from '@/presentation/components/admin/PlansModals/PlanCard';
import type { SubscriptionPlan } from '@/core/domain/entities/Admin';

interface PlansCatalogSectionProps {
  plans: SubscriptionPlan[] | undefined;
  isLoading: boolean;
  onOpenCreate: () => void;
  onEditPlan: (plan: SubscriptionPlan) => void;
  onManageDiscounts: (plan: SubscriptionPlan) => void;
  onTogglePlan: (planId: number) => void;
  onDeletePlan: (plan: SubscriptionPlan) => void;
}

export function PlansCatalogSection({
  plans,
  isLoading,
  onOpenCreate,
  onEditPlan,
  onManageDiscounts,
  onTogglePlan,
  onDeletePlan,
}: PlansCatalogSectionProps) {
  const planList = Array.isArray(plans) ? plans : [];

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-800">
            Planes de Suscripción<span className="text-teal-700">.</span>
          </h2>
          <p className="text-xs text-slate-500">
            Gestiona los planes de suscripción disponibles, precios y límites operativos.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCreate}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0f2e3a] px-3.5 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#164453] sm:w-auto"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Crear Plan</span>
        </button>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-slate-400">
          <RefreshCw className="mx-auto mb-2 h-7 w-7 animate-spin text-teal-700" />
          <p className="text-xs font-medium text-slate-500">Cargando planes...</p>
        </div>
      ) : planList.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-12 text-center text-slate-400">
          <CreditCard className="mx-auto mb-2 h-8 w-8 text-slate-300" />
          <p className="text-xs font-medium text-slate-500">No hay planes disponibles</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {planList.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onEdit={() => onEditPlan(plan)}
              onManageDiscounts={() => onManageDiscounts(plan)}
              onToggle={() => onTogglePlan(plan.id)}
              onDelete={() => onDeletePlan(plan)}
            />
          ))}
        </div>
      )}
    </section>
  );
}